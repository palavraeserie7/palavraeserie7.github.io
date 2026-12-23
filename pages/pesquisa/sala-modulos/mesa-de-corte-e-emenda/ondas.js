(function () {
  "use strict";

  // Ondas — nível elevado mantido do desenho entregue:
  // 200 pontos/s (janela de 5 ms, precisão silábica), Pico + RMS por janela,
  // escala logarítmica perceptiva com piso de -60 dBFS, fila sequencial de
  // extração e registo no chassi via registrarOndas. Sem onda decodificável,
  // nunca se desenha onda falsa.
  var PONTOS_POR_SEGUNDO = 200;
  var PISO_DB = -60.0;

  var chassi = window.IlhaChassi;
  if (!chassi) return;

  // Converte amplitude linear (0.0 a 1.0) para byte logarítmico (0 a 255).
  function linearParaByteLogaritmico(amplitude) {
    if (!(amplitude > 0.00001)) return 0;
    var db = 20 * Math.log10(amplitude);
    if (db <= PISO_DB) return 0;
    if (db >= 0) return 255;
    return Math.round(((db - PISO_DB) / Math.abs(PISO_DB)) * 255);
  }

  // Mapa acústico: Pico = maior |amostra| entre TODOS os canais na janela
  // (somar canais cancelaria sinal fora de fase e esconderia o pico real);
  // RMS = energia reunida de todos os canais. Dois Uint8Array: 400 bytes/s.
  function calcularMapaAcustico(audioBuffer) {
    var numCanais = audioBuffer.numberOfChannels;
    var sampleRate = audioBuffer.sampleRate;
    var totalAmostras = audioBuffer.length;
    var amostrasPorJanela = Math.max(1, Math.floor(sampleRate / PONTOS_POR_SEGUNDO));
    var totalPontos = Math.max(1, Math.ceil(totalAmostras / amostrasPorJanela));
    var picosByte = new Uint8Array(totalPontos);
    var rmsByte = new Uint8Array(totalPontos);
    var canais = [];
    for (var c = 0; c < numCanais; c++) canais.push(audioBuffer.getChannelData(c));

    for (var i = 0; i < totalPontos; i++) {
      var inicio = i * amostrasPorJanela;
      var fim = Math.min(totalAmostras, inicio + amostrasPorJanela);
      var picoMax = 0;
      var somaQuadrados = 0;
      for (var ch = 0; ch < numCanais; ch++) {
        var dados = canais[ch];
        for (var j = inicio; j < fim; j++) {
          var v = dados[j];
          var abs = v < 0 ? -v : v;
          if (abs > picoMax) picoMax = abs;
          somaQuadrados += v * v;
        }
      }
      var n = Math.max(1, (fim - inicio) * numCanais);
      picosByte[i] = linearParaByteLogaritmico(picoMax);
      rmsByte[i] = linearParaByteLogaritmico(Math.sqrt(somaQuadrados / n));
    }
    return { pontosPorSegundo: PONTOS_POR_SEGUNDO, picos: picosByte, rms: rmsByte };
  }

  // Um único AudioContext partilhado só para decodeAudioData (não precisa de
  // estar "running" para descodificar). Criar um por ficheiro esbarra no
  // limite de contextos do navegador e fechar a cada um é desnecessário.
  var ctxDecode = null;
  function contextoDecode() {
    if (!ctxDecode) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctxDecode = new AudioCtx();
    }
    return ctxDecode;
  }

  // Fila sequencial: um ficheiro de cada vez, sem picos simultâneos de RAM.
  // Deduplica pedidos (a página chama analisar() e o bus também avisa) e
  // nunca trava: qualquer erro liberta a fila para o próximo.
  var fila = [];
  var naFilaOuFeito = {};   // idArquivo -> true (enfileirado, a processar ou já tentado)
  var esperas = {};         // idArquivo -> [resolve]
  var processando = false;

  function arquivo(idArquivo) {
    return chassi.obterEstado().arquivos[idArquivo] || null;
  }

  function concluir(idArquivo, mapa) {
    var lista = esperas[idArquivo] || [];
    delete esperas[idArquivo];
    lista.forEach(function (resolve) { resolve(mapa); });
  }

  async function processarProximo() {
    if (processando) return;
    var tarefa = fila.shift();
    if (!tarefa) return;
    processando = true;
    var mapa = null;
    try {
      var arq = arquivo(tarefa.idArquivo); // pode ter sido removido entretanto
      var ctx = contextoDecode();
      if (arq && arq.blob && ctx) {
        var arrayBuffer = await arq.blob.arrayBuffer();
        var audioBuffer = await ctx.decodeAudioData(arrayBuffer);
        arrayBuffer = null;
        mapa = calcularMapaAcustico(audioBuffer);
        audioBuffer = null; // descarta o PCM gigante da RAM
        if (arquivo(tarefa.idArquivo)) chassi.registrarOndas(tarefa.idArquivo, mapa);
        else mapa = null;
      }
    } catch (err) {
      mapa = null; // sem trilha de áudio / não descodificável: fica sem onda, sem inventar
    } finally {
      processando = false;
      concluir(tarefa.idArquivo, mapa);
      processarProximo();
    }
  }

  // Pede a análise de um arquivo; devolve Promise com o mapa (ou null).
  // Chamadas repetidas para o mesmo arquivo não duplicam trabalho.
  function analisar(idArquivo) {
    var arq = arquivo(idArquivo);
    if (!arq) return Promise.resolve(null);
    if (arq.picosOnda) return Promise.resolve(arq.picosOnda);
    return new Promise(function (resolve) {
      (esperas[idArquivo] = esperas[idArquivo] || []).push(resolve);
      if (!naFilaOuFeito[idArquivo]) {
        naFilaOuFeito[idArquivo] = true;
        fila.push({ idArquivo: idArquivo });
        processarProximo();
      }
    });
  }

  chassi.bus.addEventListener("midia:adicionada", function (e) {
    if (e.detail && e.detail.idArquivo) analisar(e.detail.idArquivo);
  });
  chassi.bus.addEventListener("midia:removida", function (e) {
    if (e.detail && e.detail.idArquivo) delete naFilaOuFeito[e.detail.idArquivo];
  });

  // Desenha só o trecho sourceIn..sourceOut do clipe. Cada pixel agrega o
  // MÁXIMO de todos os pontos que cobre (amostrar um ponto só esconderia
  // transientes com zoom afastado). Pico em tom suave, corpo RMS mais forte;
  // a altura já vem em escala logarítmica do byte (0..255).
  function desenhar(canvas, clipe) {
    if (!canvas || !clipe) return;
    var g = canvas.getContext("2d");
    var w = canvas.width, h = canvas.height;
    g.clearRect(0, 0, w, h);
    var arq = arquivo(clipe.idArquivo);
    var mapa = arq && arq.picosOnda;
    if (!mapa || !mapa.picos || !mapa.picos.length) return; // sem onda real: nada
    var pps = mapa.pontosPorSegundo || PONTOS_POR_SEGUNDO;
    var inSeg = chassi.ticksParaSegundos(clipe.sourceInTicks);
    var outSeg = chassi.ticksParaSegundos(clipe.sourceOutTicks);
    if (!(outSeg > inSeg)) return;
    var total = mapa.picos.length;
    var meio = h / 2;
    for (var x = 0; x < w; x++) {
      var segIni = inSeg + (outSeg - inSeg) * (x / w);
      var segFim = inSeg + (outSeg - inSeg) * ((x + 1) / w);
      var iIni = Math.max(0, Math.floor(segIni * pps));
      var iFim = Math.min(total, Math.max(iIni + 1, Math.ceil(segFim * pps)));
      var pico = 0, rms = 0;
      for (var i = iIni; i < iFim; i++) {
        if (mapa.picos[i] > pico) pico = mapa.picos[i];
        if (mapa.rms && mapa.rms[i] > rms) rms = mapa.rms[i];
      }
      var altPico = Math.max(1, (pico / 255) * (h - 2));
      var altRms = Math.max(1, (rms / 255) * (h - 2));
      g.fillStyle = "rgba(255,255,255,.45)";
      g.fillRect(x, meio - altPico / 2, 1, altPico);
      g.fillStyle = "rgba(255,255,255,.9)";
      g.fillRect(x, meio - altRms / 2, 1, altRms);
    }
  }

  window.IlhaOndas = {
    analisar: analisar,
    desenhar: desenhar,
    PONTOS_POR_SEGUNDO: PONTOS_POR_SEGUNDO,
    _calcularMapaAcustico: calcularMapaAcustico,
    _linearParaByteLogaritmico: linearParaByteLogaritmico
  };
})();
