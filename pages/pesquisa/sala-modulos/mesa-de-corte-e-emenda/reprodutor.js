(function () {
  "use strict";

  // Reprodutor (Versão Blindada): buffer duplo ping-pong no vídeo e nas
  // faixas de áudio, pré-aquecimento do próximo clipe, correção de deriva,
  // aspect fit no monitor, narração silencia o som do vídeo, transporte e
  // quadro a quadro. Liga-se à página real: IlhaReprodutor.ligar(#previa),
  // tocar/pausar/parar/mostrarEm, agulha emitida com origem "reprodutor".

  var chassi = window.IlhaChassi;
  if (!chassi) return;

  var ORIGEM = "reprodutor";
  var PRE_AQUECER_SEG = 2.0;      // pré-carrega o próximo clipe 2 s antes da emenda
  var DERIVA_SEEK_SEG = 0.12;     // acima disto, seek duro
  var DERIVA_SUAVE_SEG = 0.045;   // acima disto, corrige com playbackRate

  var monitor = null;             // canvas que substitui visualmente o #previa
  var ctx = null;
  var reproduzindo = false;
  var rafId = null;
  var inicioParedeMs = 0;         // relógio de parede no arranque
  var inicioTicks = 0;            // agulha no arranque (avanço absoluto, sem somar deltas)

  function estado() { return chassi.obterEstado(); }
  function seg(ticks) { return chassi.ticksParaSegundos(ticks); }

  // ---------- jogadores (ping-pong) ----------
  function novoJogador(tipo) {
    var el = document.createElement(tipo);
    el.preload = "auto";
    if (tipo === "video") { el.playsInline = true; }
    return { el: el, idClip: null, idArquivo: null, seekPendente: null };
  }
  var video = { ativo: novoJogador("video"), reserva: novoJogador("video") };
  var audios = {
    narracao: { ativo: novoJogador("audio"), reserva: novoJogador("audio") },
    musica:   { ativo: novoJogador("audio"), reserva: novoJogador("audio") }
  };

  function todosJogadores() {
    return [video.ativo, video.reserva,
            audios.narracao.ativo, audios.narracao.reserva,
            audios.musica.ativo, audios.musica.reserva];
  }

  // Seek seguro: antes dos metadados, guarda e aplica no loadedmetadata.
  function buscar(jogador, alvoSeg) {
    alvoSeg = Math.max(0, alvoSeg);
    if (jogador.el.readyState >= 1) {
      jogador.seekPendente = null;
      if (Math.abs(jogador.el.currentTime - alvoSeg) > 0.001) {
        try { jogador.el.currentTime = alvoSeg; } catch (e) { /* sem metadados ainda */ }
      }
    } else {
      jogador.seekPendente = alvoSeg;
    }
  }

  function carregar(jogador, arq, idClip, alvoSeg) {
    if (jogador.idArquivo !== arq.id || !jogador.el.src) {
      jogador.idArquivo = arq.id;
      jogador.el.src = arq.url;
      jogador.el.load();
    }
    jogador.idClip = idClip;
    buscar(jogador, alvoSeg);
  }

  function limparJogador(jogador) {
    jogador.el.pause();
    jogador.el.removeAttribute("src");
    jogador.el.load();
    jogador.idClip = null;
    jogador.idArquivo = null;
    jogador.seekPendente = null;
    jogador.el.playbackRate = 1.0;
  }

  // Redesenha o monitor quando um seek do vídeo ativo termina (scrub parado
  // mostra o quadro certo, não o anterior) e aplica seeks pendentes.
  todosJogadores().forEach(function (jogador) {
    jogador.el.addEventListener("loadedmetadata", function () {
      if (jogador.seekPendente !== null) buscar(jogador, jogador.seekPendente);
    });
    jogador.el.addEventListener("seeked", function () {
      if (jogador === video.ativo) desenharMonitor();
    });
  });

  // ---------- linha do tempo ----------
  function buscarClipeNoTick(lista, tick) {
    for (var i = 0; i < lista.length; i++) {
      var c = lista[i];
      if (tick >= c.timelineStartTicks && tick < c.timelineStartTicks + c.durationTicks) {
        return { clipe: c, indice: i };
      }
    }
    return null;
  }

  function duracaoTotalTicks() {
    var t = estado().timeline, fim = 0;
    [t.faixaVideo, t.faixaNarracao, t.faixaMusica].forEach(function (lista) {
      lista.forEach(function (c) {
        fim = Math.max(fim, c.timelineStartTicks + c.durationTicks);
      });
    });
    return fim;
  }

  // Ganho do clipe com fades de entrada/saída (0..1).
  function volumeDoClipe(clipe, tick) {
    if (clipe.mutado) return 0; // áudio separado/multicâmera: imagem sem som
    var v = Math.min(1, Math.pow(10, (clipe.ganhoDb || 0) / 20));
    var dentroMs = seg(tick - clipe.timelineStartTicks) * 1000;
    var restamMs = seg(clipe.timelineStartTicks + clipe.durationTicks - tick) * 1000;
    if (clipe.fadeInMs > 0 && dentroMs < clipe.fadeInMs) v *= Math.max(0, dentroMs / clipe.fadeInMs);
    if (clipe.fadeOutMs > 0 && restamMs < clipe.fadeOutMs) v *= Math.max(0, restamMs / clipe.fadeOutMs);
    return Math.max(0, Math.min(1, v));
  }

  // Correção de deriva: seek duro se longe, playbackRate suave se perto.
  function corrigirDeriva(jogador, alvoSeg, emReproducao) {
    if (jogador.el.readyState < 1) { buscar(jogador, alvoSeg); return; }
    var deriva = alvoSeg - jogador.el.currentTime;
    if (!emReproducao || Math.abs(deriva) > DERIVA_SEEK_SEG) {
      buscar(jogador, alvoSeg);
      jogador.el.playbackRate = 1.0;
    } else if (Math.abs(deriva) > DERIVA_SUAVE_SEG) {
      jogador.el.playbackRate = deriva > 0 ? 1.03 : 0.97;
    } else {
      jogador.el.playbackRate = 1.0;
    }
  }

  function tocarJogador(jogador) {
    if (jogador.el.paused) {
      var p = jogador.el.play();
      if (p && p.catch) p.catch(function () { /* arranque recusado: fica pausado */ });
    }
  }

  // Pré-aquece o próximo clipe no jogador reserva (pausado, já no sourceIn).
  function prepararReserva(par, proximo) {
    if (!proximo) { par.reserva.idClip = null; return; }
    // Reserva ocupada com a cauda do anterior numa transição: não apagar.
    if (par === video && par.reserva.idClip &&
        String(par.reserva.idClip).indexOf(":trans") > -1) return;
    if (par.reserva.idClip === proximo.idClip) return;
    var arq = estado().arquivos[proximo.idArquivo];
    if (!arq) { par.reserva.idClip = null; return; }
    par.reserva.el.pause();
    par.reserva.el.playbackRate = 1.0;
    carregar(par.reserva, arq, proximo.idClip, seg(proximo.sourceInTicks));
  }

  // Sincroniza um par ping-pong com o clipe sob a agulha (ou silêncio/preto).
  // Devolve true se há clipe ativo nesta faixa neste tick.
  function sincronizarPar(par, lista, tick, emReproducao, aoAtivar) {
    var busca = buscarClipeNoTick(lista, tick);
    if (!busca) {
      par.ativo.el.pause();
      par.ativo.idClip = null;
      prepararReserva(par, lista.length && tick < lista[0].timelineStartTicks ? lista[0] : null);
      return false;
    }
    var clipe = busca.clipe;
    var arq = estado().arquivos[clipe.idArquivo];
    if (!arq) { par.ativo.el.pause(); par.ativo.idClip = null; return false; }

    // Troca ping-pong instantânea se o clipe já estava pré-aquecido.
    if (par.ativo.idClip !== clipe.idClip && par.reserva.idClip === clipe.idClip) {
      var temp = par.ativo;
      par.ativo = par.reserva;
      par.reserva = temp;
      par.reserva.el.pause();
      par.reserva.el.playbackRate = 1.0;
      par.reserva.idClip = null;
    }
    if (par.ativo.idClip !== clipe.idClip) {
      carregar(par.ativo, arq, clipe.idClip,
        seg(clipe.sourceInTicks + (tick - clipe.timelineStartTicks)));
    }

    var alvoSeg = seg(clipe.sourceInTicks + (tick - clipe.timelineStartTicks));
    corrigirDeriva(par.ativo, alvoSeg, emReproducao);
    if (aoAtivar) aoAtivar(par.ativo, clipe);
    if (emReproducao) tocarJogador(par.ativo);
    else if (!par.ativo.el.paused) par.ativo.el.pause();

    var restamSeg = seg(clipe.timelineStartTicks + clipe.durationTicks - tick);
    if (restamSeg <= PRE_AQUECER_SEG) prepararReserva(par, lista[busca.indice + 1] || null);
    return true;
  }

  // ---------- monitor (aspect fit, sem distorção) ----------
  function dimensionarMonitor() {
    if (!monitor) return;
    var cfg = estado().config;
    var escala = Math.min(1, 1280 / Math.max(1, cfg.largura));
    monitor.width = Math.max(2, Math.round(cfg.largura * escala));
    monitor.height = Math.max(2, Math.round(cfg.altura * escala));
  }

  var tickAtual = 0;
  var imagensCache = {};
  function imagemDe(arq) {
    if (!arq) return null;
    if (!imagensCache[arq.id]) {
      var im = new Image();
      im.onload = function () { desenharMonitor(); };
      im.src = arq.url;
      imagensCache[arq.id] = im;
    }
    return imagensCache[arq.id];
  }
  function midiaDoClipe(clipe) {
    if (!clipe) return null;
    var arq = estado().arquivos[clipe.idArquivo];
    if (arq && arq.tipo === "imagem") return imagemDe(arq);
    return null;
  }
  function desenharMonitor() {
    if (!ctx || !monitor) return;
    var el = video.ativo.el;
    var lista = estado().timeline.faixaVideo;
    var busca = buscarClipeNoTick(lista, tickAtual);
    var clipe = busca ? busca.clipe : null;
    var trans = null;
    if (clipe && window.IlhaEfeitos) {
      var mapeados = lista.map(function (c) {
        return { inicioSeg: seg(c.timelineStartTicks),
                 fimSeg: seg(c.timelineStartTicks + c.durationTicks),
                 inSeg: seg(c.sourceInTicks), outSeg: seg(c.sourceOutTicks),
                 transicaoEntrada: c.transicaoEntrada || null };
      });
      var info = window.IlhaEfeitos.transicaoEm(mapeados, busca.indice, seg(tickAtual));
      if (info) {
        // O clipe anterior toca na reserva durante a transição.
        var ant = lista[info.indiceAnterior];
        var arqAnt = estado().arquivos[ant.idArquivo];
        if (arqAnt && video.reserva.idClip !== ant.idClip + ":trans") {
          carregar(video.reserva, arqAnt, ant.idClip + ":trans", info.anteriorSeg);
          if (reproduzindo) tocarJogador(video.reserva);
        } else if (!reproduzindo) {
          buscar(video.reserva, info.anteriorSeg);
        }
        trans = { tipo: info.tipo, progresso: info.progresso,
                  midiaAnterior: midiaDoClipe(ant) || video.reserva.el };
      } else if (video.reserva.idClip &&
                 String(video.reserva.idClip).indexOf(":trans") > -1) {
        video.reserva.el.pause();
        video.reserva.idClip = null; // liberta a reserva p/ pré-aquecer
      }
    }
    var imgAtual = midiaDoClipe(clipe);
    if (window.IlhaEfeitos && (video.ativo.idClip || imgAtual)) {
      window.IlhaEfeitos.desenhar(ctx, imgAtual || el, clipe ? clipe.cor : null, trans,
                                  monitor.width, monitor.height);
    } else {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, monitor.width, monitor.height);
      if (imgAtual && imgAtual.naturalWidth) {
        var escI = Math.min(monitor.width / imgAtual.naturalWidth, monitor.height / imgAtual.naturalHeight);
        var largI = Math.round(imgAtual.naturalWidth * escI);
        var altI = Math.round(imgAtual.naturalHeight * escI);
        ctx.drawImage(imgAtual, Math.round((monitor.width - largI) / 2),
                      Math.round((monitor.height - altI) / 2), largI, altI);
      } else if (video.ativo.idClip && el.readyState >= 2 && el.videoWidth) {
        var escala = Math.min(monitor.width / el.videoWidth, monitor.height / el.videoHeight);
        var larg = Math.round(el.videoWidth * escala);
        var alt = Math.round(el.videoHeight * escala);
        ctx.drawImage(el, Math.round((monitor.width - larg) / 2),
                          Math.round((monitor.height - alt) / 2), larg, alt);
      }
    }
    // Legenda do instante da agulha, por cima da imagem (ia-studio).
    if (window.IlhaIA && estado().timeline.legendas) {
      var blocos = estado().timeline.legendas.map(function (b) {
        return { inicio: seg(b.inicioTicks), fim: seg(b.fimTicks), texto: b.texto };
      });
      var atual = window.IlhaIA.legendaEm(blocos, seg(tickAtual));
      if (atual) {
        window.IlhaIA.desenharLegenda(ctx, atual.texto,
          monitor.width, monitor.height);
      }
    }
  }

  function sincronizarQuadro(tick, emReproducao) {
    tickAtual = tick;
    var t = estado().timeline;
    var temNarracao = sincronizarPar(audios.narracao, t.faixaNarracao, tick, emReproducao,
      function (jogador, clipe) { jogador.el.volume = volumeDoClipe(clipe, tick); });
    sincronizarPar(audios.musica, t.faixaMusica, tick, emReproducao,
      function (jogador, clipe) { jogador.el.volume = volumeDoClipe(clipe, tick); });
    // Narração ativa silencia o som original do vídeo (não embolar vozes);
    // sem narração, o vídeo soa com o ganho do clipe, junto da música.
    var buscaV = buscarClipeNoTick(t.faixaVideo, tick);
    var arqV = buscaV ? estado().arquivos[buscaV.clipe.idArquivo] : null;
    if (arqV && arqV.tipo === "imagem") {
      video.ativo.el.pause(); video.ativo.idClip = null;
    } else sincronizarPar(video, t.faixaVideo, tick, emReproducao,
      function (jogador, clipe) {
        jogador.el.muted = temNarracao;
        jogador.el.volume = volumeDoClipe(clipe, tick);
      });
    desenharMonitor();
  }

  // ---------- transporte ----------
  function ciclo() {
    if (!reproduzindo) return;
    // Avanço absoluto desde o arranque: quantizar o delta de cada quadro
    // (16 ms a 60 Hz = meio quadro) arredondaria para 1 quadro e tocaria
    // a ~2x a velocidade. O total decorrido quantiza certo.
    var decorridoSeg = (performance.now() - inicioParedeMs) / 1000;
    var tick = inicioTicks + chassi.segundosParaTicks(decorridoSeg);
    var total = duracaoTotalTicks();
    if (tick >= total) {
      pausar();
      chassi.moverAgulha(total, ORIGEM);
      sincronizarQuadro(Math.max(0, total - 1), false);
      return;
    }
    chassi.moverAgulha(tick, ORIGEM);
    sincronizarQuadro(tick, true);
    rafId = requestAnimationFrame(ciclo);
  }

  function tocar() {
    if (reproduzindo) return;
    var total = duracaoTotalTicks();
    if (!total) return;
    var agulha = estado().timeline.agulhaTicks;
    if (agulha >= total) agulha = 0; // no fim, TOCAR recomeça do início
    reproduzindo = true;
    inicioTicks = agulha;
    inicioParedeMs = performance.now();
    if (agulha !== estado().timeline.agulhaTicks) chassi.moverAgulha(agulha, ORIGEM);
    sincronizarQuadro(agulha, true);
    rafId = requestAnimationFrame(ciclo);
  }

  function pausar() {
    reproduzindo = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    todosJogadores().forEach(function (j) { j.el.pause(); j.el.playbackRate = 1.0; });
  }

  function parar() {
    pausar();
    chassi.moverAgulha(0, ORIGEM);
    sincronizarQuadro(0, false);
  }

  function mostrarEm(ticks) {
    if (reproduzindo) {
      // Scrub durante a reprodução: rebaseia o relógio e segue a tocar daí.
      inicioTicks = ticks;
      inicioParedeMs = performance.now();
      sincronizarQuadro(ticks, true);
    } else {
      sincronizarQuadro(ticks, false);
    }
  }

  function passoQuadro(direcao) {
    pausar();
    var est = estado();
    var umQuadro = Math.round(chassi.TICKS_POR_SEGUNDO / est.config.fps);
    var atual = Math.round(est.timeline.agulhaTicks / umQuadro) * umQuadro;
    var alvo = Math.max(0, Math.min(duracaoTotalTicks(), atual + direcao * umQuadro));
    chassi.moverAgulha(alvo, ORIGEM);
    sincronizarQuadro(alvo, false);
  }

  // ---------- ligação à página ----------
  function ligar(elPrevia) {
    if (monitor) { mostrarEm(estado().timeline.agulhaTicks); return; }
    monitor = document.createElement("canvas");
    monitor.id = "ilhaCanvasMonitor";
    monitor.style.cssText =
      "display:block;flex:0 1 auto;min-width:0;min-height:0;" +
      "width:auto;height:auto;max-width:100%;max-height:100%;" +
      "background:#000;border:1px solid #2a4a68;border-radius:10px";
    try { ctx = monitor.getContext("2d", { alpha: false }); } catch (e) { ctx = null; }
    dimensionarMonitor();
    if (elPrevia && elPrevia.parentNode) {
      elPrevia.parentNode.insertBefore(monitor, elPrevia);
      elPrevia.style.display = "none"; // o monitor canvas é a prévia visual
    } else {
      document.body.appendChild(monitor);
    }
    // Quadro a quadro junto ao transporte existente (a página não os tem).
    var btnParar = document.getElementById("parar");
    if (btnParar && btnParar.parentNode) {
      [["◀❘", "Quadro anterior", -1], ["❘▶", "Quadro seguinte", 1]].forEach(function (def) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = def[0];
        b.title = def[1];
        b.addEventListener("click", function () { passoQuadro(def[2]); });
        btnParar.parentNode.insertBefore(b, btnParar.nextSibling);
        btnParar = b;
      });
    }
    mostrarEm(estado().timeline.agulhaTicks);
  }

  window.addEventListener("keydown", function (e) {
    if (e.code !== "Space" || e.repeat) return;
    var alvo = document.activeElement;
    var tag = alvo && alvo.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "BUTTON" ||
        (alvo && alvo.isContentEditable)) return; // espaço em botão já clica nele
    e.preventDefault();
    reproduzindo ? pausar() : tocar();
  });

  chassi.bus.addEventListener("agulha:movida", function (e) {
    if (e.detail.origem !== ORIGEM) mostrarEm(e.detail.ticks);
  });

  chassi.bus.addEventListener("timeline:alterada", function () {
    // Edição (corte/aparar/mover/undo) invalida pré-aquecimentos; a
    // reprodução, se estiver a correr, rebaseia na agulha atual.
    [video, audios.narracao, audios.musica].forEach(function (par) { par.reserva.idClip = null; });
    mostrarEm(estado().timeline.agulhaTicks);
  });

  chassi.bus.addEventListener("config:alterada", function () {
    dimensionarMonitor();
    desenharMonitor();
  });

  chassi.bus.addEventListener("midia:removida", function (e) {
    todosJogadores().forEach(function (j) {
      if (j.idArquivo === e.detail.idArquivo) limparJogador(j);
    });
    mostrarEm(estado().timeline.agulhaTicks);
  });

  window.IlhaReprodutor = {
    ligar: ligar,
    tocar: tocar,
    pausar: pausar,
    parar: parar,
    mostrarEm: mostrarEm,
    quadroAnterior: function () { passoQuadro(-1); },
    quadroSeguinte: function () { passoQuadro(1); },
    duracaoTotalTicks: duracaoTotalTicks,
    tocando: function () { return reproduzindo; }
  };
})();
