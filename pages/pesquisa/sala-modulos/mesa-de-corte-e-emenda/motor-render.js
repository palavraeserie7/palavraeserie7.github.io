(function () {
  "use strict";

  // Motor de render — Mesa de Corte e Emenda (versão blindada).
  //
  // Nível mantido do desenho original: plano completo da timeline antes de
  // gravar (tempos de timeline, sourceIn/sourceOut, ganho, fades), progresso
  // durante a emenda e mistura das três faixas.
  //
  // O que foi corrigido em relação ao código recebido:
  //  - Não chama render-worker.js: esse ficheiro não existe na pasta dele e
  //    um Worker não tem MediaRecorder, canvas de captura nem elementos de
  //    vídeo/áudio — a emenda real no navegador é canvas + MediaRecorder.
  //  - Não procura btnExportarMp4/ilhaStatusGlobal (a página não os tem e o
  //    código saía em silêncio): expõe IlhaMotorRender.exportar(), que é o
  //    que a página chama no botão EMENDAR E EXPORTAR.
  //  - Não copia os buffers inteiros de cada clipe (arrayBuffer repetido do
  //    mesmo ficheiro, sem transferência): usa os URL blob já registados no
  //    chassi, pré-carregados e com seek antes de a gravação começar, para
  //    as emendas não abrirem frestas nem desalinharem o áudio.
  //  - Manda tempos de timeline, ganho (dB) e fades de cada clipe, com
  //    crossfade mínimo anti-clique e narração a silenciar o som do vídeo
  //    (mesma regra do reprodutor), protegido por compressor no master.
  //  - Clipe cujo arquivo foi descartado trava com aviso claro em vez de
  //    ser saltado em silêncio e dessincronizar o resto.
  //
  // Nota honesta: grava em tempo real — exportar leva o tempo do vídeo.
  // MP4 se o navegador suportar gravar MP4, senão WebM.

  var TICKS = 254016000000;
  var exportando = false;
  var cancelarPedido = false;

  function chassi() { return window.IlhaChassi || null; }
  function seg(ticks) {
    var c = chassi();
    return c ? c.ticksParaSegundos(ticks) : ticks / TICKS;
  }
  function ganhoLinear(db) {
    var v = Math.pow(10, (db || 0) / 20);
    return isFinite(v) ? v : 1;
  }
  function esperar(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // ---- Plano da exportação (puro: dá para testar sem navegador) ----
  // Fotografa a timeline: editar durante a exportação não corrompe a emenda.
  function planejar(estadoArg) {
    var est = estadoArg || (chassi() && chassi().obterEstado());
    if (!est) throw new Error("O chassi.js não carregou; recarregue a página.");
    var cfg = est.config || {};
    var t = est.timeline || {};
    var arquivos = est.arquivos || {};
    var crossfadeMs = Math.max(0, cfg.crossfadeAudioMs == null ? 25 : cfg.crossfadeAudioMs);

    function mapear(lista, nomeFaixa) {
      return (lista || []).map(function (c, i) {
        var arq = arquivos[c.idArquivo];
        if (!arq || !arq.url) {
          throw new Error("Um clipe da faixa " + nomeFaixa + " ficou sem arquivo (foi descartado da bandeja). Apague esse clipe ou carregue o arquivo outra vez antes de exportar.");
        }
        var durSeg = seg(c.durationTicks);
        if (!(durSeg > 0)) throw new Error("Há um clipe de duração zero na faixa " + nomeFaixa + "; apague-o antes de exportar.");
        return {
          idClip: c.idClip, idArquivo: c.idArquivo, nome: arq.nome || nomeFaixa,
          url: arq.url, tipo: arq.tipo,
          inicioSeg: seg(c.timelineStartTicks),
          inSeg: seg(c.sourceInTicks), outSeg: seg(c.sourceOutTicks),
          durSeg: durSeg, fimSeg: seg(c.timelineStartTicks) + durSeg,
          ganho: c.mutado ? 0 : ganhoLinear(c.ganhoDb),
          cor: c.cor || null,
          transicaoEntrada: c.transicaoEntrada || null,
          fadeInMs: Math.max(c.fadeInMs || 0, crossfadeMs),
          fadeOutMs: Math.max(c.fadeOutMs || 0, crossfadeMs)
        };
      }).sort(function (a, b) { return a.inicioSeg - b.inicioSeg; });
    }

    var video = mapear(t.faixaVideo, "Vídeo");
    if (!video.length) throw new Error("A faixa de vídeo está vazia. Ponha pelo menos um clipe em ＋ Vídeo antes de exportar.");
    var narracao = mapear(t.faixaNarracao, "Narração");
    var musica = mapear(t.faixaMusica, "Música");

    var totalSeg = 0;
    video.concat(narracao, musica).forEach(function (c) { totalSeg = Math.max(totalSeg, c.fimSeg); });

    // Intervalos em que a narração silencia o som original do vídeo.
    var ducking = narracao.filter(function (c) { return c.ganho > 0; })
      .map(function (c) { return { inicioSeg: c.inicioSeg, fimSeg: c.fimSeg }; });

    return {
      largura: cfg.largura || 1920, altura: cfg.altura || 1080, fps: cfg.fps || 30,
      crossfadeMs: crossfadeMs, totalSeg: totalSeg,
      video: video, narracao: narracao, musica: musica, ducking: ducking
    };
  }

  // Pontos [tempoSeg, valor] do ganho de um clipe: fades + ducking (vídeo).
  function eventosGanho(clipe, ducking, crossfadeMs) {
    var xf = crossfadeMs / 1000;
    var ini = clipe.inicioSeg, fim = clipe.fimSeg;
    var fadeIn = Math.min(clipe.fadeInMs / 1000, clipe.durSeg / 2);
    var fadeOut = Math.min(clipe.fadeOutMs / 1000, clipe.durSeg / 2);
    function valor(t) {
      var v = clipe.ganho;
      if (fadeIn > 0 && t < ini + fadeIn) v *= Math.max(0, (t - ini) / fadeIn);
      if (fadeOut > 0 && t > fim - fadeOut) v *= Math.max(0, (fim - t) / fadeOut);
      (ducking || []).forEach(function (d) {
        if (t >= d.inicioSeg && t <= d.fimSeg) v = 0;
        else if (xf > 0 && t > d.inicioSeg - xf && t < d.inicioSeg) v *= (d.inicioSeg - t) / xf;
        else if (xf > 0 && t > d.fimSeg && t < d.fimSeg + xf) v *= (t - d.fimSeg) / xf;
      });
      return v;
    }
    var tempos = [ini, ini + fadeIn, fim - fadeOut, fim];
    (ducking || []).forEach(function (d) {
      [d.inicioSeg - xf, d.inicioSeg, d.fimSeg, d.fimSeg + xf].forEach(function (t) {
        if (t > ini && t < fim) tempos.push(t);
      });
    });
    tempos.sort(function (a, b) { return a - b; });
    var eventos = [];
    tempos.forEach(function (t) {
      t = Math.max(ini, Math.min(fim, t));
      if (eventos.length && Math.abs(eventos[eventos.length - 1][0] - t) < 0.0005) return;
      eventos.push([t, valor(t)]);
    });
    return eventos;
  }

  function aplicarGanho(param, clipe, ducking, crossfadeMs, t0Ctx) {
    var eventos = eventosGanho(clipe, ducking, crossfadeMs);
    eventos.forEach(function (ev, i) {
      var quando = t0Ctx + ev[0];
      if (i === 0) param.setValueAtTime(ev[1], quando);
      else param.linearRampToValueAtTime(ev[1], quando);
    });
  }

  function tipoSuportado() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return null;
    var tipos = [
      "video/mp4;codecs=avc1.640028,mp4a.40.2", "video/mp4;codecs=avc1,mp4a.40.2",
      "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"
    ];
    for (var i = 0; i < tipos.length; i++) {
      try { if (MediaRecorder.isTypeSupported(tipos[i])) return tipos[i]; } catch (e) {}
    }
    return "";
  }

  function prepararElemento(el, url, inSeg) {
    return new Promise(function (resolve, reject) {
      var pronto = false;
      var limite = setTimeout(function () { fim(new Error("Demorou demais a preparar um clipe para exportar.")); }, 15000);
      function fim(erro) {
        if (pronto) return; pronto = true; clearTimeout(limite);
        el.removeEventListener("loadedmetadata", aoMeta);
        el.removeEventListener("seeked", aoSeek);
        el.removeEventListener("error", aoErro);
        erro ? reject(erro) : resolve();
      }
      function aoErro() { fim(new Error("Não consegui ler um dos arquivos da timeline para exportar.")); }
      function aoSeek() { fim(null); }
      function aoMeta() {
        try {
          if (Math.abs(el.currentTime - inSeg) < 0.02) fim(null);
          else el.currentTime = inSeg;
        } catch (e) { fim(null); }
      }
      el.addEventListener("loadedmetadata", aoMeta);
      el.addEventListener("seeked", aoSeek);
      el.addEventListener("error", aoErro);
      el.preload = "auto";
      if (el.src !== url) { el.src = url; el.load(); }
      else if (el.readyState >= 1) aoMeta();
      else el.load();
    });
  }

  async function exportar(aoProgresso) {
    if (exportando) throw new Error("Já há uma exportação a correr.");
    var plano = planejar(); // valida tudo antes de gravar um segundo sequer
    if (!window.MediaRecorder) throw new Error("Este navegador não grava vídeo (MediaRecorder). Use o Chrome ou o Edge atualizados.");
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Este navegador não mistura áudio (WebAudio). Use o Chrome ou o Edge atualizados.");

    exportando = true;
    cancelarPedido = false;
    var ctxAudio = null, gravador = null, fluxo = null, raf = null, relogio = null;
    var elementos = [];
    try {
      var canvas = document.createElement("canvas");
      canvas.width = plano.largura; canvas.height = plano.altura;
      if (!canvas.captureStream) throw new Error("Este navegador não captura o canvas para gravar. Use o Chrome ou o Edge atualizados.");
      var g = canvas.getContext("2d", { alpha: false });

      ctxAudio = new AudioCtx({ sampleRate: 48000 });
      if (ctxAudio.state === "suspended") await ctxAudio.resume();
      var destino = ctxAudio.createMediaStreamDestination();
      var compressor = ctxAudio.createDynamicsCompressor();
      compressor.threshold.value = -3; compressor.ratio.value = 12;
      compressor.connect(destino);

      // Vídeo em ping-pong: o próximo clipe pré-carrega enquanto o atual toca.
      var players = [0, 1].map(function () {
        var v = document.createElement("video");
        v.playsInline = true; v.preload = "auto";
        var fonte = ctxAudio.createMediaElementSource(v);
        var ganho = ctxAudio.createGain(); ganho.gain.value = 0;
        fonte.connect(ganho); ganho.connect(compressor);
        elementos.push(v);
        return { el: v, ganho: ganho, clipe: null };
      });
      plano.video.forEach(function (c, i) { c.player = i % 2; });

      // Áudio: um elemento por clipe, ganho/fades agendados no relógio do áudio.
      var audios = plano.narracao.concat(plano.musica).map(function (c) {
        var a = document.createElement("audio");
        a.preload = "auto";
        var fonte = ctxAudio.createMediaElementSource(a);
        var ganho = ctxAudio.createGain(); ganho.gain.value = 0;
        fonte.connect(ganho); ganho.connect(compressor);
        elementos.push(a);
        return { el: a, ganho: ganho, clipe: c, comecou: false, acabou: false };
      });

      // Pré-carrega e posiciona tudo ANTES de gravar: sem frestas na emenda.
      await prepararElemento(players[0].el, plano.video[0].url, plano.video[0].inSeg);
      if (plano.video[1]) prepararElemento(players[1].el, plano.video[1].url, plano.video[1].inSeg).catch(function () {});
      for (var i = 0; i < audios.length; i++) {
        await prepararElemento(audios[i].el, audios[i].clipe.url, audios[i].clipe.inSeg);
      }
      if (cancelarPedido) throw new Error("Exportação cancelada.");

      function desenhar(idx, decorrido) {
        var clipe = idx >= 0 ? plano.video[idx] : null;
        var el = clipe ? players[clipe.player].el : null;
        var trans = null;
        if (clipe && window.IlhaEfeitos) {
          var info = window.IlhaEfeitos.transicaoEm(plano.video, idx, decorrido || 0);
          if (info) {
            // Anterior ainda está no outro player (ping-pong): mantém-se
            // a tocar a cauda dele durante a transição.
            var ant = plano.video[info.indiceAnterior];
            var pAnt = players[ant.player];
            if (pAnt.el.paused) pAnt.el.play().catch(function () {});
            trans = { tipo: info.tipo, progresso: info.progresso,
                      midiaAnterior: pAnt.el };
          }
        }
        if (window.IlhaEfeitos && el) {
          window.IlhaEfeitos.desenhar(g, el, clipe.cor, trans,
                                      canvas.width, canvas.height);
          return;
        }
        g.fillStyle = "#000"; g.fillRect(0, 0, canvas.width, canvas.height);
        if (el && el.readyState >= 2 && el.videoWidth) {
          var escala = Math.min(canvas.width / el.videoWidth, canvas.height / el.videoHeight);
          var w = Math.round(el.videoWidth * escala), h = Math.round(el.videoHeight * escala);
          g.drawImage(el, Math.round((canvas.width - w) / 2), Math.round((canvas.height - h) / 2), w, h);
        }
      }
      desenhar(0, 0); // primeiro quadro já no canvas ao arrancar

      fluxo = canvas.captureStream(plano.fps);
      destino.stream.getAudioTracks().forEach(function (tr) { fluxo.addTrack(tr); });
      var mime = tipoSuportado();
      var bitsVideo = Math.round(Math.min(16000000, Math.max(4000000, plano.largura * plano.altura * plano.fps * 0.2)));
      var opcoes = { videoBitsPerSecond: bitsVideo, audioBitsPerSecond: 192000 };
      if (mime) opcoes.mimeType = mime;
      gravador = new MediaRecorder(fluxo, opcoes);
      var partes = [];
      gravador.ondataavailable = function (e) { if (e.data && e.data.size) partes.push(e.data); };
      var parado = new Promise(function (r) { gravador.onstop = r; });
      var erroGravador = null;
      gravador.onerror = function (e) { erroGravador = (e && e.error) || new Error("Falha do gravador."); };

      var t0 = performance.now();
      var t0Ctx = ctxAudio.currentTime + 0.05;
      // Ganho/fades/ducking agendados no relógio do áudio, não em setTimeout.
      plano.video.forEach(function (c) {
        aplicarGanho(players[c.player].ganho.gain, c, plano.ducking, plano.crossfadeMs, t0Ctx);
      });
      audios.forEach(function (item) {
        aplicarGanho(item.ganho.gain, item.clipe, null, plano.crossfadeMs, t0Ctx);
      });

      gravador.start(250);
      var indiceAtual = -1, ultimoProgresso = 0;
      await new Promise(function (resolve, reject) {
        function passo() {
          if (cancelarPedido) { reject(new Error("Exportação cancelada.")); return; }
          if (erroGravador) { reject(erroGravador); return; }
          var decorrido = (performance.now() - t0) / 1000;

          // Clipe de vídeo sob a agulha da exportação.
          var idx = -1;
          for (var i = 0; i < plano.video.length; i++) {
            if (decorrido >= plano.video[i].inicioSeg && decorrido < plano.video[i].fimSeg) { idx = i; break; }
          }
          if (idx !== indiceAtual) {
            var temTrans = idx > 0 && window.IlhaEfeitos &&
              window.IlhaEfeitos.transicaoEm(plano.video, idx, decorrido);
            if (indiceAtual >= 0 && !temTrans) players[plano.video[indiceAtual].player].el.pause();
            indiceAtual = idx;
            if (idx >= 0) {
              var c = plano.video[idx], p = players[c.player];
              var alvo = c.inSeg + Math.max(0, decorrido - c.inicioSeg);
              if (p.el.src !== c.url) { p.el.src = c.url; }
              if (Math.abs(p.el.currentTime - alvo) > 0.25) { try { p.el.currentTime = alvo; } catch (e) {} }
              p.el.play().catch(function () {});
              var prox = plano.video[idx + 1];
              // Com transição, o player do próximo é o do anterior a
              // mostrar a cauda: pré-carregar só depois de ela acabar.
              if (prox && !temTrans) prepararElemento(players[prox.player].el, prox.url, prox.inSeg).catch(function () {});
              if (aoProgresso) aoProgresso(idx + 1, plano.video.length, { fracao: decorrido / plano.totalSeg, decorridoSeg: decorrido, totalSeg: plano.totalSeg });
            }
          }
          desenhar(idx, decorrido);
          // Fim da transição: pausa o anterior que ficou a tocar a cauda.
          if (idx > 0 && window.IlhaEfeitos &&
              !window.IlhaEfeitos.transicaoEm(plano.video, idx, decorrido)) {
            var pAnt2 = players[plano.video[idx - 1].player];
            if (pAnt2.el !== players[plano.video[idx].player].el && !pAnt2.el.paused) {
              pAnt2.el.pause();
              var prox2 = plano.video[idx + 1];
              if (prox2) prepararElemento(players[prox2.player].el, prox2.url, prox2.inSeg).catch(function () {});
            }
          }

          audios.forEach(function (item) {
            if (!item.comecou && decorrido >= item.clipe.inicioSeg) {
              item.comecou = true;
              var alvoA = item.clipe.inSeg + (decorrido - item.clipe.inicioSeg);
              if (Math.abs(item.el.currentTime - alvoA) > 0.25) { try { item.el.currentTime = alvoA; } catch (e) {} }
              item.el.play().catch(function () {});
            }
            if (item.comecou && !item.acabou && decorrido >= item.clipe.fimSeg) {
              item.acabou = true; item.el.pause();
            }
          });

          if (aoProgresso && decorrido - ultimoProgresso >= 0.25) {
            ultimoProgresso = decorrido;
            aoProgresso(Math.max(1, indiceAtual + 1), plano.video.length,
              { fracao: Math.min(1, decorrido / plano.totalSeg), decorridoSeg: decorrido, totalSeg: plano.totalSeg });
          }
          if (decorrido >= plano.totalSeg + 0.15) { resolve(); return; }
          raf = requestAnimationFrame(passo);
        }
        // rAF pára com a aba escondida; o relógio mantém a emenda a andar.
        relogio = setInterval(function () { if (document.hidden) passo(); }, 100);
        raf = requestAnimationFrame(passo);
      });

      gravador.stop();
      await Promise.race([parado, esperar(5000)]);
      if (erroGravador) throw erroGravador;
      var tipoFinal = gravador.mimeType || mime || "video/webm";
      var blob = new Blob(partes, { type: tipoFinal });
      if (!blob.size) throw new Error("A exportação saiu vazia. Mantenha esta página visível e tente outra vez.");
      return {
        blob: blob, url: URL.createObjectURL(blob),
        extensao: tipoFinal.indexOf("mp4") > -1 ? "mp4" : "webm",
        duracaoSeg: plano.totalSeg
      };
    } finally {
      if (raf) cancelAnimationFrame(raf);
      if (relogio) clearInterval(relogio);
      elementos.forEach(function (el) {
        try { el.pause(); el.removeAttribute("src"); el.load(); } catch (e) {}
      });
      if (fluxo) fluxo.getTracks().forEach(function (tr) { try { tr.stop(); } catch (e) {} });
      if (ctxAudio) ctxAudio.close().catch(function () {});
      exportando = false;
      cancelarPedido = false;
    }
  }

  window.IlhaMotorRender = {
    exportar: exportar,
    cancelar: function () { if (exportando) cancelarPedido = true; },
    exportando: function () { return exportando; },
    planejar: planejar,
    _eventosGanho: eventosGanho
  };
})();
