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
  // Render rápido (WebCodecs, quadro a quadro fora do tempo real) com
  // muxer MP4 próprio — sem dependência externa: o import dela vinha
  // incompleto ("https://jsdelivr.net") e um CDN quebrado travaria a
  // exportação. Se WebCodecs/AAC/H.264 não estiverem disponíveis ou
  // falharem, cai para o caminho provado canvas + MediaRecorder em
  // tempo real, avisando no progresso (modo:"tempo-real").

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
  function planejar(estadoArg, perfil) {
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
      largura: (perfil && perfil.largura) || cfg.largura || 1920,
      altura: (perfil && perfil.altura) || cfg.altura || 1080,
      fps: (perfil && perfil.fps) || cfg.fps || 30,
      bitrate: perfil && perfil.bitrate,
      crossfadeMs: crossfadeMs, totalSeg: totalSeg,
      legendas: (t.legendas || []).map(function (b) {
        return { inicio: seg(b.inicioTicks), fim: seg(b.fimTicks), texto: b.texto };
      }),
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

  var imagensCache = {};
  function imagemDeUrl(url) {
    if (!imagensCache[url]) {
      var im = new Image(); im.src = url; imagensCache[url] = im;
    }
    return imagensCache[url];
  }
  function carregarImagem(url) {
    var im = imagemDeUrl(url);
    if (im.complete && im.naturalWidth) return Promise.resolve(im);
    return new Promise(function (resolve, reject) {
      im.onload = function () { resolve(im); };
      im.onerror = function () { reject(new Error("Não consegui ler a imagem da capa para exportar.")); };
    });
  }
  function desenharLegendaPlano(g, plano, tempoSeg, largura, altura) {
    if (!window.IlhaIA || !plano.legendas || !plano.legendas.length) return;
    var atual = window.IlhaIA.legendaEm(plano.legendas, tempoSeg);
    if (atual) window.IlhaIA.desenharLegenda(g, atual.texto, largura, altura);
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

  async function exportarTempoReal(aoProgresso, perfil) {
    var plano = planejar(null, perfil); // valida tudo antes de gravar um segundo sequer
    if (!window.MediaRecorder) throw new Error("Este navegador não grava vídeo (MediaRecorder). Use o Chrome ou o Edge atualizados.");
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Este navegador não mistura áudio (WebAudio). Use o Chrome ou o Edge atualizados.");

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
      for (var iv = 0; iv < plano.video.length; iv++) {
        if (plano.video[iv].tipo === "imagem") await carregarImagem(plano.video[iv].url);
      }
      if (plano.video[0].tipo !== "imagem")
        await prepararElemento(players[0].el, plano.video[0].url, plano.video[0].inSeg);
      if (plano.video[1] && plano.video[1].tipo !== "imagem") prepararElemento(players[1].el, plano.video[1].url, plano.video[1].inSeg).catch(function () {});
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
                      midiaAnterior: ant.tipo === "imagem" ? imagemDeUrl(ant.url) : pAnt.el };
          }
        }
        var imgClipe = clipe && clipe.tipo === "imagem" ? imagemDeUrl(clipe.url) : null;
        if (window.IlhaEfeitos && (el || imgClipe)) {
          window.IlhaEfeitos.desenhar(g, imgClipe || el, clipe.cor, trans,
                                      canvas.width, canvas.height);
        } else {
          g.fillStyle = "#000"; g.fillRect(0, 0, canvas.width, canvas.height);
          if (imgClipe && imgClipe.naturalWidth) {
            var escI = Math.min(canvas.width / imgClipe.naturalWidth, canvas.height / imgClipe.naturalHeight);
            var wI = Math.round(imgClipe.naturalWidth * escI), hI = Math.round(imgClipe.naturalHeight * escI);
            g.drawImage(imgClipe, Math.round((canvas.width - wI) / 2), Math.round((canvas.height - hI) / 2), wI, hI);
          } else if (el && el.readyState >= 2 && el.videoWidth) {
            var escala = Math.min(canvas.width / el.videoWidth, canvas.height / el.videoHeight);
            var w = Math.round(el.videoWidth * escala), h = Math.round(el.videoHeight * escala);
            g.drawImage(el, Math.round((canvas.width - w) / 2), Math.round((canvas.height - h) / 2), w, h);
          }
        }
        desenharLegendaPlano(g, plano, decorrido || 0, canvas.width, canvas.height);
      }
      desenhar(0, 0); // primeiro quadro já no canvas ao arrancar

      fluxo = canvas.captureStream(plano.fps);
      destino.stream.getAudioTracks().forEach(function (tr) { fluxo.addTrack(tr); });
      var mime = tipoSuportado();
      var bitsVideo = plano.bitrate || Math.round(Math.min(16000000, Math.max(4000000, plano.largura * plano.altura * plano.fps * 0.2)));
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
              if (c.tipo !== "imagem") {
                var alvo = c.inSeg + Math.max(0, decorrido - c.inicioSeg);
                if (p.el.src !== c.url) { p.el.src = c.url; }
                if (Math.abs(p.el.currentTime - alvo) > 0.25) { try { p.el.currentTime = alvo; } catch (e) {} }
                p.el.play().catch(function () {});
              }
              var prox = plano.video[idx + 1];
              // Com transição, o player do próximo é o do anterior a
              // mostrar a cauda: pré-carregar só depois de ela acabar.
              if (prox && !temTrans && prox.tipo !== "imagem") prepararElemento(players[prox.player].el, prox.url, prox.inSeg).catch(function () {});
              if (aoProgresso) aoProgresso(idx + 1, plano.video.length, { fracao: decorrido / plano.totalSeg, decorridoSeg: decorrido, totalSeg: plano.totalSeg, modo: "tempo-real" });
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
              if (prox2 && prox2.tipo !== "imagem") prepararElemento(players[prox2.player].el, prox2.url, prox2.inSeg).catch(function () {});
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
              { fracao: Math.min(1, decorrido / plano.totalSeg), decorridoSeg: decorrido, totalSeg: plano.totalSeg, modo: "tempo-real" });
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
        duracaoSeg: plano.totalSeg, modo: "tempo-real"
      };
    } finally {
      if (raf) cancelAnimationFrame(raf);
      if (relogio) clearInterval(relogio);
      elementos.forEach(function (el) {
        try { el.pause(); el.removeAttribute("src"); el.load(); } catch (e) {}
      });
      if (fluxo) fluxo.getTracks().forEach(function (tr) { try { tr.stop(); } catch (e) {} });
      if (ctxAudio) ctxAudio.close().catch(function () {});
    }
  }

  // ---- Perfis de qualidade (broadcast/YouTube) ----
  var PERFIS = {
    "720p": { rotulo: "HD 720p (30 fps)", largura: 1280, altura: 720, fps: 30, bitrate: 6000000, codecs: ["avc1.4d001f", "avc1.42001f"] },
    "1080p": { rotulo: "Full HD 1080p (60 fps)", largura: 1920, altura: 1080, fps: 60, bitrate: 15000000, codecs: ["avc1.64002a", "avc1.4d002a", "avc1.42002a"] },
    "4k": { rotulo: "Ultra HD 4K (60 fps)", largura: 3840, altura: 2160, fps: 60, bitrate: 40000000, codecs: ["avc1.640033", "avc1.640032"] },
    "vertical": { rotulo: "Vertical 9:16 (1080×1920)", largura: 1080, altura: 1920, fps: 60, bitrate: 14000000, codecs: ["avc1.64002a", "avc1.4d002a"] }
  };

  // ---- Muxer MP4 próprio (faststart: moov antes do mdat) ----
  // Um chunk por faixa; amostras H.264 (avcC do decoderConfig) + AAC
  // (esds). Sem biblioteca externa para não depender de CDN.
  function u32(v) { var b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, v >>> 0); return b; }
  function u16(v) { var b = new Uint8Array(2); new DataView(b.buffer).setUint16(0, v & 0xffff); return b; }
  function u8(v) { return new Uint8Array([v & 0xff]); }
  function texto(s) { var b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
  function juntar(partes) {
    var total = 0; partes.forEach(function (p) { total += p.length; });
    var saida = new Uint8Array(total), pos = 0;
    partes.forEach(function (p) { saida.set(p, pos); pos += p.length; });
    return saida;
  }
  function caixa(tipo) {
    var corpo = juntar(Array.prototype.slice.call(arguments, 1));
    return juntar([u32(corpo.length + 8), texto(tipo), corpo]);
  }
  function caixaFull(tipo, versao, flags) {
    var resto = Array.prototype.slice.call(arguments, 3);
    return caixa.apply(null, [tipo, u8(versao),
      new Uint8Array([(flags >> 16) & 255, (flags >> 8) & 255, flags & 255])].concat(resto));
  }
  var MATRIZ = juntar([u32(0x00010000), u32(0), u32(0), u32(0), u32(0x00010000), u32(0), u32(0), u32(0), u32(0x40000000)]);

  function stts(amostras, escala) {
    var entradas = [];
    amostras.forEach(function (a) {
      var d = Math.max(1, Math.round((a.duracaoUs || 0) * escala / 1000000));
      var ult = entradas[entradas.length - 1];
      if (ult && ult[1] === d) ult[0]++; else entradas.push([1, d]);
    });
    var partes = [u32(entradas.length)];
    entradas.forEach(function (e) { partes.push(u32(e[0]), u32(e[1])); });
    return caixaFull("stts", 0, 0, juntar(partes));
  }
  function duracaoEscala(amostras, escala) {
    var total = 0;
    amostras.forEach(function (a) { total += Math.max(1, Math.round((a.duracaoUs || 0) * escala / 1000000)); });
    return total;
  }
  function tabelaAmostras(amostras, escala, offsetChunk, stsd, comSync) {
    var partes = [stsd, stts(amostras, escala)];
    if (comSync) {
      var chaves = [];
      amostras.forEach(function (a, i) { if (a.chave) chaves.push(i + 1); });
      if (chaves.length && chaves.length < amostras.length) {
        var sp = [u32(chaves.length)];
        chaves.forEach(function (k) { sp.push(u32(k)); });
        partes.push(caixaFull("stss", 0, 0, juntar(sp)));
      }
    }
    // ctts: quadros B fora de ordem (CTS != DTS) ficam corretos.
    var dts = 0, deslocamentos = [], temDeslocamento = false;
    amostras.forEach(function (a) {
      var cts = Math.round((a.timestampUs || 0) * escala / 1000000);
      var off = cts - dts;
      if (off !== 0 && a.timestampUs != null) temDeslocamento = true;
      deslocamentos.push(off);
      dts += Math.max(1, Math.round((a.duracaoUs || 0) * escala / 1000000));
    });
    if (temDeslocamento) {
      var entradasC = [];
      deslocamentos.forEach(function (off) {
        var ult = entradasC[entradasC.length - 1];
        if (ult && ult[1] === off) ult[0]++; else entradasC.push([1, off]);
      });
      var cp = [u32(entradasC.length)];
      entradasC.forEach(function (e) { cp.push(u32(e[0]), u32(e[1])); });
      partes.push(caixaFull("ctts", 1, 0, juntar(cp)));
    }
    partes.push(caixaFull("stsc", 0, 0, juntar([u32(1), u32(1), u32(amostras.length), u32(1)])));
    var sz = [u32(0), u32(amostras.length)];
    amostras.forEach(function (a) { sz.push(u32(a.dados.length)); });
    partes.push(caixaFull("stsz", 0, 0, juntar(sz)));
    partes.push(caixaFull("co64", 0, 0, juntar([u32(1),
      u32(Math.floor(offsetChunk / 4294967296)), u32(offsetChunk % 4294967296)])));
    return caixa("stbl", juntar(partes));
  }
  function faixa(id, escala, amostras, offsetChunk, largura, altura, stsd, ehVideo, duracaoFilme) {
    var dur = duracaoEscala(amostras, escala);
    var tkhd = caixaFull("tkhd", 0, 3, juntar([
      u32(0), u32(0), u32(id), u32(0), u32(duracaoFilme),
      u32(0), u32(0), u16(0), u16(0), u16(ehVideo ? 0 : 0x0100), u16(0),
      MATRIZ, u32(largura << 16), u32(altura << 16)]));
    var mdhd = caixaFull("mdhd", 0, 0, juntar([u32(0), u32(0), u32(escala), u32(dur), u16(0x55c4), u16(0)]));
    var hdlr = caixaFull("hdlr", 0, 0, juntar([u32(0),
      texto(ehVideo ? "vide" : "soun"), u32(0), u32(0), u32(0),
      texto(ehVideo ? "VideoHandler\0" : "SoundHandler\0")]));
    var cabeca = ehVideo
      ? caixaFull("vmhd", 0, 1, juntar([u16(0), u16(0), u16(0), u16(0)]))
      : caixaFull("smhd", 0, 0, juntar([u16(0), u16(0)]));
    var dinf = caixa("dinf", caixaFull("dref", 0, 0, juntar([u32(1),
      caixaFull("url ", 0, 1)])));
    var minf = caixa("minf", cabeca, dinf,
      tabelaAmostras(amostras, escala, offsetChunk, stsd, ehVideo));
    return caixa("trak", tkhd, caixa("mdia", mdhd, hdlr, minf));
  }
  function stsdVideo(largura, altura, avcC) {
    var entrada = caixa("avc1", juntar([
      new Uint8Array(6), u16(1), u16(0), u16(0), u32(0), u32(0), u32(0),
      u16(largura), u16(altura), u32(0x00480000), u32(0x00480000),
      u32(0), u16(1), new Uint8Array(32), u16(0x0018), u16(0xffff)]),
      caixa("avcC", avcC));
    return caixaFull("stsd", 0, 0, juntar([u32(1), entrada]));
  }
  function descritor(tag, corpo) {
    // Comprimento em formato expandível MPEG-4 (7 bits por byte).
    var len = corpo.length, bytes = [];
    var pilha = [len & 0x7f]; len >>= 7;
    while (len) { pilha.unshift(0x80 | (len & 0x7f)); len >>= 7; }
    bytes = pilha;
    return juntar([u8(tag), new Uint8Array(bytes), corpo]);
  }
  function stsdAudio(canais, sampleRate, asc) {
    var decSpecific = descritor(0x05, asc);
    var decConfig = descritor(0x04, juntar([
      u8(0x40), u8(0x15), new Uint8Array([0, 0, 0]),
      u32(256000), u32(256000), decSpecific]));
    var sl = descritor(0x06, u8(0x02));
    var es = descritor(0x03, juntar([u16(2), u8(0), decConfig, sl]));
    var entrada = caixa("mp4a", juntar([
      new Uint8Array(6), u16(1), u32(0), u32(0),
      u16(canais), u16(16), u16(0), u16(0), u32(sampleRate << 16)]),
      caixaFull("esds", 0, 0, es));
    return caixaFull("stsd", 0, 0, juntar([u32(1), entrada]));
  }
  function montarMp4(video, audio, largura, altura, fps, sampleRate) {
    // video/audio: {amostras:[{dados,chave,duracaoUs}], config:Uint8Array}
    var escalaV = 90000, escalaA = sampleRate;
    var durFilme = Math.round(duracaoEscala(video.amostras, escalaV) * 1000 / escalaV);
    var ftyp = caixa("ftyp", texto("isom"), u32(512),
      texto("isom"), texto("iso2"), texto("avc1"), texto("mp41"));
    function moov(offV, offA) {
      var mvhd = caixaFull("mvhd", 0, 0, juntar([
        u32(0), u32(0), u32(1000), u32(durFilme), u32(0x00010000),
        u16(0x0100), u16(0), u32(0), u32(0), MATRIZ,
        u32(0), u32(0), u32(0), u32(0), u32(0), u32(0), u32(3)]));
      return caixa("moov", mvhd,
        faixa(1, escalaV, video.amostras, offV, largura, altura,
          stsdVideo(largura, altura, video.config), true, durFilme),
        faixa(2, escalaA, audio.amostras, offA, 0, 0,
          stsdAudio(2, sampleRate, audio.config), false, durFilme));
    }
    var tamanhoMoov = moov(0, 0).length;
    var bytesVideo = 0, bytesAudio = 0;
    video.amostras.forEach(function (a) { bytesVideo += a.dados.length; });
    audio.amostras.forEach(function (a) { bytesAudio += a.dados.length; });
    var offV = ftyp.length + tamanhoMoov + 8;
    var offA = offV + bytesVideo;
    var cabecaMdat = juntar([u32(bytesVideo + bytesAudio + 8), texto("mdat")]);
    var partes = [ftyp, moov(offV, offA), cabecaMdat];
    video.amostras.forEach(function (a) { partes.push(a.dados); });
    audio.amostras.forEach(function (a) { partes.push(a.dados); });
    return new Blob(partes, { type: "video/mp4" });
  }

  // ---- Áudio offline: decodifica cada ficheiro uma vez e mistura ----
  async function misturarAudioOffline(plano, sampleRate) {
    var OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx) throw new Error("Sem OfflineAudioContext.");
    var clipes = plano.video.concat(plano.narracao, plano.musica)
      .filter(function (c) { return c.ganho > 0 && c.tipo !== "imagem"; });
    var buffers = {};
    var ctxDecode = new OfflineCtx(2, sampleRate, sampleRate);
    for (var i = 0; i < clipes.length; i++) {
      var url = clipes[i].url;
      if (buffers[url]) continue;
      var resp = await fetch(url);
      var bruto = await resp.arrayBuffer();
      buffers[url] = await ctxDecode.decodeAudioData(bruto);
    }
    var total = Math.max(1, Math.ceil(plano.totalSeg * sampleRate));
    var ctx = new OfflineCtx(2, total, sampleRate);
    var limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -1; limiter.knee.value = 0;
    limiter.ratio.value = 20; limiter.attack.value = 0.001;
    limiter.release.value = 0.05;
    limiter.connect(ctx.destination);
    plano.video.forEach(function (c) {
      if (c.tipo === "imagem" || !(c.ganho > 0) || !buffers[c.url]) return;
      var fonte = ctx.createBufferSource(); fonte.buffer = buffers[c.url];
      var ganho = ctx.createGain();
      aplicarGanho(ganho.gain, c, plano.ducking, plano.crossfadeMs, 0);
      fonte.connect(ganho); ganho.connect(limiter);
      fonte.start(c.inicioSeg, c.inSeg, c.durSeg);
    });
    plano.narracao.concat(plano.musica).forEach(function (c) {
      if (!(c.ganho > 0) || !buffers[c.url]) return;
      var fonte = ctx.createBufferSource(); fonte.buffer = buffers[c.url];
      var ganho = ctx.createGain();
      aplicarGanho(ganho.gain, c, null, plano.crossfadeMs, 0);
      fonte.connect(ganho); ganho.connect(limiter);
      fonte.start(c.inicioSeg, c.inSeg, c.durSeg);
    });
    return ctx.startRendering();
  }

  function buscarQuadro(el, tempo) {
    return new Promise(function (resolve, reject) {
      if (Math.abs(el.currentTime - tempo) < 0.004 && el.readyState >= 2) { resolve(); return; }
      var limite = setTimeout(function () { fim(new Error("Seek demorou demais no render rápido.")); }, 4000);
      function fim(erro) {
        clearTimeout(limite);
        el.removeEventListener("seeked", aoSeek);
        el.removeEventListener("error", aoErro);
        erro ? reject(erro) : resolve();
      }
      function aoSeek() { fim(null); }
      function aoErro() { fim(new Error("Falha a ler quadro no render rápido.")); }
      el.addEventListener("seeked", aoSeek);
      el.addEventListener("error", aoErro);
      try { el.currentTime = tempo; } catch (e) { fim(e); }
    });
  }

  async function exportarRapido(aoProgresso, perfil) {
    if (!window.VideoEncoder || !window.AudioEncoder || !window.VideoFrame || !window.AudioData) {
      throw new Error("WebCodecs indisponível neste navegador.");
    }
    var plano = planejar(null, perfil);
    var sampleRate = 48000;
    var codecVideo = null;
    for (var i = 0; i < perfil.codecs.length; i++) {
      var sup = await VideoEncoder.isConfigSupported({
        codec: perfil.codecs[i], width: perfil.largura, height: perfil.altura,
        bitrate: perfil.bitrate, framerate: perfil.fps,
        hardwareAcceleration: "prefer-hardware", latencyMode: "quality"
      }).catch(function () { return null; });
      if (sup && sup.supported) { codecVideo = perfil.codecs[i]; break; }
    }
    if (!codecVideo) throw new Error("H.264 " + perfil.rotulo + " não suportado pela GPU/navegador.");
    var supAudio = await AudioEncoder.isConfigSupported({
      codec: "mp4a.40.2", numberOfChannels: 2, sampleRate: sampleRate, bitrate: 256000
    }).catch(function () { return null; });
    if (!supAudio || !supAudio.supported) throw new Error("AAC não suportado neste navegador.");

    function progresso(fracao, fase) {
      if (aoProgresso) aoProgresso(1, plano.video.length, {
        fracao: fracao, decorridoSeg: fracao * plano.totalSeg,
        totalSeg: plano.totalSeg, modo: "rapido", fase: fase });
    }
    progresso(0.01, "A misturar o áudio…");
    var audioMaster = await misturarAudioOffline(plano, sampleRate);
    if (cancelarPedido) throw new Error("Exportação cancelada.");

    var amostrasV = [], amostrasA = [], configV = null, configA = null, erroEnc = null;
    var encV = new VideoEncoder({
      output: function (chunk, meta) {
        if (meta && meta.decoderConfig && meta.decoderConfig.description && !configV) {
          configV = new Uint8Array(meta.decoderConfig.description);
        }
        var dados = new Uint8Array(chunk.byteLength);
        chunk.copyTo(dados);
        amostrasV.push({ dados: dados, chave: chunk.type === "key",
          timestampUs: chunk.timestamp,
          duracaoUs: chunk.duration || Math.round(1000000 / perfil.fps) });
      },
      error: function (e) { erroEnc = e; }
    });
    encV.configure({ codec: codecVideo, width: perfil.largura, height: perfil.altura,
      bitrate: perfil.bitrate, framerate: perfil.fps,
      hardwareAcceleration: "prefer-hardware", latencyMode: "quality" });
    var encA = new AudioEncoder({
      output: function (chunk, meta) {
        if (meta && meta.decoderConfig && meta.decoderConfig.description && !configA) {
          configA = new Uint8Array(meta.decoderConfig.description);
        }
        var dados = new Uint8Array(chunk.byteLength);
        chunk.copyTo(dados);
        amostrasA.push({ dados: dados, chave: true, timestampUs: chunk.timestamp,
          duracaoUs: chunk.duration || Math.round(1024 * 1000000 / sampleRate) });
      },
      error: function (e) { erroEnc = e; }
    });
    encA.configure({ codec: "mp4a.40.2", numberOfChannels: 2,
      sampleRate: sampleRate, bitrate: 256000 });

    var elementos = [];
    try {
      // Áudio em blocos de 1024 amostras planares.
      var esquerda = audioMaster.getChannelData(0);
      var direita = audioMaster.numberOfChannels > 1 ? audioMaster.getChannelData(1) : esquerda;
      for (var pos = 0; pos < audioMaster.length; pos += 1024) {
        if (cancelarPedido) throw new Error("Exportação cancelada.");
        if (erroEnc) throw erroEnc;
        var n = Math.min(1024, audioMaster.length - pos);
        var planar = new Float32Array(n * 2);
        planar.set(esquerda.subarray(pos, pos + n), 0);
        planar.set(direita.subarray(pos, pos + n), n);
        var dadoAudio = new AudioData({
          format: "f32-planar", sampleRate: sampleRate,
          numberOfFrames: n, numberOfChannels: 2,
          timestamp: Math.round(pos * 1000000 / sampleRate), data: planar });
        encA.encode(dadoAudio);
        dadoAudio.close();
        while (encA.encodeQueueSize > 32) await esperar(2);
      }
      await encA.flush();
      if (erroEnc) throw erroEnc;
      if (!amostrasA.length || !configA) throw new Error("Codificação AAC não devolveu amostras.");

      // Vídeo quadro a quadro: seek exato, cor/transição, encode.
      var canvas = document.createElement("canvas");
      canvas.width = perfil.largura; canvas.height = perfil.altura;
      var g = canvas.getContext("2d", { alpha: false });
      var players = [0, 1].map(function () {
        var v = document.createElement("video");
        v.muted = true; v.playsInline = true; v.preload = "auto";
        elementos.push(v);
        return { el: v, url: null, tempoDesenhado: -1 };
      });
      plano.video.forEach(function (c, idx) { c.player = idx % 2; });
      async function prepararPlayer(p, clipe, tempoFonte) {
        if (clipe.tipo === "imagem") { await carregarImagem(clipe.url); return; }
        if (p.url !== clipe.url) {
          p.url = clipe.url; p.tempoDesenhado = -1;
          await prepararElemento(p.el, clipe.url, tempoFonte);
        } else {
          await buscarQuadro(p.el, tempoFonte);
        }
      }
      var totalQuadros = Math.max(1, Math.ceil(plano.totalSeg * perfil.fps));
      var durQuadroUs = Math.round(1000000 / perfil.fps);
      for (var q = 0; q < totalQuadros; q++) {
        if (cancelarPedido) throw new Error("Exportação cancelada.");
        if (erroEnc) throw erroEnc;
        var t = q / perfil.fps;
        var idx = -1;
        for (var j = 0; j < plano.video.length; j++) {
          if (t >= plano.video[j].inicioSeg && t < plano.video[j].fimSeg) { idx = j; break; }
        }
        if (idx < 0) {
          g.fillStyle = "#000"; g.fillRect(0, 0, canvas.width, canvas.height);
        } else {
          var clipe = plano.video[idx];
          var p = players[clipe.player];
          var tempoFonte = clipe.inSeg + (t - clipe.inicioSeg);
          var trans = null, info = window.IlhaEfeitos
            ? window.IlhaEfeitos.transicaoEm(plano.video, idx, t) : null;
          await prepararPlayer(p, clipe, tempoFonte);
          if (info) {
            var ant = plano.video[info.indiceAnterior];
            var pAnt = players[ant.player];
            var tempoAnt = ant.inSeg + (t - ant.inicioSeg);
            if (isFinite(pAnt.el.duration)) tempoAnt = Math.min(tempoAnt, Math.max(0, pAnt.el.duration - 0.01));
            await prepararPlayer(pAnt, ant, tempoAnt);
            trans = { tipo: info.tipo, progresso: info.progresso,
                      midiaAnterior: ant.tipo === "imagem" ? imagemDeUrl(ant.url) : pAnt.el };
          }
          var imgRap = clipe.tipo === "imagem" ? imagemDeUrl(clipe.url) : null;
          if (window.IlhaEfeitos) {
            window.IlhaEfeitos.desenhar(g, imgRap || p.el, clipe.cor, trans, canvas.width, canvas.height);
          } else {
            g.fillStyle = "#000"; g.fillRect(0, 0, canvas.width, canvas.height);
            if (imgRap && imgRap.naturalWidth) {
              var escR = Math.min(canvas.width / imgRap.naturalWidth, canvas.height / imgRap.naturalHeight);
              var wR = Math.round(imgRap.naturalWidth * escR), hR = Math.round(imgRap.naturalHeight * escR);
              g.drawImage(imgRap, Math.round((canvas.width - wR) / 2), Math.round((canvas.height - hR) / 2), wR, hR);
            } else if (p.el.videoWidth) {
              var escala = Math.min(canvas.width / p.el.videoWidth, canvas.height / p.el.videoHeight);
              var w = Math.round(p.el.videoWidth * escala), h = Math.round(p.el.videoHeight * escala);
              g.drawImage(p.el, Math.round((canvas.width - w) / 2), Math.round((canvas.height - h) / 2), w, h);
            }
          }
        }
        desenharLegendaPlano(g, plano, t, canvas.width, canvas.height);
        while (encV.encodeQueueSize > 12) await esperar(2);
        var quadro = new VideoFrame(canvas, {
          timestamp: Math.round(t * 1000000), duration: durQuadroUs });
        encV.encode(quadro, { keyFrame: q % (perfil.fps * 2) === 0 });
        quadro.close();
        if (q % 15 === 0 || q === totalQuadros - 1) {
          progresso(0.05 + 0.93 * (q + 1) / totalQuadros,
            "Render rápido: quadro " + (q + 1) + " de " + totalQuadros);
          await esperar(0); // deixa a página respirar e o Cancelar responder
        }
      }
      await encV.flush();
      if (erroEnc) throw erroEnc;
      if (!amostrasV.length || !configV) throw new Error("Codificação H.264 não devolveu amostras.");
      progresso(0.99, "A empacotar o MP4…");
      var blob = montarMp4(
        { amostras: amostrasV, config: configV },
        { amostras: amostrasA, config: configA },
        perfil.largura, perfil.altura, perfil.fps, sampleRate);
      if (!blob.size) throw new Error("MP4 do render rápido saiu vazio.");
      return { blob: blob, url: URL.createObjectURL(blob), extensao: "mp4",
        duracaoSeg: plano.totalSeg, modo: "rapido", qualidade: perfil.rotulo };
    } finally {
      try { encV.close(); } catch (e) {}
      try { encA.close(); } catch (e) {}
      elementos.forEach(function (el) {
        try { el.pause(); el.removeAttribute("src"); el.load(); } catch (e) {}
      });
    }
  }

  async function exportar(aoProgresso, opcoes) {
    if (exportando) throw new Error("Já há uma exportação a correr.");
    var perfil = PERFIS[(opcoes && opcoes.qualidade) || "1080p"] || PERFIS["1080p"];
    planejar(null, perfil); // valida antes de qualquer caminho
    exportando = true;
    cancelarPedido = false;
    try {
      try {
        return await exportarRapido(aoProgresso, perfil);
      } catch (e) {
        if (cancelarPedido || (e && /cancelada/i.test(e.message || ""))) throw e;
        // Fallback honesto: avisa e grava pelo caminho provado.
        if (aoProgresso) aoProgresso(1, 1, { fracao: 0, modo: "tempo-real",
          fase: "Render rápido indisponível (" + (e && e.message ? e.message : e) +
            ") — a gravar em tempo real, mantenha a página visível." });
        return await exportarTempoReal(aoProgresso, perfil);
      }
    } finally {
      exportando = false;
      cancelarPedido = false;
    }
  }

  window.IlhaMotorRender = {
    exportar: exportar,
    cancelar: function () { if (exportando) cancelarPedido = true; },
    exportando: function () { return exportando; },
    planejar: planejar,
    perfis: PERFIS,
    _eventosGanho: eventosGanho,
    _montarMp4: montarMp4
  };
})();
