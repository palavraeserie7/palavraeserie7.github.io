(function () {
  "use strict";

  // Padrão Adobe Premiere Pro: divisível exatamente por 23.976, 24, 25, 29.97, 30, 50, 59.94 e 60 fps
  const TICKS_POR_SEGUNDO = 254016000000;
  const bus = new EventTarget();

  function emitir(nome, detail) {
    bus.dispatchEvent(new CustomEvent(nome, { detail: detail || {} }));
  }

  const estado = {
    config: {
      fps: 30,
      ticksPorSegundo: TICKS_POR_SEGUNDO,
      largura: 1920,
      altura: 1080,
      crossfadeAudioMs: 25
    },
    arquivos: {},
    timeline: {
      agulhaTicks: 0,
      zoomPxPorSegundo: 40,
      faixaVideo: [],
      faixaNarracao: [],
      faixaMusica: [],
      legendas: [] // blocos {id, inicioTicks, fimTicks, texto} (ia-studio)
    },
    historico: { undo: [], redo: [] }
  };

  let contadorId = 1;
  function gerarId(prefixo) {
    return prefixo + "_" + Date.now().toString(36) + "_" + (contadorId++);
  }

  // Quantiza qualquer valor de tick para o limite exato de 1 quadro (evita quadros partidos)
  function quantizarParaFrame(ticks) {
    const ticksPorFrame = Math.round(TICKS_POR_SEGUNDO / estado.config.fps);
    return Math.round(ticks / ticksPorFrame) * ticksPorFrame;
  }

  function obterListaFaixa(nomeFaixa) {
    if (nomeFaixa === "video") return estado.timeline.faixaVideo;
    if (nomeFaixa === "narracao") return estado.timeline.faixaNarracao;
    if (nomeFaixa === "musica") return estado.timeline.faixaMusica;
    return null;
  }

  function salvarHistorico() {
    const snapshot = JSON.stringify(estado.timeline);
    estado.historico.undo.push(snapshot);
    if (estado.historico.undo.length > 50) estado.historico.undo.shift();
    estado.historico.redo = [];
  }

  // Motor Magnético (estilo Final Cut Pro): garante continuidade absoluta sem frestas
  function recalcularMagnetismo() {
    let cursorTicks = 0;
    estado.timeline.faixaVideo.forEach(function (clipe) {
      clipe.timelineStartTicks = cursorTicks;
      clipe.durationTicks = Math.max(0, clipe.sourceOutTicks - clipe.sourceInTicks);
      cursorTicks += clipe.durationTicks;
    });
  }

  function lerDuracaoMidia(url, isVideo) {
    return new Promise(function (resolve, reject) {
      const el = document.createElement(isVideo ? "video" : "audio");
      let resolvido = false;
      // Vídeo gravado pelo MediaRecorder (os pedaços do Estúdio, MP4
      // fragmentado ou WebM) reporta duration = Infinity no Chrome até
      // um seek para lá do fim revelar a duração verdadeira. Sem isto a
      // duração registava 0 e o clipe nunca entrava na faixa.
      const limite = setTimeout(function () {
        fim(new Error("Falha ao ler metadados de mídia."));
      }, 10000);
      function fim(erro, ticks) {
        if (resolvido) return;
        resolvido = true;
        clearTimeout(limite);
        el.onloadedmetadata = null;
        el.ondurationchange = null;
        el.onseeked = null;
        el.onerror = null;
        if (erro) reject(erro);
        else resolve(ticks);
      }
      function tentar() {
        const seg = el.duration;
        if (isFinite(seg) && seg > 0) {
          fim(null, quantizarParaFrame(seg * TICKS_POR_SEGUNDO));
        }
      }
      el.preload = "metadata";
      el.onloadedmetadata = function () {
        if (el.duration === Infinity) {
          el.ondurationchange = tentar;
          el.onseeked = tentar;
          try { el.currentTime = Number.MAX_SAFE_INTEGER; }
          catch (e) { fim(new Error("Falha ao ler metadados de mídia.")); }
        } else {
          const seg = isFinite(el.duration) ? el.duration : 0;
          fim(null, quantizarParaFrame(seg * TICKS_POR_SEGUNDO));
        }
      };
      el.onerror = function () {
        fim(new Error("Falha ao ler metadados de mídia."));
      };
      el.src = url;
    });
  }

  const Chassi = {
    TICKS_POR_SEGUNDO: TICKS_POR_SEGUNDO,
    bus: bus,

    obterEstado: function () {
      return estado;
    },

    segundosParaTicks: function (seg) {
      return quantizarParaFrame(seg * TICKS_POR_SEGUNDO);
    },

    ticksParaSegundos: function (ticks) {
      return ticks / TICKS_POR_SEGUNDO;
    },

    formatarTimecode: function (ticks) {
      const totalSeg = Math.max(0, ticks / TICKS_POR_SEGUNDO);
      const fps = estado.config.fps;
      const h = Math.floor(totalSeg / 3600);
      const m = Math.floor((totalSeg % 3600) / 60);
      const s = Math.floor(totalSeg % 60);
      const f = Math.round((totalSeg - Math.floor(totalSeg)) * fps) % fps;
      const pad = function (n) { return String(n).padStart(2, "0"); };
      return pad(h) + ":" + pad(m) + ":" + pad(s) + ":" + pad(f);
    },

    definirFormato: function (largura, altura) {
      estado.config.largura = largura;
      estado.config.altura = altura;
      emitir("config:alterada", { largura: largura, altura: altura });
    },

    adicionarMidia: async function (file) {
      const isVideo = file.type.startsWith("video/");
      const isAudio = file.type.startsWith("audio/");
      const isImagem = file.type.startsWith("image/");
      if (!isVideo && !isAudio && !isImagem) return null;

      const idArquivo = gerarId("arq");
      const url = URL.createObjectURL(file);
      // Imagem (capa/gravura do Estúdio de Artes) entra como clipe
      // parado de 5 s na faixa Vídeo; aparar encurta, cortar divide.
      const duracaoTicks = isImagem
        ? quantizarParaFrame(5 * TICKS_POR_SEGUNDO)
        : await lerDuracaoMidia(url, isVideo);

      const registro = {
        id: idArquivo,
        nome: file.name,
        tipo: isVideo ? "video" : (isImagem ? "imagem" : "audio"),
        blob: file,
        url: url,
        duracaoTicks: duracaoTicks,
        picosOnda: null
      };

      estado.arquivos[idArquivo] = registro;
      emitir("midia:adicionada", {
        idArquivo: idArquivo,
        nome: registro.nome,
        tipo: registro.tipo,
        duracaoTicks: duracaoTicks
      });
      return registro;
    },

    // Libera Blob da RAM quando um arquivo é descartado da bandeja
    removerMidia: function (idArquivo) {
      const arq = estado.arquivos[idArquivo];
      if (!arq) return;
      URL.revokeObjectURL(arq.url);
      delete estado.arquivos[idArquivo];
      emitir("midia:removida", { idArquivo: idArquivo });
    },

    registrarOndas: function (idArquivo, picosFloat32) {
      if (estado.arquivos[idArquivo]) {
        estado.arquivos[idArquivo].picosOnda = picosFloat32;
        emitir("ondas:prontas", { idArquivo: idArquivo, picos: picosFloat32 });
      }
    },

    inserirNaFaixa: function (nomeFaixa, idArquivo) {
      const arq = estado.arquivos[idArquivo];
      const lista = obterListaFaixa(nomeFaixa);
      if (!arq || !lista || arq.duracaoTicks <= 0) return;

      salvarHistorico();

      const novoClipe = {
        idClip: gerarId("clip"),
        idArquivo: idArquivo,
        sourceInTicks: 0,
        sourceOutTicks: arq.duracaoTicks,
        timelineStartTicks: 0,
        durationTicks: arq.duracaoTicks,
        ganhoDb: 0,
        fadeInMs: 20,
        fadeOutMs: 20,
        cor: nomeFaixa === "video" ? { exposicao: 0, contraste: 1, saturacao: 1,
          temperatura: 0, sombras: 0, realces: 0, vinheta: 0 } : undefined,
        transicaoEntrada: null
      };

      if (nomeFaixa === "video") {
        lista.push(novoClipe);
        recalcularMagnetismo();
      } else {
        const ultimo = lista[lista.length - 1];
        novoClipe.timelineStartTicks = ultimo ? (ultimo.timelineStartTicks + ultimo.durationTicks) : 0;
        lista.push(novoClipe);
      }

      emitir("timeline:alterada", { motivo: "inserir", faixa: nomeFaixa });
    },

    // Lâmina (Razor): divide um clipe exatamente na fronteira de um quadro
    cortarClipe: function (nomeFaixa, idClip, tickCorteBruto) {
      const lista = obterListaFaixa(nomeFaixa);
      if (!lista) return false;

      const idx = lista.findIndex(function (c) { return c.idClip === idClip; });
      if (idx === -1) return false;

      const alvo = lista[idx];
      const tickCorte = quantizarParaFrame(tickCorteBruto);
      const fimAlvo = alvo.timelineStartTicks + alvo.durationTicks;
      const ticksMinimos = Math.round(TICKS_POR_SEGUNDO / estado.config.fps); // Mínimo 1 frame

      if (tickCorte <= alvo.timelineStartTicks + ticksMinimos || tickCorte >= fimAlvo - ticksMinimos) {
        return false;
      }

      salvarHistorico();

      const deslocamento = tickCorte - alvo.timelineStartTicks;
      const pontoCorteSource = alvo.sourceInTicks + deslocamento;

      const parte1 = Object.assign({}, alvo, {
        sourceOutTicks: pontoCorteSource,
        durationTicks: deslocamento
      });

      const parte2 = Object.assign({}, alvo, {
        transicaoEntrada: null, // corte a meio não é entrada de clipe
        idClip: gerarId("clip"),
        sourceInTicks: pontoCorteSource,
        timelineStartTicks: tickCorte,
        durationTicks: alvo.sourceOutTicks - pontoCorteSource
      });

      lista.splice(idx, 1, parte1, parte2);
      if (nomeFaixa === "video") recalcularMagnetismo();

      emitir("timeline:alterada", { motivo: "corte", faixa: nomeFaixa });
      return true;
    },

    // Aparar (Trim): encurta ou estende início/fim respeitando os limites do arquivo original
    apararClipe: function (nomeFaixa, idClip, novoSourceInBruto, novoSourceOutBruto) {
      const lista = obterListaFaixa(nomeFaixa);
      if (!lista) return false;

      const clipe = lista.find(function (c) { return c.idClip === idClip; });
      if (!clipe) return false;

      const arq = estado.arquivos[clipe.idArquivo];
      if (!arq) return false;

      const minFrame = Math.round(TICKS_POR_SEGUNDO / estado.config.fps);
      const novoIn = Math.max(0, quantizarParaFrame(novoSourceInBruto));
      const novoOut = Math.min(arq.duracaoTicks, quantizarParaFrame(novoSourceOutBruto));

      if (novoOut - novoIn < minFrame) return false;

      salvarHistorico();
      clipe.sourceInTicks = novoIn;
      clipe.sourceOutTicks = novoOut;
      clipe.durationTicks = novoOut - novoIn;

      if (nomeFaixa === "video") recalcularMagnetismo();
      emitir("timeline:alterada", { motivo: "aparar", faixa: nomeFaixa });
      return true;
    },

    // Reordenar (Swap): troca a posição de um pedaço na sequência magnética
    moverClipe: function (nomeFaixa, idClip, novoIndice) {
      const lista = obterListaFaixa(nomeFaixa);
      if (!lista) return false;

      const idxAtual = lista.findIndex(function (c) { return c.idClip === idClip; });
      if (idxAtual === -1 || novoIndice < 0 || novoIndice >= lista.length || idxAtual === novoIndice) {
        return false;
      }

      salvarHistorico();
      const [item] = lista.splice(idxAtual, 1);
      lista.splice(novoIndice, 0, item);

      if (nomeFaixa === "video") recalcularMagnetismo();
      emitir("timeline:alterada", { motivo: "mover", faixa: nomeFaixa });
      return true;
    },

    // Ajuste de áudio do clipe (ganho/fades): campos que o reprodutor
    // e o motor de exportação já leem; aqui ganham escrita com
    // histórico, para o painel de propriedades não mexer no estado
    // por fora do chassi.
    ajustarAudioClipe: function (nomeFaixa, idClip, ajustes) {
      const lista = obterListaFaixa(nomeFaixa);
      if (!lista || !ajustes) return false;
      const clipe = lista.find(function (c) { return c.idClip === idClip; });
      if (!clipe) return false;
      function limitar(v, min, max) {
        v = Number(v);
        return isFinite(v) ? Math.max(min, Math.min(max, v)) : null;
      }
      const ganho = "ganhoDb" in ajustes ? limitar(ajustes.ganhoDb, -24, 12) : null;
      const fadeIn = "fadeInMs" in ajustes ? limitar(ajustes.fadeInMs, 0, 5000) : null;
      const fadeOut = "fadeOutMs" in ajustes ? limitar(ajustes.fadeOutMs, 0, 5000) : null;
      if (ganho === null && fadeIn === null && fadeOut === null) return false;
      salvarHistorico();
      if (ganho !== null) clipe.ganhoDb = ganho;
      if (fadeIn !== null) clipe.fadeInMs = Math.round(fadeIn);
      if (fadeOut !== null) clipe.fadeOutMs = Math.round(fadeOut);
      emitir("timeline:alterada", { motivo: "audio", faixa: nomeFaixa });
      return true;
    },

    // Correção de cor do clipe de vídeo (efeitos-webgl.js lê no
    // monitor e na exportação). limites iguais aos do shader.
    ajustarCorClipe: function (idClip, ajustes) {
      const clipe = estado.timeline.faixaVideo.find(function (c) {
        return c.idClip === idClip; });
      if (!clipe || !ajustes) return false;
      const lim = { exposicao: [-2, 2], contraste: [0, 2], saturacao: [0, 2],
        temperatura: [-1, 1], sombras: [-1, 1], realces: [-1, 1], vinheta: [0, 1] };
      const cor = Object.assign({ exposicao: 0, contraste: 1, saturacao: 1,
        temperatura: 0, sombras: 0, realces: 0, vinheta: 0 }, clipe.cor || {});
      let mudou = false;
      Object.keys(lim).forEach(function (k) {
        if (k in ajustes && isFinite(Number(ajustes[k]))) {
          cor[k] = Math.max(lim[k][0], Math.min(lim[k][1], Number(ajustes[k])));
          mudou = true;
        }
      });
      if (!mudou) return false;
      salvarHistorico();
      clipe.cor = cor;
      emitir("timeline:alterada", { motivo: "cor", faixa: "video" });
      return true;
    },

    // Transição de entrada entre este clipe e o anterior (crossfade,
    // wipe_direita, zoom_in, dip_black; null remove). Duração 0,1–5 s.
    definirTransicao: function (idClip, tipo, duracaoSeg) {
      const lista = estado.timeline.faixaVideo;
      const idx = lista.findIndex(function (c) { return c.idClip === idClip; });
      if (idx <= 0) return false; // primeiro clipe não tem anterior
      const tipos = ["crossfade", "wipe_direita", "zoom_in", "dip_black"];
      salvarHistorico();
      lista[idx].transicaoEntrada = tipos.indexOf(tipo) === -1 ? null
        : { tipo: tipo,
            duracaoSeg: Math.max(0.1, Math.min(5, Number(duracaoSeg) || 0.5)) };
      emitir("timeline:alterada", { motivo: "transicao", faixa: "video" });
      return true;
    },

    removerClipe: function (nomeFaixa, idClip) {
      const lista = obterListaFaixa(nomeFaixa);
      if (!lista) return;

      const idx = lista.findIndex(function (c) { return c.idClip === idClip; });
      if (idx === -1) return;

      salvarHistorico();
      lista.splice(idx, 1);
      if (nomeFaixa === "video") recalcularMagnetismo();

      emitir("timeline:alterada", { motivo: "apagar", faixa: nomeFaixa });
    },

    // Restaurar projeto salvo: clipes ligam pelo nome aos ficheiros
    // já na bandeja. Valida tudo antes de tocar na timeline; com
    // histórico, para Desfazer voltar ao que estava.
    restaurarProjeto: function (projeto) {
      if (!projeto || !projeto.faixas) return { ok: false, faltantes: [] };
      var porNome = {};
      Object.values(estado.arquivos).forEach(function (a) {
        if (!porNome[a.nome]) porNome[a.nome] = a;
      });
      var faltantes = {}, novas = {};
      var nomes = { video: "faixaVideo", narracao: "faixaNarracao", musica: "faixaMusica" };
      for (var nomeFaixa in nomes) {
        novas[nomes[nomeFaixa]] = [];
        var lista = projeto.faixas[nomeFaixa] || [];
        for (var i = 0; i < lista.length; i++) {
          var c = lista[i], arq = porNome[c.nomeArquivo];
          if (!arq) { faltantes[c.nomeArquivo] = true; continue; }
          var minFrame = Math.round(TICKS_POR_SEGUNDO / estado.config.fps);
          var dentro = Math.max(0, Math.min(arq.duracaoTicks - minFrame,
            quantizarParaFrame(Number(c.sourceInTicks) || 0)));
          var fora = Math.max(dentro + minFrame, Math.min(arq.duracaoTicks,
            quantizarParaFrame(Number(c.sourceOutTicks) || arq.duracaoTicks)));
          novas[nomes[nomeFaixa]].push({
            idClip: gerarId("clip"), idArquivo: arq.id,
            sourceInTicks: dentro, sourceOutTicks: fora,
            timelineStartTicks: Math.max(0, Number(c.timelineStartTicks) || 0),
            durationTicks: fora - dentro,
            ganhoDb: Math.max(-24, Math.min(12, Number(c.ganhoDb) || 0)),
            fadeInMs: Math.max(0, Math.min(5000, Number(c.fadeInMs) || 0)),
            fadeOutMs: Math.max(0, Math.min(5000, Number(c.fadeOutMs) || 0)),
            mutado: Boolean(c.mutado),
            audioDesvinculado: Boolean(c.audioDesvinculado),
            idGrupoVinculo: c.idGrupoVinculo || undefined,
            clipeVideoVinculadoId: c.clipeVideoVinculadoId || undefined,
            indiceCamera: c.indiceCamera == null ? undefined : Number(c.indiceCamera),
            cor: c.cor || undefined,
            transicaoEntrada: c.transicaoEntrada || null
          });
        }
      }
      if (Object.keys(faltantes).length) {
        return { ok: false, faltantes: Object.keys(faltantes) };
      }
      salvarHistorico();
      estado.timeline.faixaVideo = novas.faixaVideo;
      estado.timeline.faixaNarracao = novas.faixaNarracao;
      estado.timeline.faixaMusica = novas.faixaMusica;
      // Grupo multicâmera guardado: religa pelo nome; se alguma câmara
      // não estiver na bandeja, o grupo não volta (os clipes voltam).
      estado.timeline.multicam = null;
      if (projeto.multicam && Array.isArray(projeto.multicam.cameras)) {
        var cams = [];
        for (var j = 0; j < projeto.multicam.cameras.length; j++) {
          var pc = projeto.multicam.cameras[j], pa = porNome[pc.nomeArquivo];
          if (!pa) { cams = null; break; }
          cams.push({ idArquivo: pa.id, offsetTicks: Number(pc.offsetTicks) || 0 });
        }
        if (cams && cams.length >= 2) {
          estado.timeline.multicam = {
            cameras: cams,
            inicioTicks: Number(projeto.multicam.inicioTicks) || 0
          };
        }
      }
      estado.timeline.legendas = Array.isArray(projeto.legendas)
        ? projeto.legendas.filter(function (b) {
            return b && b.texto && isFinite(b.inicioTicks) && isFinite(b.fimTicks);
          }).map(function (b) {
            return { id: gerarId("leg"),
                     inicioTicks: Math.max(0, Number(b.inicioTicks)),
                     fimTicks: Math.max(Number(b.inicioTicks) + 1, Number(b.fimTicks)),
                     texto: String(b.texto) };
          })
        : [];
      recalcularMagnetismo();
      if (projeto.metadados && projeto.metadados.largura && projeto.metadados.altura) {
        estado.config.largura = projeto.metadados.largura;
        estado.config.altura = projeto.metadados.altura;
        emitir("config:alterada", { largura: estado.config.largura, altura: estado.config.altura });
      }
      emitir("timeline:alterada", { motivo: "projeto" });
      return { ok: true, faltantes: [] };
    },

    // Separar áudio do vídeo (desvinculação não-destrutiva): o clipe de
    // vídeo fica só imagem (mutado) e nasce um clipe de áudio gémeo na
    // Narração, mesmo trecho e mesma posição, para J/L-Cuts. O reprodutor
    // e a exportação respeitam "mutado", por isso não há som duplicado
    // mesmo se o áudio for deslocado para longe da imagem.
    desvincularAudio: function (idClip) {
      const lista = estado.timeline.faixaVideo;
      const clipe = lista.find(function (c) { return c.idClip === idClip; });
      if (!clipe || clipe.audioDesvinculado) return null;
      salvarHistorico();
      const grupo = gerarId("sync_av");
      clipe.audioDesvinculado = true;
      clipe.mutado = true;
      clipe.idGrupoVinculo = grupo;
      const audio = {
        idClip: gerarId("clip"),
        idArquivo: clipe.idArquivo,
        sourceInTicks: clipe.sourceInTicks,
        sourceOutTicks: clipe.sourceOutTicks,
        timelineStartTicks: clipe.timelineStartTicks,
        durationTicks: clipe.durationTicks,
        ganhoDb: clipe.ganhoDb || 0,
        fadeInMs: clipe.fadeInMs == null ? 20 : clipe.fadeInMs,
        fadeOutMs: clipe.fadeOutMs == null ? 20 : clipe.fadeOutMs,
        audioDesvinculado: true,
        idGrupoVinculo: grupo,
        clipeVideoVinculadoId: clipe.idClip
      };
      const narracao = estado.timeline.faixaNarracao;
      let pos = narracao.findIndex(function (c) {
        return c.timelineStartTicks > audio.timelineStartTicks;
      });
      if (pos === -1) pos = narracao.length;
      narracao.splice(pos, 0, audio);
      emitir("timeline:alterada", { motivo: "desvincular", faixa: "narracao" });
      return { clipeVideo: clipe, clipeAudio: audio, idGrupoVinculo: grupo };
    },

    // Deslocar um clipe de áudio/música na linha do tempo (J/L-Cut):
    // a faixa de vídeo é magnética e não aceita deslocamento solto.
    deslocarClipe: function (nomeFaixa, idClip, deltaTicks) {
      if (nomeFaixa === "video") return false;
      const lista = obterListaFaixa(nomeFaixa);
      if (!lista) return false;
      const clipe = lista.find(function (c) { return c.idClip === idClip; });
      if (!clipe || !deltaTicks) return false;
      salvarHistorico();
      clipe.timelineStartTicks = Math.max(0,
        quantizarParaFrame(clipe.timelineStartTicks + deltaTicks));
      lista.sort(function (a, b) { return a.timelineStartTicks - b.timelineStartTicks; });
      emitir("timeline:alterada", { motivo: "deslocar", faixa: nomeFaixa });
      return true;
    },

    // Multicâmera na arquitetura real da Mesa (uma faixa de vídeo
    // magnética): as câmaras já vêm alinhadas pelo som (offsetTicks:
    // tempoNaMestre = tempoNaCamara + offset). Monta o trecho comum a
    // todas com a câmara 1 na imagem e o áudio dela na Narração;
    // as teclas 1–4 trocam o ângulo a partir da agulha. Substitui as
    // faixas Vídeo e Narração (Desfazer volta).
    sincronizarMulticam: function (cameras) {
      if (!cameras || cameras.length < 2) return false;
      let t0 = -Infinity, t1 = Infinity;
      for (const cam of cameras) {
        const arq = estado.arquivos[cam.idArquivo];
        if (!arq) return false;
        t0 = Math.max(t0, cam.offsetTicks);
        t1 = Math.min(t1, cam.offsetTicks + arq.duracaoTicks);
      }
      const minFrame = Math.round(TICKS_POR_SEGUNDO / estado.config.fps);
      if (t1 - t0 < minFrame) return false;
      salvarHistorico();
      const mestre = cameras[0];
      estado.timeline.multicam = {
        cameras: cameras.map(function (c) {
          return { idArquivo: c.idArquivo, offsetTicks: c.offsetTicks };
        }),
        inicioTicks: t0
      };
      estado.timeline.faixaVideo = [{
        idClip: gerarId("clip"), idArquivo: mestre.idArquivo,
        sourceInTicks: t0 - mestre.offsetTicks,
        sourceOutTicks: t1 - mestre.offsetTicks,
        timelineStartTicks: 0, durationTicks: t1 - t0,
        ganhoDb: 0, fadeInMs: 20, fadeOutMs: 20,
        mutado: true, indiceCamera: 0
      }];
      estado.timeline.faixaNarracao = [{
        idClip: gerarId("clip"), idArquivo: mestre.idArquivo,
        sourceInTicks: t0 - mestre.offsetTicks,
        sourceOutTicks: t1 - mestre.offsetTicks,
        timelineStartTicks: 0, durationTicks: t1 - t0,
        ganhoDb: 0, fadeInMs: 20, fadeOutMs: 20,
        audioDesvinculado: true
      }];
      recalcularMagnetismo();
      estado.timeline.agulhaTicks = 0;
      emitir("timeline:alterada", { motivo: "multicam" });
      return true;
    },

    // Corte multicâmera ao vivo: da agulha para a frente, o trecho passa
    // a mostrar a câmara escolhida (1–4), sem tocar no áudio. Na
    // fronteira de um trecho, troca o trecho inteiro sem cortar.
    cortarMulticam: function (numeroCamera) {
      const mc = estado.timeline.multicam;
      const indice = numeroCamera - 1;
      if (!mc || indice < 0 || indice >= mc.cameras.length) return false;
      const lista = estado.timeline.faixaVideo;
      const agulha = estado.timeline.agulhaTicks;
      const idx = lista.findIndex(function (c) {
        return agulha >= c.timelineStartTicks &&
               agulha < c.timelineStartTicks + c.durationTicks;
      });
      if (idx === -1) return false;
      const minFrame = Math.round(TICKS_POR_SEGUNDO / estado.config.fps);
      const alvo = lista[idx];
      const cam = mc.cameras[indice];
      function aplicar(clipe) {
        clipe.idArquivo = cam.idArquivo;
        clipe.sourceInTicks = mc.inicioTicks + clipe.timelineStartTicks - cam.offsetTicks;
        clipe.sourceOutTicks = clipe.sourceInTicks + clipe.durationTicks;
        clipe.indiceCamera = indice;
        clipe.mutado = true;
      }
      if (agulha <= alvo.timelineStartTicks + minFrame) {
        if (alvo.indiceCamera === indice) return false;
        salvarHistorico();
        aplicar(alvo);
      } else if (agulha >= alvo.timelineStartTicks + alvo.durationTicks - minFrame) {
        const proximo = lista[idx + 1];
        if (!proximo || proximo.indiceCamera === indice) return false;
        salvarHistorico();
        aplicar(proximo);
      } else {
        if (!this.cortarClipe("video", alvo.idClip, agulha)) return false;
        // cortarClipe já guardou histórico; a troca de ângulo entra no
        // mesmo passo de Desfazer.
        aplicar(lista[idx + 1]);
      }
      emitir("timeline:alterada", { motivo: "multicam-corte" });
      return true;
    },

    // Legendas (ia-studio.js gera; aqui ficam com histórico, para
    // Desfazer voltar e o projeto guardar junto).
    definirLegendas: function (blocosSeg) {
      if (!Array.isArray(blocosSeg)) return false;
      salvarHistorico();
      estado.timeline.legendas = blocosSeg
        .filter(function (b) { return b && b.texto && isFinite(b.inicio) && isFinite(b.fim); })
        .map(function (b) {
          var ini = Math.max(0, quantizarParaFrame(b.inicio * TICKS_POR_SEGUNDO));
          var fim = Math.max(ini + Math.round(TICKS_POR_SEGUNDO / estado.config.fps),
            quantizarParaFrame(b.fim * TICKS_POR_SEGUNDO));
          return { id: gerarId("leg"), inicioTicks: ini, fimTicks: fim,
                   texto: String(b.texto).trim() };
        })
        .sort(function (a, b) { return a.inicioTicks - b.inicioTicks; });
      emitir("timeline:alterada", { motivo: "legendas" });
      return true;
    },

    editarLegenda: function (id, texto) {
      var bloco = (estado.timeline.legendas || []).find(function (b) {
        return b.id === id; });
      if (!bloco) return false;
      salvarHistorico();
      bloco.texto = String(texto || "").trim();
      if (!bloco.texto) {
        estado.timeline.legendas = estado.timeline.legendas.filter(function (b) {
          return b.id !== id; });
      }
      emitir("timeline:alterada", { motivo: "legendas" });
      return true;
    },

    removerLegenda: function (id) {
      var antes = (estado.timeline.legendas || []).length;
      if (!antes) return false;
      salvarHistorico();
      estado.timeline.legendas = estado.timeline.legendas.filter(function (b) {
        return b.id !== id; });
      if (estado.timeline.legendas.length === antes) {
        estado.historico.undo.pop();
        return false;
      }
      emitir("timeline:alterada", { motivo: "legendas" });
      return true;
    },

    moverAgulha: function (ticks, origem) {
      estado.timeline.agulhaTicks = Math.max(0, Math.round(ticks));
      emitir("agulha:movida", {
        ticks: estado.timeline.agulhaTicks,
        origem: origem || "usuario"
      });
    },

    desfazer: function () {
      if (estado.historico.undo.length === 0) return;
      estado.historico.redo.push(JSON.stringify(estado.timeline));
      estado.timeline = JSON.parse(estado.historico.undo.pop());
      emitir("timeline:alterada", { motivo: "undo" });
    },

    refazer: function () {
      if (estado.historico.redo.length === 0) return;
      estado.historico.undo.push(JSON.stringify(estado.timeline));
      estado.timeline = JSON.parse(estado.historico.redo.pop());
      emitir("timeline:alterada", { motivo: "redo" });
    }
  };

  window.IlhaChassi = Chassi;
})();
