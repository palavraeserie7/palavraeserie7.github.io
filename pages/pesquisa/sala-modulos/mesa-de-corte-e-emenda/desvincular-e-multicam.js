// desvincular-e-multicam.js — Separar áudio do vídeo (J/L-Cuts) e
// sincronização multicâmera por envelope acústico.
// Refinado do nível elevado entregue (o código vinha cortado no fim e
// falava com campos que a Mesa não tem): sem módulos ES, falando com o
// chassi real (ticks, faixas video/narracao/musica) e com o mapa
// acústico real das ondas.js (RMS logarítmico, 200 pontos/s).
//
// Honesto sobre a arquitetura: a Mesa tem UMA faixa de vídeo magnética,
// sem clipes sobrepostos. Multicâmera aqui não empilha ângulos: alinha
// as câmaras pelo som, põe a câmara 1 na faixa (áudio dela na Narração)
// e as teclas 1–4 cortam na agulha trocando o ângulo do trecho seguinte.
// Sem grade 2×2 no monitor: ele mostra a câmara ativa do trecho.
(function () {
  "use strict";

  var chassi = window.IlhaChassi;
  if (!chassi) return;

  // Envelope RMS reduzido a 20 pontos/s (média de cada 10 pontos do mapa
  // de 200/s): precisão de 50 ms, correlação rápida mesmo em vídeos longos.
  var PONTOS_ENV = 20;

  function envelope(mapa) {
    if (!mapa || !mapa.rms || !mapa.rms.length) return null;
    var pps = mapa.pontosPorSegundo || 200;
    var passo = Math.max(1, Math.round(pps / PONTOS_ENV));
    var n = Math.floor(mapa.rms.length / passo);
    if (n < PONTOS_ENV) return null; // menos de 1 s de som: não sincroniza
    var env = new Float32Array(n);
    var soma = 0;
    for (var i = 0; i < n; i++) {
      var acc = 0;
      for (var j = 0; j < passo; j++) acc += mapa.rms[i * passo + j];
      env[i] = acc / passo;
      soma += env[i];
    }
    var media = soma / n;
    var energia = 0;
    for (var k = 0; k < n; k++) { env[k] -= media; energia += env[k] * env[k]; }
    if (energia <= 0) return null; // silêncio: nada para alinhar
    return env;
  }

  // Offset em segundos tal que tempoNaMestre = tempoNaCamara + offset.
  // Correlação cruzada normalizada do envelope, janela ±janelaSegundos.
  // Devolve null se não houver som comparável (nunca inventa alinhamento).
  function calcularOffsetSegundos(mapaMestre, mapaCamara, janelaSegundos) {
    var mestre = envelope(mapaMestre);
    var camara = envelope(mapaCamara);
    if (!mestre || !camara) return null;
    var janela = Math.round((janelaSegundos || 30) * PONTOS_ENV);
    var melhor = null, melhorScore = -Infinity;
    for (var lag = -janela; lag <= janela; lag++) {
      // camara[i] deve bater com mestre[i + lag]
      var ini = Math.max(0, -lag);
      var fim = Math.min(camara.length, mestre.length - lag);
      var n = fim - ini;
      if (n < PONTOS_ENV * 2) continue; // pelo menos 2 s de sobreposição
      var soma = 0, eM = 0, eC = 0;
      for (var i = ini; i < fim; i++) {
        var a = mestre[i + lag], b = camara[i];
        soma += a * b; eM += a * a; eC += b * b;
      }
      if (eM <= 0 || eC <= 0) continue;
      var score = soma / Math.sqrt(eM * eC);
      if (score > melhorScore) { melhorScore = score; melhor = lag; }
    }
    if (melhor === null || melhorScore < 0.3) return null; // sem confiança
    return { offsetSegundos: melhor / PONTOS_ENV, confianca: melhorScore };
  }

  // Dessincronia entre vídeo e áudio separados (indicador J/L-Cut):
  // 0 = colados como nasceram; positivo = áudio atrasado face à imagem.
  function dessincronia(clipeVideo, clipeAudio) {
    if (!clipeVideo || !clipeAudio) return null;
    var diffTicks = (clipeAudio.timelineStartTicks - clipeVideo.timelineStartTicks) -
                    (clipeAudio.sourceInTicks - clipeVideo.sourceInTicks);
    var fps = chassi.obterEstado().config.fps || 30;
    var frames = Math.round(chassi.ticksParaSegundos(diffTicks) * fps);
    return {
      dessincronizado: frames !== 0,
      segundos: chassi.ticksParaSegundos(diffTicks),
      frames: frames
    };
  }

  // Sincroniza 2–4 vídeos da bandeja: analisa as ondas, calcula o offset
  // de cada câmara contra a primeira e entrega ao chassi, que monta a
  // faixa. Devolve {cameras:[{nome, offsetSegundos, confianca}]} ou
  // lança Error com aviso claro.
  async function sincronizar(idsArquivos) {
    var estado = chassi.obterEstado();
    var ids = (idsArquivos || []).filter(function (id) {
      var a = estado.arquivos[id];
      return a && a.tipo === "video";
    }).slice(0, 4);
    if (ids.length < 2) {
      throw new Error("Carregue pelo menos 2 vídeos na bandeja para sincronizar multicâmera.");
    }
    if (!window.IlhaOndas) throw new Error("O ficheiro ondas.js não carregou; recarregue a página.");
    var mapas = [];
    for (var i = 0; i < ids.length; i++) {
      mapas.push(await window.IlhaOndas.analisar(ids[i]));
      if (!mapas[i]) {
        throw new Error("Não consegui ouvir o som de " +
          estado.arquivos[ids[i]].nome + " para sincronizar. Sem som comparável, não invento alinhamento.");
      }
    }
    var cameras = [{ idArquivo: ids[0], offsetTicks: 0 }];
    var relatorio = [{ nome: estado.arquivos[ids[0]].nome, offsetSegundos: 0, confianca: 1 }];
    for (var c = 1; c < ids.length; c++) {
      var r = calcularOffsetSegundos(mapas[0], mapas[c], 30);
      if (!r) {
        throw new Error("Não achei o mesmo som em " + estado.arquivos[ids[c]].nome +
          " dentro de ±30 s da primeira câmara. Confira se gravaram o mesmo momento.");
      }
      cameras.push({
        idArquivo: ids[c],
        offsetTicks: chassi.segundosParaTicks(r.offsetSegundos)
      });
      relatorio.push({
        nome: estado.arquivos[ids[c]].nome,
        offsetSegundos: r.offsetSegundos,
        confianca: r.confianca
      });
    }
    if (!chassi.sincronizarMulticam(cameras)) {
      throw new Error("As câmaras não têm trecho comum depois de alinhadas.");
    }
    return { cameras: relatorio };
  }

  window.IlhaDesvincularMulticam = {
    desvincular: function (idClip) { return chassi.desvincularAudio(idClip); },
    dessincronia: dessincronia,
    sincronizar: sincronizar,
    cortarCamera: function (numero) { return chassi.cortarMulticam(numero); },
    _calcularOffsetSegundos: calcularOffsetSegundos,
    _envelope: envelope
  };
})();
