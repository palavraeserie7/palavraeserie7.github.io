// ia-studio.js — Legendas automáticas (Whisper local) + Separar
// Voz/Instrumental (MDX-Net/UVR) na Mesa de Corte e Emenda.
//
// Refinado do nível elevado entregue, com montagem real:
//  - O código dela importava 'https://jsdelivr.net' (sem pacote) e
//    alimentava o modelo de separação com onda [1,2,N]; o MDX-Net real
//    recebe ESPECTROGRAMA [1,4,3072,256]. Aqui o STFT/iSTFT é feito
//    neste ficheiro (n_fft 7680, hop 1024, Hann periódica, centro com
//    reflect, bins 0–2 zerados, compensate 1.021 — contrato UVR do
//    UVR-MDX-NET-Voc_FT), e o modelo vem de endereço fixo com CORS
//    conferido (66,7 MB, cacheado no navegador depois da 1.ª vez).
//  - Whisper: onnx-community/whisper-small via Transformers.js
//    (WebGPU fp16 ~463 MB ou WASM q8 ~238 MB na 1.ª vez, depois cache;
//    o large-v3-turbo dela baixaria ~850 MB–1,6 GB). Português,
//    timestamps por trecho, agrupados em blocos de legenda legíveis.
//  - Nada sai do computador: modelos descem, áudio não sobe.
//  - Limites honestos: separação não é perfeita (resíduo da voz no
//    instrumental e vice-versa); legenda automática erra nomes e
//    pontuação — o texto é editável nas Propriedades.
(function () {
  "use strict";

  var URL_TRANSFORMERS =
    "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
  var URL_ORT =
    "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort.webgpu.min.mjs";
  var MODELO_WHISPER = "onnx-community/whisper-small";
  var URL_MODELO_MDX =
    "https://huggingface.co/Blane187/all_public_uvr_models/resolve/" +
    "fddec39677560e41e3194f24a9e4c4cd32ef0e83/UVR-MDX-NET-Voc_FT.onnx";
  // Contrato UVR do UVR-MDX-NET-Voc_FT (model_data.json do UVR).
  var MDX = { nFft: 7680, hop: 1024, dimF: 3072, dimT: 256,
              compensate: 1.021, sampleRate: 44100 };
  MDX.segmento = MDX.hop * (MDX.dimT - 1); // 261120 amostras por trecho

  // ---------- utilidades puras (testáveis sem navegador) ----------
  function agruparLegendas(chunks, duracaoSeg) {
    // chunks: [{timestamp:[inicio,fim], text}] do Whisper.
    var blocos = [];
    (chunks || []).forEach(function (c) {
      var texto = String(c && c.text || "").replace(/\s+/g, " ").trim();
      if (!texto) return;
      var ini = c.timestamp && isFinite(c.timestamp[0]) ? c.timestamp[0] : 0;
      var fim = c.timestamp && isFinite(c.timestamp[1]) ? c.timestamp[1]
        : Math.min(duracaoSeg || ini + 2, ini + 2);
      if (fim <= ini) fim = ini + 0.5;
      // Bloco legível: no máximo ~84 caracteres (2 linhas de 42) e 7 s;
      // trecho maior parte-se proporcionalmente pelas palavras.
      var palavras = texto.split(" ");
      var total = palavras.length, pos = 0;
      while (pos < total) {
        var grupo = [], chars = 0;
        while (pos < total && chars + palavras[pos].length + 1 <= 84) {
          chars += palavras[pos].length + 1;
          grupo.push(palavras[pos]); pos++;
        }
        if (!grupo.length) { grupo.push(palavras[pos]); pos++; }
        var fracIni = (pos - grupo.length) / total, fracFim = pos / total;
        blocos.push({
          inicio: ini + (fim - ini) * fracIni,
          fim: ini + (fim - ini) * fracFim,
          texto: grupo.join(" ")
        });
      }
    });
    // Sem sobreposição e duração mínima de leitura.
    blocos.sort(function (a, b) { return a.inicio - b.inicio; });
    for (var i = 0; i < blocos.length; i++) {
      if (blocos[i].fim - blocos[i].inicio < 0.8) {
        blocos[i].fim = blocos[i].inicio + 0.8;
      }
      if (i + 1 < blocos.length && blocos[i].fim > blocos[i + 1].inicio) {
        blocos[i].fim = Math.max(blocos[i].inicio + 0.2, blocos[i + 1].inicio);
      }
    }
    return blocos;
  }

  function formatarSrt(seg) {
    var ms = Math.max(0, Math.round(seg * 1000));
    function p(n, l) { return String(n).padStart(l, "0"); }
    return p(Math.floor(ms / 3600000), 2) + ":" +
      p(Math.floor(ms / 60000) % 60, 2) + ":" +
      p(Math.floor(ms / 1000) % 60, 2) + "," + p(ms % 1000, 3);
  }
  function exportarSRT(blocos) {
    return (blocos || []).map(function (b, i) {
      return (i + 1) + "\n" + formatarSrt(b.inicio) + " --> " +
        formatarSrt(b.fim) + "\n" + b.texto + "\n";
    }).join("\n");
  }
  function legendaEm(blocos, tempoSeg) {
    if (!blocos) return null;
    for (var i = 0; i < blocos.length; i++) {
      if (tempoSeg >= blocos[i].inicio && tempoSeg < blocos[i].fim) {
        return blocos[i];
      }
    }
    return null;
  }

  // Quebra em até 2 linhas equilibradas para desenhar no quadro.
  function quebrarLinhas(texto, maxChars) {
    var palavras = String(texto || "").split(/\s+/).filter(Boolean);
    if (!palavras.length) return [];
    var linhas = [], atual = "";
    palavras.forEach(function (p) {
      if (atual && (atual.length + 1 + p.length) > maxChars) {
        linhas.push(atual); atual = p;
      } else atual = atual ? atual + " " + p : p;
    });
    if (atual) linhas.push(atual);
    if (linhas.length > 2) {
      linhas = [linhas[0], linhas.slice(1).join(" ")];
    }
    return linhas;
  }

  // Legenda queimada no quadro (monitor e exportação, mesmo desenho):
  // texto branco com contorno e faixa escura atrás, embaixo.
  function desenharLegenda(ctx, texto, largura, altura) {
    if (!ctx || !texto) return;
    var fonte = Math.max(18, Math.round(altura * 0.042));
    var linhas = quebrarLinhas(texto, 42);
    if (!linhas.length) return;
    ctx.save();
    ctx.font = "600 " + fonte + "px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    var alturaLinha = fonte * 1.25;
    var blocoH = alturaLinha * linhas.length + fonte * 0.5;
    var y0 = altura - blocoH - altura * 0.045;
    var maxW = 0;
    linhas.forEach(function (l) {
      maxW = Math.max(maxW, ctx.measureText(l).width);
    });
    ctx.fillStyle = "rgba(0,0,0,0.62)";
    var bw = Math.min(largura * 0.92, maxW + fonte * 1.1);
    ctx.fillRect((largura - bw) / 2, y0, bw, blocoH);
    ctx.fillStyle = "#fffdf6";
    ctx.shadowColor = "rgba(0,0,0,0.9)"; ctx.shadowBlur = 3;
    linhas.forEach(function (l, i) {
      ctx.fillText(l, largura / 2, y0 + fonte * 0.25 + alturaLinha * (i + 0.5));
    });
    ctx.restore();
  }

  // ---------- FFT de tamanho composto (7680 = 2^9·3·5) ----------
  // Cooley–Tukey recursivo pelo menor fator primo; inverso por conjugado.
  function fft(re, im, inverso) {
    var n = re.length;
    if (n === 1) return;
    var fator = 0;
    for (var p = 2; p * p <= n; p++) { if (n % p === 0) { fator = p; break; } }
    if (!fator) fator = n; // primo: DFT direta (não acontece em 7680)
    var m = n / fator;
    var subRe = [], subIm = [], j, k;
    for (j = 0; j < fator; j++) {
      var sr = new Float64Array(m), si = new Float64Array(m);
      for (k = 0; k < m; k++) { sr[k] = re[k * fator + j]; si[k] = im[k * fator + j]; }
      fft(sr, si, inverso);
      subRe.push(sr); subIm.push(si);
    }
    var sinal = inverso ? 1 : -1;
    for (k = 0; k < n; k++) {
      var somaRe = 0, somaIm = 0;
      for (j = 0; j < fator; j++) {
        var ang = sinal * 2 * Math.PI * j * k / n;
        var wr = Math.cos(ang), wi = Math.sin(ang);
        var vr = subRe[j][k % m], vi = subIm[j][k % m];
        somaRe += vr * wr - vi * wi;
        somaIm += vr * wi + vi * wr;
      }
      re[k] = somaRe; im[k] = somaIm;
    }
    if (inverso && n === fft._topo) {
      for (k = 0; k < n; k++) { re[k] /= n; im[k] /= n; }
    }
  }
  function fftInversa(re, im) {
    if (re.length === 7680) {
      for (var i = 0; i < re.length; i++) im[i] = -im[i];
      fft7680(re, im);
      for (i = 0; i < re.length; i++) { re[i] /= 7680; im[i] = -im[i] / 7680; }
      return;
    }
    fft._topo = re.length;
    fft(re, im, true);
    fft._topo = 0;
  }

  // FFT 7680 = 15 × 512 (o n_fft do MDX): FFT radix-2 iterativa de 512
  // por dentro e DFT de 15 por fora. A recursiva genérica levava ~4 s
  // por segmento e canal; esta leva uma fração disso.
  var _tmpRe = new Float64Array(7680), _tmpIm = new Float64Array(7680);
  // Twiddles pré-calculados uma vez (cos/sin dentro do laço era o custo).
  var _tw7680Re = new Float64Array(15 * 7680), _tw7680Im = new Float64Array(15 * 7680);
  for (var _n1 = 0; _n1 < 15; _n1++) {
    for (var _k = 0; _k < 7680; _k++) {
      var _ang = -2 * Math.PI * _n1 * _k / 7680;
      _tw7680Re[_n1 * 7680 + _k] = Math.cos(_ang);
      _tw7680Im[_n1 * 7680 + _k] = Math.sin(_ang);
    }
  }
  function fft512(re, im, base) {
    var n = 512, i, j, len;
    for (i = 1, j = 0; i < n; i++) {
      var bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        var tr = re[base + i]; re[base + i] = re[base + j]; re[base + j] = tr;
        var ti = im[base + i]; im[base + i] = im[base + j]; im[base + j] = ti;
      }
    }
    for (len = 2; len <= n; len <<= 1) {
      var ang = -2 * Math.PI / len;
      var wr = Math.cos(ang), wi = Math.sin(ang);
      for (i = 0; i < n; i += len) {
        var cwr = 1, cwi = 0;
        for (j = 0; j < len / 2; j++) {
          var a = base + i + j, b = a + len / 2;
          var vr = re[b] * cwr - im[b] * cwi;
          var vi = re[b] * cwi + im[b] * cwr;
          re[b] = re[a] - vr; im[b] = im[a] - vi;
          re[a] += vr; im[a] += vi;
          var nwr = cwr * wr - cwi * wi;
          cwi = cwr * wi + cwi * wr; cwr = nwr;
        }
      }
    }
  }
  function fft7680(re, im) {
    var N1 = 15, N2 = 512, n1, n2, k1, k2;
    // Dentro: para cada n1, FFT512 sobre x[n2*15+n1] -> tmp[n1*512+k2]
    for (n1 = 0; n1 < N1; n1++) {
      for (n2 = 0; n2 < N2; n2++) {
        _tmpRe[n1 * N2 + n2] = re[n2 * N1 + n1];
        _tmpIm[n1 * N2 + n2] = im[n2 * N1 + n1];
      }
      fft512(_tmpRe, _tmpIm, n1 * N2);
    }
    // Fora: twiddle W_N^(n1*k2) + DFT15 sobre n1 -> X[k1*512+k2]
    for (k2 = 0; k2 < N2; k2++) {
      for (k1 = 0; k1 < N1; k1++) {
        var somaRe = 0, somaIm = 0;
        for (n1 = 0; n1 < N1; n1++) {
          var wr = _tw7680Re[n1 * 7680 + k1 * N2 + k2];
          var wi = _tw7680Im[n1 * 7680 + k1 * N2 + k2];
          var vr = _tmpRe[n1 * N2 + k2], vi = _tmpIm[n1 * N2 + k2];
          somaRe += vr * wr - vi * wi;
          somaIm += vr * wi + vi * wr;
        }
        re[k1 * N2 + k2] = somaRe;
        im[k1 * N2 + k2] = somaIm;
      }
    }
  }

  // STFT de um segmento (Float32Array) -> planos [re, im] dimF×dimT.
  // Centro com reflect de nFft/2, Hann periódica, bins 0–2 zerados.
  function stftSegmento(amostras) {
    var n = MDX.nFft, hop = MDX.hop, dimF = MDX.dimF, dimT = MDX.dimT;
    var pad = n / 2;
    var total = amostras.length + 2 * pad;
    var estendido = new Float64Array(total);
    for (var i = 0; i < total; i++) {
      var idx = i - pad;
      // reflect sem repetir a ponta (torch center=True)
      while (idx < 0 || idx >= amostras.length) {
        if (idx < 0) idx = -idx;
        if (idx >= amostras.length) idx = 2 * (amostras.length - 1) - idx;
      }
      estendido[i] = amostras[idx];
    }
    var janela = new Float64Array(n);
    for (i = 0; i < n; i++) janela[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n);
    var re = new Float32Array(dimF * dimT), im = new Float32Array(dimF * dimT);
    var fr = new Float64Array(n), fi = new Float64Array(n);
    for (var t = 0; t < dimT; t++) {
      var base = t * hop;
      for (i = 0; i < n; i++) { fr[i] = estendido[base + i] * janela[i]; fi[i] = 0; }
      fft7680(fr, fi);
      for (var f = 3; f < dimF; f++) {
        re[f * dimT + t] = fr[f];
        im[f * dimT + t] = fi[f];
      }
    }
    return { re: re, im: im };
  }

  // iSTFT: planos dimF×dimT -> segmento, janela ao quadrado normalizada.
  function istftSegmento(re, im, comprimento) {
    var n = MDX.nFft, hop = MDX.hop, dimF = MDX.dimF, dimT = MDX.dimT;
    var pad = n / 2;
    var total = comprimento + 2 * pad;
    var saida = new Float64Array(total), peso = new Float64Array(total);
    var janela = new Float64Array(n);
    for (var i = 0; i < n; i++) janela[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n);
    var fr = new Float64Array(n), fi = new Float64Array(n);
    for (var t = 0; t < dimT; t++) {
      fr.fill(0); fi.fill(0);
      for (var f = 0; f < dimF; f++) {
        fr[f] = re[f * dimT + t]; fi[f] = im[f * dimT + t];
        if (f > 0 && f < n - f) { fr[n - f] = fr[f]; fi[n - f] = -fi[f]; }
      }
      fftInversa(fr, fi);
      var base = t * hop;
      for (i = 0; i < n; i++) {
        saida[base + i] += fr[i] * janela[i];
        peso[base + i] += janela[i] * janela[i];
      }
    }
    var resultado = new Float32Array(comprimento);
    for (i = 0; i < comprimento; i++) {
      var p = peso[i + pad];
      resultado[i] = p > 1e-8 ? saida[i + pad] / p : 0;
    }
    return resultado;
  }

  // WAV 16-bit estéreo (para os stems entrarem na bandeja como ficheiros).
  function wavBytes(esquerdo, direito, sampleRate) {
    var n = esquerdo.length;
    var buffer = new ArrayBuffer(44 + n * 4);
    var v = new DataView(buffer);
    function texto(off, s) {
      for (var i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i));
    }
    texto(0, "RIFF"); v.setUint32(4, 36 + n * 4, true); texto(8, "WAVEfmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true);
    v.setUint16(22, 2, true); v.setUint32(24, sampleRate, true);
    v.setUint32(28, sampleRate * 4, true); v.setUint16(32, 4, true);
    v.setUint16(34, 16, true); texto(36, "data");
    v.setUint32(40, n * 4, true);
    for (var i = 0; i < n; i++) {
      var l = Math.max(-1, Math.min(1, esquerdo[i]));
      var r = Math.max(-1, Math.min(1, direito[i]));
      v.setInt16(44 + i * 4, Math.round(l * 32767), true);
      v.setInt16(46 + i * 4, Math.round(r * 32767), true);
    }
    return new Uint8Array(buffer);
  }

  // ---------- navegador: modelos, decode, transcrição, separação ----------
  var transcritor = null, sessaoMdx = null, ortMod = null;
  var cacheBuffers = {}; // idArquivo -> AudioBuffer decodificado

  function progresso(cb, fracao, fase) {
    if (cb) cb(Math.max(0, Math.min(1, fracao)), fase);
  }
  async function dispositivo() {
    try {
      if (navigator.gpu && await navigator.gpu.requestAdapter()) return "webgpu";
    } catch (e) { /* sem WebGPU: WASM */ }
    return "wasm";
  }

  async function decodificar(arq) {
    if (cacheBuffers[arq.id]) return cacheBuffers[arq.id];
    var dados = await arq.blob.arrayBuffer();
    var Ctx = window.AudioContext || window.webkitAudioContext;
    var ctx = new Ctx();
    try {
      var buf = await ctx.decodeAudioData(dados);
      cacheBuffers[arq.id] = buf;
      return buf;
    } finally { ctx.close().catch(function () {}); }
  }

  // Trecho [inSeg,outSeg] de um buffer, mono 16 kHz para o Whisper.
  async function trecho16k(buffer, inSeg, outSeg) {
    var dur = Math.max(0.1, outSeg - inSeg);
    var frames = Math.ceil(dur * 16000);
    var off = new OfflineAudioContext(1, frames, 16000);
    var src = off.createBufferSource();
    src.buffer = buffer;
    src.connect(off.destination);
    src.start(0, inSeg, dur);
    var render = await off.startRendering();
    return render.getChannelData(0);
  }

  async function carregarWhisper(cb) {
    if (transcritor) return transcritor;
    var device = await dispositivo();
    progresso(cb, 0.02, "A baixar o Whisper (" +
      (device === "webgpu" ? "GPU, ~463 MB" : "CPU, ~238 MB") +
      " na primeira vez; depois fica em cache)…");
    var mod = await import(URL_TRANSFORMERS);
    if (mod.env) { mod.env.allowLocalModels = false; mod.env.useBrowserCache = true; }
    transcritor = await mod.pipeline(
      "automatic-speech-recognition", MODELO_WHISPER, {
        device: device,
        dtype: device === "webgpu" ? "fp16" : "q8",
        progress_callback: function (info) {
          if (info && info.status === "progress" && isFinite(info.progress)) {
            progresso(cb, 0.02 + 0.28 * info.progress / 100,
              "A baixar o Whisper… " + Math.round(info.progress) + "%");
          }
        }
      });
    return transcritor;
  }

  // trechos: [{arq, inSeg, outSeg, inicioTimelineSeg}] -> blocos na timeline
  async function gerarLegendas(trechos, cb) {
    if (!trechos || !trechos.length) {
      throw new Error("Ponha um clipe na faixa Vídeo ou Narração antes de gerar legendas.");
    }
    var pipe = await carregarWhisper(cb);
    var blocos = [];
    for (var i = 0; i < trechos.length; i++) {
      var tr = trechos[i];
      progresso(cb, 0.3 + 0.65 * i / trechos.length,
        "A transcrever " + tr.arq.nome + " (" + (i + 1) + " de " +
        trechos.length + ")…");
      var buffer = await decodificar(tr.arq);
      var audio = await trecho16k(buffer, tr.inSeg, tr.outSeg);
      var saida = await pipe(audio, {
        language: "portuguese", task: "transcribe",
        return_timestamps: true, chunk_length_s: 30, stride_length_s: 5
      });
      var chunks = saida && saida.chunks && saida.chunks.length
        ? saida.chunks
        : [{ timestamp: [0, tr.outSeg - tr.inSeg], text: (saida && saida.text) || "" }];
      agruparLegendas(chunks, tr.outSeg - tr.inSeg).forEach(function (b) {
        blocos.push({ inicio: b.inicio + tr.inicioTimelineSeg,
                      fim: b.fim + tr.inicioTimelineSeg, texto: b.texto });
      });
    }
    blocos.sort(function (a, b) { return a.inicio - b.inicio; });
    progresso(cb, 1, "Legendas prontas.");
    if (!blocos.length) {
      throw new Error("O Whisper não ouviu fala nesses clipes. Confira o áudio e tente outra vez.");
    }
    return blocos;
  }

  async function baixarModeloMdx(cb) {
    var cache = null;
    try { cache = await caches.open("mesa-ia-modelos"); } catch (e) {}
    if (cache) {
      var guardado = await cache.match(URL_MODELO_MDX);
      if (guardado) return guardado.arrayBuffer();
    }
    progresso(cb, 0.02, "A baixar o modelo de separação (66,7 MB, só na primeira vez)…");
    var resp = await fetch(URL_MODELO_MDX);
    if (!resp.ok) throw new Error("Não consegui baixar o modelo de separação (HTTP " + resp.status + ").");
    if (cache) { try { await cache.put(URL_MODELO_MDX, resp.clone()); } catch (e) {} }
    return resp.arrayBuffer();
  }

  async function carregarMdx(cb) {
    if (sessaoMdx) return sessaoMdx;
    if (!ortMod) ortMod = await import(URL_ORT);
    var bytes = await baixarModeloMdx(cb);
    var device = await dispositivo();
    progresso(cb, 0.08, "A preparar a separação (" +
      (device === "webgpu" ? "GPU" : "CPU") + ")…");
    try {
      sessaoMdx = await ortMod.InferenceSession.create(bytes, {
        executionProviders: device === "webgpu" ? ["webgpu", "wasm"] : ["wasm"]
      });
    } catch (e) {
      if (device !== "webgpu") throw e;
      sessaoMdx = await ortMod.InferenceSession.create(bytes, {
        executionProviders: ["wasm"]
      });
    }
    return sessaoMdx;
  }

  // Estéreo 44,1 kHz do trecho pedido.
  async function trechoEstereo441(buffer, inSeg, outSeg) {
    var dur = Math.max(0.1, outSeg - inSeg);
    var frames = Math.ceil(dur * MDX.sampleRate);
    var off = new OfflineAudioContext(2, frames, MDX.sampleRate);
    var src = off.createBufferSource();
    src.buffer = buffer;
    src.connect(off.destination);
    src.start(0, inSeg, dur);
    var render = await off.startRendering();
    return { esquerdo: render.getChannelData(0),
             direito: render.getChannelData(1) };
  }

  // Voz/instrumental de um trecho: MDX por segmentos com overlap-add
  // de 25% (janela de Hann na emenda dos segmentos).
  async function separarVozInstrumental(arq, inSeg, outSeg, cb) {
    var sessao = await carregarMdx(cb);
    var buffer = await decodificar(arq);
    var estereo = await trechoEstereo441(buffer, inSeg, outSeg);
    var total = estereo.esquerdo.length;
    var seg = MDX.segmento, salto = Math.floor(seg * 0.75);
    var vozL = new Float64Array(total), vozR = new Float64Array(total);
    var peso = new Float64Array(total);
    var nomeEntrada = sessao.inputNames[0], nomeSaida = sessao.outputNames[0];
    var inicios = [];
    for (var s = 0; s < total; s += salto) inicios.push(s);
    if (!inicios.length) inicios.push(0);
    for (var idx = 0; idx < inicios.length; idx++) {
      var ini = inicios[idx];
      var canais = [estereo.esquerdo, estereo.direito].map(function (canal) {
        var trecho = new Float32Array(seg);
        trecho.set(canal.subarray(ini, Math.min(total, ini + seg)));
        return stftSegmento(trecho);
      });
      var entrada = new Float32Array(4 * MDX.dimF * MDX.dimT);
      var plano = MDX.dimF * MDX.dimT;
      entrada.set(canais[0].re, 0); entrada.set(canais[0].im, plano);
      entrada.set(canais[1].re, plano * 2); entrada.set(canais[1].im, plano * 3);
      var feeds = {};
      feeds[nomeEntrada] = new ortMod.Tensor("float32", entrada,
        [1, 4, MDX.dimF, MDX.dimT]);
      var saidas = await sessao.run(feeds);
      var out = saidas[nomeSaida].data;
      var vozSegL = istftSegmento(
        out.subarray(0, plano), out.subarray(plano, plano * 2), seg);
      var vozSegR = istftSegmento(
        out.subarray(plano * 2, plano * 3), out.subarray(plano * 3), seg);
      var copia = Math.min(seg, total - ini);
      for (var i = 0; i < copia; i++) {
        // Hann só nas bordas de overlap; meio do segmento pesa 1.
        var margem = seg - salto;
        var w = 1;
        if (idx > 0 && i < margem) w = 0.5 - 0.5 * Math.cos(Math.PI * i / margem);
        if (idx < inicios.length - 1 && i >= seg - margem) {
          w = Math.min(w, 0.5 + 0.5 * Math.cos(Math.PI * (i - (seg - margem)) / margem));
        }
        vozL[ini + i] += vozSegL[i] * MDX.compensate * w;
        vozR[ini + i] += vozSegR[i] * MDX.compensate * w;
        peso[ini + i] += w;
      }
      progresso(cb, 0.1 + 0.88 * (idx + 1) / inicios.length,
        "A separar voz e instrumental… " +
        Math.round(100 * (idx + 1) / inicios.length) + "%");
    }
    var voz = { esquerdo: new Float32Array(total), direito: new Float32Array(total) };
    var inst = { esquerdo: new Float32Array(total), direito: new Float32Array(total) };
    for (var j = 0; j < total; j++) {
      var p = peso[j] > 1e-6 ? peso[j] : 1;
      voz.esquerdo[j] = vozL[j] / p;
      voz.direito[j] = vozR[j] / p;
      inst.esquerdo[j] = estereo.esquerdo[j] - voz.esquerdo[j];
      inst.direito[j] = estereo.direito[j] - voz.direito[j];
    }
    progresso(cb, 1, "Separação pronta.");
    return { voz: voz, instrumental: inst, sampleRate: MDX.sampleRate };
  }

  var api = {
    gerarLegendas: gerarLegendas,
    separarVozInstrumental: separarVozInstrumental,
    exportarSRT: exportarSRT,
    legendaEm: legendaEm,
    desenharLegenda: desenharLegenda,
    agruparLegendas: agruparLegendas,
    wavBytes: wavBytes,
    _fft: fft, _fftInversa: fftInversa,
    _stftSegmento: stftSegmento, _istftSegmento: istftSegmento,
    _MDX: MDX
  };
  if (typeof window !== "undefined") window.IlhaIA = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
