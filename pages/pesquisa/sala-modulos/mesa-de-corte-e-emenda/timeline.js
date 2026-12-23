(function () {
  "use strict";

  // Timeline — nível elevado mantido do desenho entregue: zoom dinâmico,
  // trim por arrasto nas bordas, lâmina com mira, onda dupla Pico+RMS,
  // mover/remover e agulha. Só desenha o estado do chassi e pede operações
  // ao chassi (quantização por quadro, magnetismo e histórico são dele).
  //
  // Corrigido/completado em relação ao código entregue (vinha cortado):
  //  - exporta window.IlhaTimeline com a API que a página chama
  //    (render, cortarNaAgulha, apararSelecionado, moverSelecionado,
  //     apagarSelecionado, zoom) — sem isto a página quebrava;
  //  - cria os trilhos dentro do contentor da página (#linha), em vez de
  //    procurar #trilhoVideo/#trilhoNarracao/#trilhoMusica que não existem;
  //  - clipes posicionados em absoluto por timelineStartTicks (largura
  //    mínima em flex distorcia a escala e desalinhava a agulha);
  //  - zoom sincronizado com estado.timeline.zoomPxPorSegundo (undo/redo
  //    e a página enxergam o mesmo valor), limitado a 12–260 px/s;
  //  - trim ao vivo sem inundar o histórico: um arrasto inteiro conta como
  //    UMA entrada de undo (antes, cada mousemove empilhava um snapshot e
  //    expulsava o histórico útil em segundos);
  //  - clique depois de arrastar a borda não move a agulha nem corta;
  //  - onda desenhada por IlhaOndas.desenhar (agrega o máximo por pixel);
  //    amostrar um ponto por pixel escondia transientes com zoom afastado;
  //  - canvas de onda reaproveitado entre renders (mover a agulha durante
  //    a reprodução só desloca a linha, não reconstrói a timeline);
  //  - botão LÂMINA criado junto ao CORTAR NA AGULHA da página (o código
  //    entregue lia #toolLamina, que não existia); Alt+clique também corta;
  //  - faixas de áudio normalizadas em sequência após aparar/mover/apagar/
  //    cortar (o chassi só recalcula o magnetismo da faixa de vídeo);
  //  - régua com passo adaptativo (marcar cada segundo criava milhares de
  //    nós num vídeo longo) e arrasto na régua para esfregar a agulha.

  var chassi = window.IlhaChassi;
  if (!chassi) return;

  var ZOOM_MIN = 12;
  var ZOOM_MAX = 260;
  var FAIXAS = [
    { nome: "video", rotulo: "Vídeo", chave: "faixaVideo", idTrilho: "trilhoVideo", cor: "#24507e" },
    { nome: "narracao", rotulo: "Narração", chave: "faixaNarracao", idTrilho: "trilhoNarracao", cor: "#2e6b4f" },
    { nome: "musica", rotulo: "Música", chave: "faixaMusica", idTrilho: "trilhoMusica", cor: "#6b4f2e" }
  ];

  var selecionado = null;      // {faixa, idClip}
  var legendaSelecionadaId = null; // bloco da faixa Legendas
  var laminaAtiva = false;
  var arrasto = null;          // trim em curso
  var esfregandoAgulha = false;
  var suprimirCliqueAte = 0;   // clique fantasma logo após o trim
  var ultimoRender = null;     // {container, assinatura, agulhaEl}
  var cacheOndas = {};         // chave -> canvas reaproveitável
  var cacheOndasOrdem = [];

  function estado() { return chassi.obterEstado(); }
  function pixelsPorSegundo() {
    var z = estado().timeline.zoomPxPorSegundo || 40;
    return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
  }
  function ticksParaPx(ticks) { return chassi.ticksParaSegundos(ticks) * pixelsPorSegundo(); }
  function pxParaTicks(px) { return chassi.segundosParaTicks(px / pixelsPorSegundo()); }
  function faixaPorNome(nome) { return FAIXAS.find(function (f) { return f.nome === nome; }) || null; }
  function lista(nomeFaixa) {
    var f = faixaPorNome(nomeFaixa);
    return f ? estado().timeline[f.chave] : [];
  }
  function duracaoTotalTicks() {
    var fim = 0;
    FAIXAS.forEach(function (f) {
      estado().timeline[f.chave].forEach(function (c) {
        fim = Math.max(fim, c.timelineStartTicks + c.durationTicks);
      });
    });
    (estado().timeline.legendas || []).forEach(function (b) {
      fim = Math.max(fim, b.fimTicks);
    });
    return fim;
  }
  function legendaSelecionada() {
    if (!legendaSelecionadaId) return null;
    return (estado().timeline.legendas || []).find(function (b) {
      return b.id === legendaSelecionadaId; }) || null;
  }
  function clipeSelecionado() {
    if (!selecionado) return null;
    var c = lista(selecionado.faixa).find(function (x) { return x.idClip === selecionado.idClip; });
    return c ? { faixa: selecionado.faixa, clipe: c } : null;
  }

  // O chassi recalcula o magnetismo só da faixa de vídeo; narração/música
  // nascem em sequência (inserirNaFaixa encosta no fim), então mantemos a
  // sequência sem frestas depois de operações iniciadas aqui.
  function normalizarFaixaAudio(nomeFaixa) {
    if (nomeFaixa === "video") return;
    var cursor = 0, mudou = false;
    lista(nomeFaixa).forEach(function (c) {
      c.durationTicks = Math.max(0, c.sourceOutTicks - c.sourceInTicks);
      if (c.timelineStartTicks !== cursor) { c.timelineStartTicks = cursor; mudou = true; }
      cursor += c.durationTicks;
    });
    if (mudou) {
      chassi.bus.dispatchEvent(new CustomEvent("timeline:alterada", {
        detail: { motivo: "normalizar", faixa: nomeFaixa }
      }));
    }
  }

  // ---- Onda dupla Pico+RMS (desenho do ondas.js refinado, com cache) ----
  function canvasOnda(clipe, larguraPx) {
    var arq = estado().arquivos[clipe.idArquivo];
    if (!arq || !arq.picosOnda || !window.IlhaOndas) return null;
    var dpr = window.devicePixelRatio || 1;
    var chave = [clipe.idArquivo, clipe.sourceInTicks, clipe.sourceOutTicks,
                 Math.round(larguraPx), dpr].join("|");
    var cvs = cacheOndas[chave];
    if (!cvs) {
      cvs = document.createElement("canvas");
      cvs.width = Math.max(1, Math.floor(larguraPx * dpr));
      cvs.height = Math.floor(38 * dpr);
      window.IlhaOndas.desenhar(cvs, clipe);
      cacheOndas[chave] = cvs;
      cacheOndasOrdem.push(chave);
      if (cacheOndasOrdem.length > 120) delete cacheOndas[cacheOndasOrdem.shift()];
    }
    cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    return cvs;
  }

  function criarMicroBotao(texto, titulo, acao) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = texto;
    b.title = titulo;
    b.style.cssText = "padding:1px 6px;font-size:11px;line-height:1.4;border-radius:4px;";
    b.addEventListener("pointerdown", function (ev) { ev.stopPropagation(); });
    b.addEventListener("click", function (ev) { ev.stopPropagation(); acao(); });
    return b;
  }

  // ---- Trim por arrasto (ao vivo, um undo por arrasto) ----
  function iniciarArrastoBorda(ev, nomeFaixa, clipe, lado) {
    ev.preventDefault();
    ev.stopPropagation();
    selecionado = { faixa: nomeFaixa, idClip: clipe.idClip };
    arrasto = {
      nomeFaixa: nomeFaixa,
      idClip: clipe.idClip,
      lado: lado,
      startX: ev.clientX,
      origIn: clipe.sourceInTicks,
      origOut: clipe.sourceOutTicks,
      undoBase: estado().historico.undo.length,
      mexeu: false
    };
    document.body.style.cursor = "ew-resize";
  }

  window.addEventListener("pointermove", function (ev) {
    if (esfregandoAgulha && ultimoRender) {
      var regua = ultimoRender.container.querySelector(".ilha-regua");
      if (regua) {
        var r = regua.getBoundingClientRect();
        chassi.moverAgulha(pxParaTicks(Math.max(0, ev.clientX - r.left)), "usuario");
      }
      return;
    }
    if (!arrasto) return;
    var deltaTicks = pxParaTicks(ev.clientX - arrasto.startX);
    if (deltaTicks === 0) return;
    var novoIn = arrasto.lado === "inicio" ? arrasto.origIn + deltaTicks : arrasto.origIn;
    var novoOut = arrasto.lado === "fim" ? arrasto.origOut + deltaTicks : arrasto.origOut;
    if (chassi.apararClipe(arrasto.nomeFaixa, arrasto.idClip, novoIn, novoOut)) {
      arrasto.mexeu = true;
      // Um arrasto = uma entrada de histórico: descarta os snapshots
      // intermédios, mantendo o de antes do arrasto para o Ctrl+Z.
      var undo = estado().historico.undo;
      if (undo.length > arrasto.undoBase + 1) undo.splice(arrasto.undoBase + 1);
      normalizarFaixaAudio(arrasto.nomeFaixa);
    }
  });

  window.addEventListener("pointerup", function () {
    esfregandoAgulha = false;
    if (arrasto) {
      if (arrasto.mexeu) suprimirCliqueAte = Date.now() + 250;
      arrasto = null;
      document.body.style.cursor = "";
    }
  });

  // ---- Lâmina ----
  function definirLamina(ativa) {
    laminaAtiva = !!ativa;
    var bt = document.getElementById("toolLamina");
    if (bt) {
      bt.classList.toggle("ativo", laminaAtiva);
      bt.style.borderColor = laminaAtiva ? "#ff4d4d" : "";
      bt.style.background = laminaAtiva ? "#4a1f24" : "";
    }
    if (ultimoRender) render(ultimoRender.container, true);
  }
  function garantirBotaoLamina() {
    if (document.getElementById("toolLamina")) return;
    var cortar = document.getElementById("cortar");
    if (!cortar || !cortar.parentNode) return;
    var bt = document.createElement("button");
    bt.id = "toolLamina";
    bt.type = "button";
    bt.textContent = "🗡 LÂMINA";
    bt.title = "Com a lâmina ativa, clique num clipe para cortar naquele ponto (ou Alt+clique)";
    bt.addEventListener("click", function () { definirLamina(!laminaAtiva); });
    cortar.parentNode.insertBefore(bt, cortar.nextSibling);
  }

  // ---- Render ----
  function assinatura() {
    var t = estado().timeline;
    var partes = [pixelsPorSegundo(), selecionado ? selecionado.idClip : "",
      laminaAtiva ? 1 : 0, legendaSelecionadaId || ""];
    (t.legendas || []).forEach(function (b) {
      partes.push(["leg", b.id, b.inicioTicks, b.fimTicks, b.texto].join(":"));
    });
    FAIXAS.forEach(function (f) {
      t[f.chave].forEach(function (c) {
        var arq = estado().arquivos[c.idArquivo];
        partes.push([f.nome, c.idClip, c.timelineStartTicks, c.sourceInTicks,
                     c.sourceOutTicks, arq && arq.picosOnda ? 1 : 0].join(":"));
      });
    });
    return partes.join("|");
  }

  // Largura útil da área das pistas. Quem manda na largura visível é o
  // CSS, não esta medida: o contentor tem min-width:100% e régua/trilhos
  // têm width:100%, por isso ocupam sempre toda a largura da área das
  // pistas mesmo se esta medida vier curta ou zero no instante do
  // render (layout ainda a assentar, painel a abrir, cache antigo).
  // A medida só serve para saber quando o conteúdo, no zoom atual, é
  // maior que a área visível e a área tem de rolar na horizontal.
  // Sem fallback fixo: o antigo "|| 600" prendia as faixas em 600px.
  function larguraDisponivel(container) {
    var pai = container.parentElement;
    if (!pai) return 0;
    var larguraPai = pai.clientWidth ||
      (pai.getBoundingClientRect ? pai.getBoundingClientRect().width : 0);
    if (!larguraPai) return 0;
    var cs = window.getComputedStyle ? window.getComputedStyle(pai) : null;
    var pad = cs ? (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) : 0;
    return Math.max(0, larguraPai - pad);
  }

  // Se a área das pistas mudar de largura depois do render (janela
  // redimensionada, painel que abre, layout que assenta, barra de
  // rolagem que aparece), redesenha com a medida nova. O ResizeObserver
  // apanha o que o resize da janela não apanha.
  var observadorPai = null, paiObservado = null;
  function observarPai(container) {
    var pai = container.parentElement;
    if (!pai || pai === paiObservado || typeof ResizeObserver === "undefined") return;
    if (observadorPai) observadorPai.disconnect();
    paiObservado = pai;
    observadorPai = new ResizeObserver(function () {
      if (ultimoRender) render(ultimoRender.container);
    });
    observadorPai.observe(pai);
  }

  function render(container, forcar) {
    if (!container) return;
    garantirBotaoLamina();
    observarPai(container);
    var t = estado().timeline;
    var disponivel = larguraDisponivel(container);
    var sig = assinatura() + "|w" + disponivel;
    // Só a agulha mexeu (reprodução/esfrega): desloca a linha e pronto.
    if (!forcar && ultimoRender && ultimoRender.container === container &&
        ultimoRender.assinatura === sig && ultimoRender.agulhaEl) {
      ultimoRender.agulhaEl.style.left = ticksParaPx(t.agulhaTicks) + "px";
      return;
    }

    var pps = pixelsPorSegundo();
    var largura = Math.max(disponivel, Math.ceil(ticksParaPx(duracaoTotalTicks())) + 80);
    // min-width:100% é a trava: mesmo que "largura" venha curta (medida
    // do pai a zero/curta no render), o contentor estica até à largura
    // toda da área das pistas; régua e trilhos a 100% acompanham. Só
    // quando o conteúdo é maior que a área é que a largura em px manda
    // e a área rola na horizontal.
    container.style.width = largura + "px";
    container.style.minWidth = "100%";
    container.innerHTML = "";

    // Régua com passo adaptativo ao zoom.
    var regua = document.createElement("div");
    regua.className = "ilha-regua";
    regua.style.width = "100%";
    var passos = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600];
    var passo = passos.find(function (p) { return p * pps >= 64; }) || 600;
    var totalSeg = Math.ceil(chassi.ticksParaSegundos(duracaoTotalTicks()));
    for (var s = 0; s <= totalSeg; s += passo) {
      var marca = document.createElement("span");
      marca.style.left = (s * pps) + "px";
      marca.textContent = chassi.formatarTimecode(chassi.segundosParaTicks(s)).slice(3, 8);
      regua.appendChild(marca);
    }
    regua.addEventListener("pointerdown", function (ev) {
      var r = regua.getBoundingClientRect();
      esfregandoAgulha = true;
      chassi.moverAgulha(pxParaTicks(Math.max(0, ev.clientX - r.left)), "usuario");
    });
    container.appendChild(regua);

    FAIXAS.forEach(function (f) {
      var trilho = document.createElement("div");
      trilho.className = "ilha-faixa ilha-faixa-trilho";
      trilho.id = f.idTrilho;
      trilho.style.width = "100%";
      var rot = document.createElement("span");
      rot.className = "ilha-rotulo";
      rot.textContent = f.rotulo;
      trilho.appendChild(rot);
      trilho.addEventListener("pointerdown", function (ev) {
        if (ev.target !== trilho) return;
        var r = trilho.getBoundingClientRect();
        chassi.moverAgulha(pxParaTicks(Math.max(0, ev.clientX - r.left)), "usuario");
      });

      t[f.chave].forEach(function (clipe, indice) {
        var arq = estado().arquivos[clipe.idArquivo];
        var larguraPx = Math.max(2, ticksParaPx(clipe.durationTicks));
        var segDur = chassi.ticksParaSegundos(clipe.durationTicks);
        var bloco = document.createElement("div");
        bloco.className = "ilha-clipe " + (f.nome === "video" ? "video" : "audio") +
          (selecionado && selecionado.idClip === clipe.idClip ? " sel" : "");
        bloco.dataset.idClip = clipe.idClip;
        bloco.style.left = ticksParaPx(clipe.timelineStartTicks) + "px";
        bloco.style.width = larguraPx + "px";
        bloco.style.background = f.cor;
        bloco.title = (arq ? arq.nome : "Trecho") + " [" + segDur.toFixed(2) + "s]";

        var onda = canvasOnda(clipe, larguraPx);
        if (onda) bloco.appendChild(onda);

        var titulo = document.createElement("span");
        titulo.textContent = (arq ? arq.nome : "Trecho") + " [" + segDur.toFixed(2) + "s]";
        bloco.appendChild(titulo);

        // Controles de ordem e remoção.
        var controles = document.createElement("div");
        controles.style.cssText =
          "position:absolute;right:9px;top:1px;z-index:5;display:flex;gap:3px;";
        if (t[f.chave].length > 1) {
          if (indice > 0) controles.appendChild(criarMicroBotao("◀", "Mover para antes", function () {
            if (chassi.moverClipe(f.nome, clipe.idClip, indice - 1)) normalizarFaixaAudio(f.nome);
          }));
          if (indice < t[f.chave].length - 1) controles.appendChild(criarMicroBotao("▶", "Mover para depois", function () {
            if (chassi.moverClipe(f.nome, clipe.idClip, indice + 1)) normalizarFaixaAudio(f.nome);
          }));
        }
        controles.appendChild(criarMicroBotao("✕", "Remover trecho", function () {
          chassi.removerClipe(f.nome, clipe.idClip);
          if (selecionado && selecionado.idClip === clipe.idClip) selecionado = null;
          normalizarFaixaAudio(f.nome);
        }));
        bloco.appendChild(controles);

        // Alças de trim.
        [["inicio", "left", "Arraste para aparar o início"],
         ["fim", "right", "Arraste para aparar o final"]].forEach(function (cfg) {
          var alca = document.createElement("div");
          alca.title = cfg[2];
          alca.style.cssText = "position:absolute;" + cfg[1] + ":0;top:0;bottom:0;width:7px;" +
            "cursor:ew-resize;z-index:4;background:rgba(255,255,255,0.25);touch-action:none;";
          alca.addEventListener("pointerdown", function (ev) {
            iniciarArrastoBorda(ev, f.nome, clipe, cfg[0]);
          });
          bloco.appendChild(alca);
        });

        // Mira da lâmina.
        var mira = document.createElement("div");
        mira.style.cssText = "position:absolute;top:0;bottom:0;width:1.5px;background:#ff4d4d;" +
          "display:none;z-index:3;pointer-events:none;";
        bloco.appendChild(mira);
        bloco.addEventListener("pointermove", function (ev) {
          if (!laminaAtiva && !ev.altKey) {
            mira.style.display = "none";
            bloco.style.cursor = "pointer";
            return;
          }
          var r = bloco.getBoundingClientRect();
          mira.style.left = (ev.clientX - r.left) + "px";
          mira.style.display = "block";
          bloco.style.cursor = "crosshair";
        });
        bloco.addEventListener("pointerleave", function () { mira.style.display = "none"; });

        // Um pointerdown novo é clique intencional; o clique fantasma do
        // fim do trim não tem pointerdown entre o pointerup e ele.
        bloco.addEventListener("pointerdown", function () { suprimirCliqueAte = 0; });
        // Clique: corta (lâmina/Alt) ou seleciona e posiciona a agulha.
        bloco.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (Date.now() < suprimirCliqueAte) return;
          var r = bloco.getBoundingClientRect();
          var prop = Math.max(0, Math.min(1, (ev.clientX - r.left) / Math.max(1, r.width)));
          var tickAlvo = clipe.timelineStartTicks + Math.round(clipe.durationTicks * prop);
          selecionado = { faixa: f.nome, idClip: clipe.idClip };
          legendaSelecionadaId = null;
          if (laminaAtiva || ev.altKey) {
            if (chassi.cortarClipe(f.nome, clipe.idClip, tickAlvo)) normalizarFaixaAudio(f.nome);
          } else {
            chassi.moverAgulha(tickAlvo, "usuario");
          }
          render(container, true);
          container.dispatchEvent(new CustomEvent("ilha:selecao", { bubbles: true }));
        });

        trilho.appendChild(bloco);
      });
      container.appendChild(trilho);
    });

    // Faixa Legendas (ia-studio): blocos de texto no tempo, clicáveis
    // para selecionar/editar nas Propriedades. Só aparece com blocos.
    var blocosLegenda = t.legendas || [];
    if (blocosLegenda.length) {
      var trilhoLeg = document.createElement("div");
      trilhoLeg.className = "ilha-faixa ilha-faixa-trilho ilha-faixa-legendas";
      trilhoLeg.id = "trilhoLegendas";
      trilhoLeg.style.width = "100%";
      trilhoLeg.style.minHeight = "52px";
      trilhoLeg.style.flex = "0 0 52px";
      var rotLeg = document.createElement("span");
      rotLeg.className = "ilha-rotulo";
      rotLeg.textContent = "Legendas";
      trilhoLeg.appendChild(rotLeg);
      trilhoLeg.addEventListener("pointerdown", function (ev) {
        if (ev.target !== trilhoLeg) return;
        var r = trilhoLeg.getBoundingClientRect();
        chassi.moverAgulha(pxParaTicks(Math.max(0, ev.clientX - r.left)), "usuario");
      });
      blocosLegenda.forEach(function (bloco) {
        var el = document.createElement("div");
        el.className = "ilha-clipe legenda" +
          (legendaSelecionadaId === bloco.id ? " sel" : "");
        el.dataset.idLegenda = bloco.id;
        el.style.left = ticksParaPx(bloco.inicioTicks) + "px";
        el.style.width = Math.max(8, ticksParaPx(bloco.fimTicks - bloco.inicioTicks)) + "px";
        el.style.background = "#7a5a1e";
        el.title = bloco.texto;
        var tituloLeg = document.createElement("span");
        tituloLeg.textContent = bloco.texto;
        el.appendChild(tituloLeg);
        el.addEventListener("click", function (ev) {
          ev.stopPropagation();
          legendaSelecionadaId = bloco.id;
          selecionado = null;
          chassi.moverAgulha(bloco.inicioTicks, "usuario");
          render(container, true);
          container.dispatchEvent(new CustomEvent("ilha:selecao", { bubbles: true }));
        });
        trilhoLeg.appendChild(el);
      });
      container.appendChild(trilhoLeg);
    }

    var agulha = document.createElement("div");
    agulha.className = "ilha-agulha ilha-agulha-linha";
    agulha.style.left = ticksParaPx(t.agulhaTicks) + "px";
    container.appendChild(agulha);

    ultimoRender = { container: container, assinatura: sig, agulhaEl: agulha };
  }

  // ---- Operações pedidas pela página (todas pelo chassi) ----
  function cortarNaAgulha() {
    var t = estado().timeline, feito = false;
    FAIXAS.forEach(function (f) {
      var alvo = t[f.chave].find(function (c) {
        return t.agulhaTicks > c.timelineStartTicks &&
               t.agulhaTicks < c.timelineStartTicks + c.durationTicks;
      });
      if (alvo && chassi.cortarClipe(f.nome, alvo.idClip, t.agulhaTicks)) {
        feito = true;
        normalizarFaixaAudio(f.nome);
      }
    });
    return feito;
  }
  function apararSelecionado(deltaInSeg, deltaOutSeg) {
    var s = clipeSelecionado(); if (!s) return false;
    var ok = chassi.apararClipe(s.faixa, s.clipe.idClip,
      s.clipe.sourceInTicks + chassi.segundosParaTicks(deltaInSeg),
      s.clipe.sourceOutTicks + chassi.segundosParaTicks(deltaOutSeg));
    if (ok) normalizarFaixaAudio(s.faixa);
    return ok;
  }
  function moverSelecionado(direcao) {
    var s = clipeSelecionado(); if (!s) return false;
    var idx = lista(s.faixa).findIndex(function (c) { return c.idClip === s.clipe.idClip; });
    var ok = chassi.moverClipe(s.faixa, s.clipe.idClip, idx + direcao);
    if (ok) normalizarFaixaAudio(s.faixa);
    return ok;
  }
  function apagarSelecionado() {
    var leg = legendaSelecionada();
    if (leg) {
      legendaSelecionadaId = null;
      return chassi.removerLegenda ? chassi.removerLegenda(leg.id) : false;
    }
    var s = clipeSelecionado(); if (!s) return false;
    chassi.removerClipe(s.faixa, s.clipe.idClip);
    selecionado = null;
    normalizarFaixaAudio(s.faixa);
    return true;
  }
  function zoom(fator) {
    var t = estado().timeline;
    t.zoomPxPorSegundo = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, pixelsPorSegundo() * fator));
    chassi.bus.dispatchEvent(new CustomEvent("timeline:alterada", { detail: { motivo: "zoom" } }));
    return t.zoomPxPorSegundo;
  }

  document.addEventListener("keydown", function (e) {
    var alvo = e.target;
    if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "TEXTAREA")) return;
    if (e.key === "Delete") apagarSelecionado();
    if (e.key.toLowerCase() === "c" && !e.ctrlKey && !e.metaKey) definirLamina(!laminaAtiva);
  });

  // Janela redimensionada: redesenha para a timeline voltar a ocupar
  // toda a largura (a assinatura inclui a largura, por isso não fica
  // presa ao tamanho anterior).
  // Layout assentado depois do primeiro render: redesenha uma vez com
  // a largura real da área das pistas.
  window.addEventListener("load", function () {
    if (ultimoRender) render(ultimoRender.container);
  });
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    if (!ultimoRender) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (ultimoRender) render(ultimoRender.container);
    }, 120);
  });

  garantirBotaoLamina();

  window.IlhaTimeline = {
    render: render,
    clipeSelecionado: clipeSelecionado,
    legendaSelecionada: legendaSelecionada,
    cortarNaAgulha: cortarNaAgulha,
    apararSelecionado: apararSelecionado,
    moverSelecionado: moverSelecionado,
    apagarSelecionado: apagarSelecionado,
    zoom: zoom,
    definirLamina: definirLamina,
    laminaAtiva: function () { return laminaAtiva; },
    duracaoTotalTicks: duracaoTotalTicks,
    _pixelsPorSegundo: pixelsPorSegundo
  };
})();
