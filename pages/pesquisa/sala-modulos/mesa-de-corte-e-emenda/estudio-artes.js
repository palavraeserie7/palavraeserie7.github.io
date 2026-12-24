(function () {
  "use strict";
  // Estúdio de Capas & Gravuras — refinado do módulo entregue (vinha
  // cortado a meio do shader e em módulo ES; a página usa scripts
  // clássicos). Rigor mantido: presets editoriais, gravura Sobel +
  // hachuras por luminância na GPU (WebGL2), xilogravura, pergaminho,
  // PB cinematográfico, título/subtítulo com quebra de linha, zoom e
  // arrastar para enquadrar, Ctrl+V só dentro do modal, enviar PNG
  // para a bandeja da Ilha ou baixar em alta resolução. Sem WebGL2,
  // aproximação 2D declarada na interface.
  // Extras da versão completa dela, incorporados: preset impresso
  // 6x9" 1875x2775, fontes editoriais (Cinzel/Cormorant/Montserrat,
  // URL do Google Fonts corrigida — a dela era só o domínio),
  // autor/selo, moldura editorial, guias de corte só na prévia
  // (nunca no PNG exportado) e PNG com pHYs de 300 DPI real.
  // MotorEstudioPro (vinha cortado a meio do conta-gotas; só o nível
  // elevado): câmera 2D — rotação, espelhar, preencher/caber inteiro
  // (cover/contain), fundo desfocado, ímã de centro e zoom na roda
  // do rato sobre o cursor; cor seletiva com conta-gotas (roupa/
  // cabelo) na GPU; pincel liquify com desfazer; estilo halftone.
  // Cada ajuste redesenha a prévia na hora, antes de enviar/baixar.
  // Formatos e máscaras (só o nível elevado do que ele trouxe):
  // banner YouTube com área segura só na prévia, panfletos/cartaz/
  // convite em cm a 300 DPI, quadro que segue a imagem (sem
  // letterbox forçado: a saída tem a proporção da imagem cortada)
  // e quadro personalizado digitado. Máscaras de forma (círculo,
  // oval, coração, estrela, losango, hexágono, cantos arredondados)
  // com tamanho e borda: fora da forma fica transparente no PNG e
  // na bandeja (xadrez na prévia), não um quadro escuro.
  // Alças de transformação/corte: bordas arrastam e cortam a imagem
  // (fração da fonte, vale na prévia e no PNG exportado — a parte
  // cortada só aparece como fantasma esbatido enquanto a ferramenta
  // está ligada), cantos arrastam e fazem zoom. Geometria segue a
  // rotação/espelho da câmera, não um retângulo solto no ecrã.
  // Dimensões impressas: cm a 300 DPI (cm × 300 / 2,54), conferidas:
  // A5 14,8×21 -> 1748×2480; A6 10,5×14,8 -> 1240×1748;
  // A2 42×59,4 -> 4961×7016; convite 10×15 -> 1181×1772.
  var PRESETS = {
    "1920x1080": { nome: "YouTube / Cena Vídeo (16:9 - 1920×1080)", w: 1920, h: 1080 },
    "imagem": { nome: "Quadro da imagem — sem sobra (segue a imagem)", w: 1920, h: 1080, segueImagem: true },
    "personalizado": { nome: "Personalizado — digitar largura × altura", w: 1920, h: 1080, personalizado: true },
    "2560x1440": { nome: "Capa do YouTube / Banner (2560×1440)", w: 2560, h: 1440, safeBanner: true },
    "1080x1920": { nome: "Reels / Shorts (9:16 - 1080×1920)", w: 1080, h: 1920 },
    "1080x1350": { nome: "Feed Instagram / Facebook (4:5 - 1080×1350)", w: 1080, h: 1350 },
    "1080x1080": { nome: "Quadrado / Perfil / Post (1:1 - 1080×1080)", w: 1080, h: 1080 },
    "1600x2560": { nome: "Capa Livro E-book / Amazon KDP (1600×2560)", w: 1600, h: 2560 },
    "1875x2775": { nome: "Capa Livro Impresso 6×9\" 300DPI (1875×2775)", w: 1875, h: 2775 },
    "2400x3200": { nome: "Gravura Editorial / Quadro (2400×3200)", w: 2400, h: 3200 },
    "1748x2480": { nome: "Panfleto A5 (14,8 × 21 cm - 1748×2480)", w: 1748, h: 2480 },
    "1240x1748": { nome: "Panfleto A6 (10,5 × 14,8 cm - 1240×1748)", w: 1240, h: 1748 },
    "4961x7016": { nome: "Cartaz A2 (42 × 59,4 cm - 4961×7016)", w: 4961, h: 7016 },
    "1181x1772": { nome: "Convite (10 × 15 cm - 1181×1772)", w: 1181, h: 1772 }
  };
  var FONTES = {
    "Cinzel": "'Cinzel', Georgia, 'Times New Roman', serif",
    "Cormorant Garamond": "'Cormorant Garamond', Georgia, serif",
    "Montserrat": "'Montserrat', system-ui, sans-serif"
  };
  function carregarFontes() {
    if (document.getElementById("ea-google-fonts")) return;
    var link = document.createElement("link");
    link.id = "ea-google-fonts"; link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700" +
      "&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400" +
      "&family=Montserrat:wght@400;700&display=swap";
    document.head.appendChild(link);
  }
  // PNG 300 DPI de verdade: bloco pHYs (11811 px/m = 300/0,0254)
  // inserido logo após o IHDR, com CRC32 próprio. Dimensões não mudam.
  var TABELA_CRC = null;
  function crc32(bytes) {
    if (!TABELA_CRC) {
      TABELA_CRC = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        TABELA_CRC[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++)
      crc = TABELA_CRC[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function pngCom300Dpi(blob, cb) {
    if (!blob || !blob.arrayBuffer) { cb(blob); return; }
    blob.arrayBuffer().then(function (buf) {
      try {
        var u8 = new Uint8Array(buf);
        // Assinatura PNG (8) + IHDR (4 len + 4 tipo + 13 dados + 4 crc)
        if (u8.length < 33 || u8[0] !== 0x89 || u8[1] !== 0x50) { cb(blob); return; }
        var ppm = Math.round(300 / 0.0254); // 11811
        var dados = new Uint8Array(9);
        var dv = new DataView(dados.buffer);
        dv.setUint32(0, ppm); dv.setUint32(4, ppm); dados[8] = 1; // unidade: metro
        var tipoEDados = new Uint8Array(4 + 9);
        tipoEDados.set([0x70, 0x48, 0x59, 0x73], 0); // "pHYs"
        tipoEDados.set(dados, 4);
        var bloco = new Uint8Array(4 + 4 + 9 + 4);
        var bv = new DataView(bloco.buffer);
        bv.setUint32(0, 9); bloco.set(tipoEDados, 4);
        bv.setUint32(17, crc32(tipoEDados));
        var saida = new Uint8Array(u8.length + bloco.length);
        saida.set(u8.subarray(0, 33), 0);
        saida.set(bloco, 33);
        saida.set(u8.subarray(33), 33 + bloco.length);
        cb(new Blob([saida], { type: "image/png" }));
      } catch (e) { cb(blob); }
    }, function () { cb(blob); });
  }
  function criar(onEnviarParaBandeja) {
    carregarFontes();
    var aberto = false, imagem = null, zoom = 1, offX = 0, offY = 0;
    var arrastando = false, inicioX = 0, inicioY = 0, baseOffX = 0, baseOffY = 0;
    // Câmera 2D + ferramentas do MotorEstudioPro.
    var rotacao = 0, espelhar = false, modoAjuste = "cover", fundoBlur = true;
    var imaX = false, imaY = false, ferramenta = "mover";
    var corSel = { ativo: false, alvo: 0, tol: 35, deslocar: 0, sat: 0, luz: 0 };
    var historico = [], liqUltimo = null;
    // Corte por alças: frações da imagem-fonte retiradas de cada lado.
    var corte = { topo: 0, base: 0, esquerda: 0, direita: 0 };
    var alcaArrastada = null, alcaDist0 = 0, alcaZoom0 = 1;
    // Máscara de forma: raio em % do lado menor, escala em % do
    // retângulo da imagem visível, borda opcional sobre a forma.
    var mascara = { forma: "retangulo", raio: 0, escala: 1,
                    borda: false, corBorda: "#fbbf24", espessura: 6 };
    // Buffer editável no tamanho natural: o liquify mexe aqui e a
    // câmera desenha daqui, sem perder qualidade ao enquadrar.
    var bufferImg = document.createElement("canvas");
    var bufctx = bufferImg.getContext("2d", { willReadFrequently: true });
    var modal = document.createElement("div");
    modal.id = "modal-estudio-artes";
    modal.style.cssText = "display:none;position:fixed;inset:0;z-index:9999;background:rgba(9,9,11,.94);color:#f4f4f5;font-family:system-ui,sans-serif";
    var opcoes = Object.keys(PRESETS).map(function (k) {
      return '<option value="' + k + '">' + PRESETS[k].nome + "</option>";
    }).join("");
    modal.innerHTML =
      '<div style="width:360px;max-width:92vw;background:#18181b;border-right:1px solid #27272a;padding:18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;box-sizing:border-box">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0;color:#fbbf24;font-size:16px">Estúdio de Capas &amp; Gravuras</h3>' +
      '<button id="ea-fechar" style="background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;padding:4px 10px;cursor:pointer">✕</button></div>' +
      '<div style="border:1px dashed #fbbf24;background:#27272a;padding:8px;border-radius:6px;font-size:12px;color:#fde68a;text-align:center">Cole com <strong>Ctrl + V</strong> ou carregue uma imagem abaixo</div>' +
      '<input type="file" id="ea-arquivo" accept="image/*" style="font-size:12px;color:#a1a1aa">' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">FORMATO DE SAÍDA</label>' +
      '<select id="ea-preset" style="width:100%;padding:8px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px">' + opcoes + "</select>" +
      '<div id="ea-formato-info" style="font-size:11px;color:#fde68a;margin-top:4px"></div>' +
      '<div id="ea-personalizado" style="display:none;gap:8px;margin-top:6px">' +
      '<div style="flex:1"><label style="font-size:11px;color:#a1a1aa;font-weight:600">LARGURA (px)</label>' +
      '<input type="number" id="ea-largura" min="16" max="8000" step="1" value="1920" style="width:100%;padding:7px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:3px;box-sizing:border-box"></div>' +
      '<div style="flex:1"><label style="font-size:11px;color:#a1a1aa;font-weight:600">ALTURA (px)</label>' +
      '<input type="number" id="ea-altura" min="16" max="8000" step="1" value="1080" style="width:100%;padding:7px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:3px;box-sizing:border-box"></div></div>' +
      '<div style="font-size:11px;color:#a1a1aa;margin-top:4px">Quadro da imagem: a saída segue a proporção da imagem já cortada, sem faixas vazias (letterbox) nem corte forçado.</div></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">ESTILO ARTÍSTICO</label>' +
      '<select id="ea-estilo" style="width:100%;padding:8px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px">' +
      '<option value="0">Original (Alta Nitidez)</option>' +
      '<option value="1">Gravura Clássica (Bico de Pena + Sobel)</option>' +
      '<option value="2">Xilogravura Editorial (Alto Contraste)</option>' +
      '<option value="3">Pergaminho / Sépia Envelhecido</option>' +
      '<option value="4">Preto &amp; Branco Cinematográfico</option>' +
      '<option value="5">Halftone (Pontos de Jornal)</option></select>' +
      '<div id="ea-nota-gl" style="font-size:11px;color:#a1a1aa;margin-top:4px"></div></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">INTENSIDADE DO TRAÇO / CONTRASTE</label>' +
      '<input type="range" id="ea-intensidade" min="0.5" max="2" step="0.05" value="1.15" style="width:100%;accent-color:#fbbf24"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">ZOOM (<span id="ea-zoom-txt">100%</span>)</label>' +
      '<input type="range" id="ea-zoom" min="0.1" max="4" step="0.05" value="1" style="width:100%;accent-color:#fbbf24">' +
      '<button id="ea-centralizar" style="width:100%;margin-top:4px;padding:6px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer;font-size:12px">Ajustar Enquadramento</button>' +
      '<div style="font-size:11px;color:#a1a1aa;margin-top:4px">Roda do rato sobre a imagem: zoom onde o cursor está. Arrastar perto do centro: ímã alinha.</div></div>' +
      '<details style="border:1px solid #27272a;border-radius:6px;padding:8px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:#fbbf24">CÂMERA — rotação, espelho, caber inteiro</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">ENQUADRAMENTO</label>' +
      '<select id="ea-modo" style="width:100%;padding:7px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:3px">' +
      '<option value="cover">Preencher (corta o excesso)</option>' +
      '<option value="contain">Caber inteiro (sem cortar)</option></select></div>' +
      '<label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-size:12px"><input type="checkbox" id="ea-blur" checked style="accent-color:#fbbf24"> Fundo desfocado quando sobra espaço</label>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">ROTAÇÃO (<span id="ea-rot-txt">0°</span>)</label>' +
      '<input type="range" id="ea-rot" min="-45" max="45" step="0.5" value="0" style="width:100%;accent-color:#fbbf24"></div>' +
      '<label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-size:12px"><input type="checkbox" id="ea-espelho" style="accent-color:#fbbf24"> Espelhar horizontal</label>' +
      '</div></details>' +
      '<details style="border:1px solid #27272a;border-radius:6px;padding:8px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:#fbbf24">CORTAR — alças nas bordas da imagem</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' +
      '<button id="ea-cortar" style="padding:7px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer;font-size:12px">Ligar alças de corte (arrastar nas bordas)</button>' +
      '<div style="font-size:11px;color:#a1a1aa">Barras nas bordas cortam esse lado; bolinhas nos cantos fazem zoom. A parte cortada fica esbatida só na prévia — no PNG e na bandeja ela sai de verdade. Para ver as bordas todas, usa Caber inteiro na Câmera.</div>' +
      '<div id="ea-corte-txt" style="font-size:11px;color:#fde68a">Sem corte.</div>' +
      '<button id="ea-corte-repor" style="padding:7px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer;font-size:12px">Repor corte (imagem inteira)</button>' +
      '</div></details>' +
      '<details style="border:1px solid #27272a;border-radius:6px;padding:8px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:#fbbf24">MÁSCARA — forma do quadro</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">FORMA</label>' +
      '<select id="ea-mascara-forma" style="width:100%;padding:7px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:3px">' +
      '<option value="retangulo">Retângulo (sem máscara)</option>' +
      '<option value="circulo">Círculo</option>' +
      '<option value="oval">Oval</option>' +
      '<option value="coracao">Coração</option>' +
      '<option value="estrela">Estrela</option>' +
      '<option value="losango">Losango</option>' +
      '<option value="hexagono">Hexágono</option></select></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">TAMANHO DA FORMA (<span id="ea-mascara-escala-txt">100%</span>)</label>' +
      '<input type="range" id="ea-mascara-escala" min="30" max="100" step="1" value="100" style="width:100%;accent-color:#fbbf24"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">CANTOS ARREDONDADOS — só retângulo (<span id="ea-mascara-raio-txt">0%</span>)</label>' +
      '<input type="range" id="ea-mascara-raio" min="0" max="50" step="1" value="0" style="width:100%;accent-color:#fbbf24"></div>' +
      '<label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-size:12px"><input type="checkbox" id="ea-mascara-borda" style="accent-color:#fbbf24"> Borda na forma</label>' +
      '<div style="display:flex;gap:8px;align-items:end"><div style="flex:1"><label style="font-size:11px;color:#a1a1aa;font-weight:600">COR DA BORDA</label>' +
      '<input type="color" id="ea-mascara-cor" value="#fbbf24" style="width:100%;height:34px;padding:2px;background:#09090b;border:1px solid #3f3f46;border-radius:6px;margin-top:3px;box-sizing:border-box"></div>' +
      '<div style="flex:2"><label style="font-size:11px;color:#a1a1aa;font-weight:600">ESPESSURA DA BORDA</label>' +
      '<input type="range" id="ea-mascara-espessura" min="1" max="40" step="1" value="6" style="width:100%;accent-color:#fbbf24"></div></div>' +
      '<div style="font-size:11px;color:#a1a1aa">Fora da forma fica transparente no PNG e na bandeja — na prévia aparece o xadrez. Título e moldura fora da forma também saem. Para foto de perfil, usa Quadrado + Círculo.</div>' +
      '</div></details>' +
      '<details style="border:1px solid #27272a;border-radius:6px;padding:8px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:#fbbf24">COR SELETIVA — roupa, cabelo</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' +
      '<button id="ea-contagotas" style="padding:7px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer;font-size:12px">Conta-gotas: clicar na cor da imagem</button>' +
      '<label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-size:12px"><input type="checkbox" id="ea-cor-ativo" style="accent-color:#fbbf24"> Ligar cor seletiva</label>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">TOLERÂNCIA</label><input type="range" id="ea-cor-tol" min="5" max="90" step="1" value="35" style="width:100%;accent-color:#fbbf24"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">MUDAR A COR (matiz)</label><input type="range" id="ea-cor-deslocar" min="-180" max="180" step="1" value="0" style="width:100%;accent-color:#fbbf24"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">SATURAÇÃO DESSA COR</label><input type="range" id="ea-cor-sat" min="-100" max="100" step="1" value="0" style="width:100%;accent-color:#fbbf24"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">LUZ DESSA COR</label><input type="range" id="ea-cor-luz" min="-100" max="100" step="1" value="0" style="width:100%;accent-color:#fbbf24"></div>' +
      '</div></details>' +
      '<details style="border:1px solid #27272a;border-radius:6px;padding:8px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:#fbbf24">LIQUIFY — empurrar a imagem</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">' +
      '<button id="ea-liquify" style="padding:7px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer;font-size:12px">Ligar pincel liquify (arrastar na imagem)</button>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">TAMANHO DO PINCEL</label><input type="range" id="ea-liq-raio" min="15" max="220" step="1" value="60" style="width:100%;accent-color:#fbbf24"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">FORÇA</label><input type="range" id="ea-liq-forca" min="0.1" max="0.9" step="0.05" value="0.45" style="width:100%;accent-color:#fbbf24"></div>' +
      '<button id="ea-desfazer" style="padding:7px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer;font-size:12px">Desfazer liquify</button>' +
      '</div></details>' +
      '<hr style="border:none;border-top:1px solid #27272a;margin:4px 0">' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">TÍTULO PRINCIPAL</label>' +
      '<input type="text" id="ea-titulo" placeholder="Ex: SALMO 21" style="width:100%;padding:8px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px;box-sizing:border-box"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">SUBTÍTULO / VERSÍCULO</label>' +
      '<input type="text" id="ea-subtitulo" placeholder="Ex: Um convite à vida devocional" style="width:100%;padding:8px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px;box-sizing:border-box"></div>' +
      '<div style="display:flex;gap:8px"><div style="flex:1"><label style="font-size:11px;color:#a1a1aa;font-weight:600">AUTOR / SELO</label>' +
      '<input type="text" id="ea-autor" placeholder="Ex: ADILSON" style="width:100%;padding:8px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px;box-sizing:border-box"></div>' +
      '<div style="flex:1"><label style="font-size:11px;color:#a1a1aa;font-weight:600">TIPOGRAFIA</label>' +
      '<select id="ea-fonte" style="width:100%;padding:7px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px">' +
      '<option value="Cinzel">Clássica (Cinzel)</option>' +
      '<option value="Cormorant Garamond">Literária (Garamond)</option>' +
      '<option value="Montserrat">Moderna (Montserrat)</option></select></div></div>' +
      '<div style="display:flex;gap:8px"><div style="flex:1"><label style="font-size:11px;color:#a1a1aa;font-weight:600">POSIÇÃO</label>' +
      '<select id="ea-pos" style="width:100%;padding:7px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px">' +
      '<option value="bottom">Rodapé</option><option value="center">Centro</option><option value="top">Topo</option></select></div>' +
      '<div style="flex:1"><label style="font-size:11px;color:#a1a1aa;font-weight:600">COR TEXTO</label>' +
      '<select id="ea-cor" style="width:100%;padding:7px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px">' +
      '<option value="#ffffff">Branco Puro</option><option value="#fbbf24">Dourado</option><option value="#18181b">Tinta Preta</option></select></div></div>' +
      '<div style="display:flex;gap:12px;font-size:12px;color:#d4d4d8">' +
      '<label style="display:flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" id="ea-moldura" checked style="accent-color:#fbbf24"> Moldura Editorial</label>' +
      '<label style="display:flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" id="ea-guias" checked style="accent-color:#fbbf24"> Guias de Corte</label></div>' +
      '<div id="ea-status" style="font-size:12px;color:#fde68a;min-height:16px"></div>' +
      '<button id="ea-enviar" style="padding:11px;background:#fbbf24;color:#18181b;font-weight:700;border:none;border-radius:6px;cursor:pointer">+ Enviar Arte para a Bandeja da Ilha</button>' +
      '<button id="ea-baixar" style="padding:9px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer">Baixar PNG Real 300 DPI</button></div>' +
      '<div style="flex:1;display:flex;align-items:center;justify-content:center;padding:24px;min-width:0">' +
      '<canvas id="ea-canvas" width="1920" height="1080" style="max-width:100%;max-height:100%;box-shadow:0 20px 50px rgba(0,0,0,.85);cursor:grab;background-color:#18181b;background-image:repeating-conic-gradient(#27272a 0% 25%,#18181b 0% 50%);background-size:24px 24px"></canvas></div>';
    document.body.appendChild(modal);
    function q(id) { return modal.querySelector(id); }
    var canvas = q("#ea-canvas"), ctx = canvas.getContext("2d");
    var base = document.createElement("canvas"), bctx = base.getContext("2d");
    var glCanvas = document.createElement("canvas");
    var gl = null, prog = null, tex = null, uni = {};
    try { gl = glCanvas.getContext("webgl2", { preserveDrawingBuffer: true }); } catch (e) { gl = null; }
    if (gl) {
      var vs = "#version 300 es\nin vec2 a_pos;in vec2 a_uv;out vec2 v_uv;void main(){gl_Position=vec4(a_pos,0.,1.);v_uv=a_uv;}";
      var fs = "#version 300 es\nprecision highp float;uniform sampler2D u_tex;uniform vec2 u_res;uniform int u_estilo;uniform float u_int;" +
        "uniform vec4 u_corSel;uniform vec2 u_corSel2;in vec2 v_uv;out vec4 o;" +
        "float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}" +
        "vec3 rgbHsl(vec3 c){float mx=max(max(c.r,c.g),c.b),mn=min(min(c.r,c.g),c.b),d=mx-mn,l=(mx+mn)*.5;" +
        "if(d<1e-5)return vec3(0.,0.,l);float s=l>.5?d/(2.-mx-mn):d/(mx+mn);float h;" +
        "if(mx==c.r)h=mod((c.g-c.b)/d,6.);else if(mx==c.g)h=(c.b-c.r)/d+2.;else h=(c.r-c.g)/d+4.;" +
        "return vec3(h*60.,s,l);}" +
        "vec3 hslRgb(vec3 hsl){float h=mod(hsl.x,360.)/60.,s=clamp(hsl.y,0.,1.),l=clamp(hsl.z,0.,1.);" +
        "float c=(1.-abs(2.*l-1.))*s,x=c*(1.-abs(mod(h,2.)-1.)),m=l-c*.5;vec3 v;" +
        "if(h<1.)v=vec3(c,x,0.);else if(h<2.)v=vec3(x,c,0.);else if(h<3.)v=vec3(0.,c,x);" +
        "else if(h<4.)v=vec3(0.,x,c);else if(h<5.)v=vec3(x,0.,c);else v=vec3(c,0.,x);return v+m;}" +
        "void main(){vec2 px=1./u_res;vec4 t=texture(u_tex,v_uv);vec3 cor=(t.rgb-.5)*u_int+.5;" +
        "if(u_corSel.x>.5){vec3 hsl=rgbHsl(clamp(cor,0.,1.));float dh=abs(mod(hsl.x-u_corSel.y+540.,360.)-180.);" +
        "float peso=smoothstep(u_corSel.z,u_corSel.z*.35,dh)*smoothstep(.04,.16,hsl.y);" +
        "vec3 novo=hslRgb(vec3(hsl.x+u_corSel.w,hsl.y*(1.+u_corSel2.x),hsl.z+u_corSel2.y));" +
        "cor=mix(cor,novo,peso);}" +
        "float lum=clamp(luma(cor),0.,1.);" +
        "if(u_estilo==0){o=vec4(clamp(cor,0.,1.),t.a);return;}" +
        "if(u_estilo==5){vec2 cel=vec2(9.);vec2 g=fract(v_uv*u_res/cel)-.5;" +
        "float raio=sqrt(1.-lum)*.62;float ponto=smoothstep(raio,raio-.14,length(g));" +
        "o=vec4(vec3(mix(.95,.08,ponto)),t.a);return;}" +
        "float tl=luma(texture(u_tex,v_uv+vec2(-px.x,-px.y)).rgb),tc=luma(texture(u_tex,v_uv+vec2(0.,-px.y)).rgb),tr=luma(texture(u_tex,v_uv+vec2(px.x,-px.y)).rgb);" +
        "float ml=luma(texture(u_tex,v_uv+vec2(-px.x,0.)).rgb),mr=luma(texture(u_tex,v_uv+vec2(px.x,0.)).rgb);" +
        "float bl=luma(texture(u_tex,v_uv+vec2(-px.x,px.y)).rgb),bc=luma(texture(u_tex,v_uv+vec2(0.,px.y)).rgb),br=luma(texture(u_tex,v_uv+vec2(px.x,px.y)).rgb);" +
        "float gx=-tl-2.*ml-bl+tr+2.*mr+br;float gy=-tl-2.*tc-tr+bl+2.*bc+br;float borda=clamp(length(vec2(gx,gy))*1.6,0.,1.);" +
        "vec2 p=v_uv*u_res;float h1=step(.5,fract((p.x+p.y)/7.));float h2=step(.5,fract((p.x-p.y)/7.));" +
        "if(u_estilo==1){float papel=.94;float tinta=papel-borda*.85;if(lum<.72)tinta=min(tinta,mix(papel,.25,h1*(.72-lum)*1.4));if(lum<.45)tinta=min(tinta,mix(papel,.12,h2*(.45-lum)*1.8));o=vec4(vec3(clamp(tinta,0.,1.)),t.a);}" +
        "else if(u_estilo==2){float v=step(.5,lum-borda*.35);o=vec4(vec3(mix(.06,.96,v)),t.a);}" +
        "else if(u_estilo==3){vec3 sep=vec3(lum*1.07,lum*.88,lum*.62);sep*=1.-borda*.35;float vig=smoothstep(.95,.35,length(v_uv-.5));o=vec4(clamp(sep*mix(.72,1.,vig),0.,1.),t.a);}" +
        "else{float v=clamp((lum-.5)*1.25+.5,0.,1.);o=vec4(vec3(v),t.a);}}";
      function shader(tipo, fonte) {
        var s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      }
      var sv = shader(gl.VERTEX_SHADER, vs), sf = shader(gl.FRAGMENT_SHADER, fs);
      if (sv && sf) {
        prog = gl.createProgram(); gl.attachShader(prog, sv); gl.attachShader(prog, sf);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
      }
      if (prog) {
        gl.useProgram(prog);
        var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,0,1, 1,-1,1,1, -1,1,0,0, 1,1,1,0]), gl.STATIC_DRAW);
        [["a_pos", 0], ["a_uv", 8]].forEach(function (par) {
          var loc = gl.getAttribLocation(prog, par[0]);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 16, par[1]);
        });
        tex = gl.createTexture();
        ["u_tex", "u_res", "u_estilo", "u_int", "u_corSel", "u_corSel2"].forEach(function (n) { uni[n] = gl.getUniformLocation(prog, n); });
      } else gl = null;
    }
    q("#ea-nota-gl").textContent = gl ? "Estilos e cor seletiva na GPU (WebGL2)." :
      "Sem WebGL2 neste navegador: estilos em aproximação 2D e cor seletiva não aplica.";
    function preset() {
      var chave = q("#ea-preset").value;
      var baseP = PRESETS[chave] || PRESETS["1920x1080"];
      if (baseP.segueImagem && imagem) {
        // Quadro personalizado pela imagem: saída no tamanho da
        // imagem já cortada pelas alças — sem letterbox forçado.
        var bw = bufferImg.width || imagem.naturalWidth;
        var bh = bufferImg.height || imagem.naturalHeight;
        var fw = Math.max(0.05, 1 - corte.esquerda - corte.direita);
        var fh = Math.max(0.05, 1 - corte.topo - corte.base);
        return { nome: baseP.nome, chave: chave, segueImagem: true,
                 w: Math.max(16, Math.round(bw * fw)),
                 h: Math.max(16, Math.round(bh * fh)) };
      }
      if (baseP.personalizado) {
        return { nome: baseP.nome, chave: chave, personalizado: true,
                 w: limitar(Math.round(parseFloat(q("#ea-largura").value) || 1920), 16, 8000),
                 h: limitar(Math.round(parseFloat(q("#ea-altura").value) || 1080), 16, 8000) };
      }
      return { nome: baseP.nome, chave: chave, w: baseP.w, h: baseP.h,
               safeBanner: !!baseP.safeBanner,
               segueImagem: !!baseP.segueImagem };
    }
    function atualizarInfoFormato(p) {
      q("#ea-personalizado").style.display = p.personalizado ? "flex" : "none";
      function cm(px) { return (px * 2.54 / 300).toFixed(1).replace(".", ","); }
      var t = p.w + "×" + p.h + " px · " + cm(p.w) + " × " + cm(p.h) + " cm a 300 DPI";
      if (p.segueImagem)
        t = (imagem ? "Segue a imagem: " : "Carrega uma imagem e o quadro segue ela: ") + t;
      if (p.safeBanner) t += " · área segura do banner no centro (só prévia)";
      if (p.w * p.h > 20000000) t += " · formato grande, pode demorar a desenhar";
      var el = q("#ea-formato-info");
      if (el.textContent !== t) el.textContent = t;
    }
    function status(t) { q("#ea-status").textContent = t || ""; }
    function quebrar(texto, maxLargura) {
      var palavras = String(texto || "").split(/\s+/).filter(Boolean), linhas = [], atual = "";
      palavras.forEach(function (p) {
        var teste = atual ? atual + " " + p : p;
        if (ctx.measureText(teste).width > maxLargura && atual) { linhas.push(atual); atual = p; }
        else atual = teste;
      });
      if (atual) linhas.push(atual);
      return linhas;
    }
    function desenharTexto(w, h) {
      var titulo = q("#ea-titulo").value.trim(), sub = q("#ea-subtitulo").value.trim();
      var autor = q("#ea-autor").value.trim();
      if (!titulo && !sub && !autor) return;
      var fonte = FONTES[q("#ea-fonte").value] || FONTES.Cinzel;
      var cor = q("#ea-cor").value, pos = q("#ea-pos").value;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      var tamT = Math.round(w * 0.055), tamS = Math.round(w * 0.028);
      ctx.font = "700 " + tamT + "px " + fonte;
      var linhasT = titulo ? quebrar(titulo.toUpperCase(), w * 0.86) : [];
      ctx.font = "400 " + tamS + "px " + fonte;
      var linhasS = sub ? quebrar(sub, w * 0.8) : [];
      var tamA = Math.round(w * 0.022);
      var altT = linhasT.length * tamT * 1.18, altS = linhasS.length * tamS * 1.3;
      var total = altT + (linhasS.length ? altS + tamS * 0.7 : 0) +
        (autor ? tamA * 1.3 + tamS * 0.9 : 0);
      var y = pos === "top" ? h * 0.08 + total / 2 :
              pos === "center" ? h / 2 : h * 0.92 - total / 2;
      // Véu suave atrás do texto para ler sobre qualquer imagem.
      var grad = ctx.createLinearGradient(0, y - total / 2 - tamT * 0.6, 0, y + total / 2 + tamT * 0.6);
      grad.addColorStop(0, "rgba(0,0,0,0)"); grad.addColorStop(0.5, "rgba(0,0,0,0.45)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, y - total / 2 - tamT * 0.6, w, total + tamT * 1.2);
      ctx.fillStyle = cor;
      ctx.shadowColor = "rgba(0,0,0,0.65)"; ctx.shadowBlur = Math.max(4, w * 0.006);
      ctx.shadowOffsetY = Math.max(2, w * 0.002);
      var cy = y - total / 2;
      ctx.font = "700 " + tamT + "px " + fonte;
      linhasT.forEach(function (l) { ctx.fillText(l, w / 2, cy + tamT * 0.59); cy += tamT * 1.18; });
      if (linhasS.length) {
        cy += tamS * 0.7;
        ctx.font = "400 " + tamS + "px " + fonte;
        linhasS.forEach(function (l) { ctx.fillText(l, w / 2, cy + tamS * 0.65); cy += tamS * 1.3; });
      }
      if (autor) {
        cy += tamS * 0.9;
        ctx.font = "700 " + tamA + "px " + fonte;
        try { ctx.letterSpacing = Math.round(tamA * 0.35) + "px"; } catch (e) {}
        ctx.fillText(autor.toUpperCase(), w / 2, cy + tamA * 0.65);
        try { ctx.letterSpacing = "0px"; } catch (e) {}
      }
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    }
    function desenharMoldura(w, h) {
      if (!q("#ea-moldura").checked) return;
      var m = Math.round(Math.min(w, h) * 0.035);
      ctx.save();
      ctx.strokeStyle = q("#ea-cor").value; ctx.globalAlpha = 0.9;
      ctx.lineWidth = Math.max(2, Math.round(Math.min(w, h) * 0.004));
      ctx.strokeRect(m, m, w - 2 * m, h - 2 * m);
      ctx.lineWidth = Math.max(1, Math.round(Math.min(w, h) * 0.0015));
      var m2 = m + Math.round(Math.min(w, h) * 0.012);
      ctx.strokeRect(m2, m2, w - 2 * m2, h - 2 * m2);
      ctx.restore();
    }
    function desenharGuias(w, h) {
      // Só prévia: margem de segurança/corte, nunca vai no PNG.
      if (!q("#ea-guias").checked) return;
      var mx = Math.round(w * 0.06), my = Math.round(h * 0.06);
      ctx.save();
      ctx.strokeStyle = "rgba(251,191,36,0.85)"; ctx.lineWidth = 2;
      ctx.setLineDash([14, 10]);
      ctx.strokeRect(mx, my, w - 2 * mx, h - 2 * my);
      ctx.beginPath();
      ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
      ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
      ctx.stroke();
      if (preset().safeBanner) {
        // Área segura do banner YouTube (1235×338 no centro):
        // texto/logo aqui dentro aparecem em todo o ecrã. Só prévia.
        var sw = 1235, sh = 338;
        ctx.setLineDash([]);
        ctx.strokeStyle = "rgba(74,222,128,0.95)"; ctx.lineWidth = 3;
        ctx.strokeRect((w - sw) / 2, (h - sh) / 2, sw, sh);
        ctx.fillStyle = "rgba(74,222,128,0.95)";
        ctx.font = "700 34px system-ui, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "bottom";
        ctx.fillText("ÁREA SEGURA — texto e logo aqui dentro",
                     w / 2, (h - sh) / 2 - 14);
      }
      ctx.restore();
    }
    function metricas(p) {
      var bw = bufferImg.width || imagem.naturalWidth;
      var bh = bufferImg.height || imagem.naturalHeight;
      if (p.segueImagem) {
        // O retângulo cortado enche o quadro exato (zoom 100%):
        // escala pelo corte, centro deslocado para o corte ficar
        // centrado no quadro. Sem sobra, sem corte forçado.
        var fw = Math.max(0.05, 1 - corte.esquerda - corte.direita);
        var fh = Math.max(0.05, 1 - corte.topo - corte.base);
        var escI = (p.w / (bw * fw)) * zoom;
        return { esc: escI, w: bw * escI, h: bh * escI,
                 cx: p.w / 2 + offX - bw * escI * (corte.esquerda + fw / 2 - 0.5),
                 cy: p.h / 2 + offY - bh * escI * (corte.topo + fh / 2 - 0.5),
                 bw: bw, bh: bh };
      }
      var baseEsc = modoAjuste === "contain" ?
        Math.min(p.w / bw, p.h / bh) : Math.max(p.w / bw, p.h / bh);
      var esc = baseEsc * zoom;
      return { esc: esc, w: bw * esc, h: bh * esc,
               cx: p.w / 2 + offX, cy: p.h / 2 + offY, bw: bw, bh: bh };
    }
    function retanguloCorte(m) {
      // Retângulo que sobra, em frações e em pixels da fonte/ecrã.
      var fx = corte.esquerda, fy = corte.topo;
      var fw = Math.max(0.05, 1 - corte.esquerda - corte.direita);
      var fh = Math.max(0.05, 1 - corte.topo - corte.base);
      return { fx: fx, fy: fy, fw: fw, fh: fh,
               sx: fx * m.bw, sy: fy * m.bh, sw: fw * m.bw, sh: fh * m.bh,
               dx: -m.w / 2 + fx * m.w, dy: -m.h / 2 + fy * m.h,
               dw: fw * m.w, dh: fh * m.h };
    }
    function temCorte() {
      return corte.topo > 0 || corte.base > 0 ||
             corte.esquerda > 0 || corte.direita > 0;
    }
    function textoCorte() {
      if (!temCorte()) return "Sem corte.";
      function pc(v) { return Math.round(v * 100) + "%"; }
      return "Corte: topo " + pc(corte.topo) + " · base " + pc(corte.base) +
        " · esquerda " + pc(corte.esquerda) + " · direita " + pc(corte.direita) + ".";
    }
    function desenharCamera(c, p, fantasma) {
      var m = metricas(p), fonte = bufferImg.width ? bufferImg : imagem;
      var rc = retanguloCorte(m);
      // Caber inteiro com sobra: fundo é a própria imagem já cortada,
      // desfocada — a beirada cortada não volta pelo fundo.
      if (modoAjuste === "contain" && fundoBlur && !p.segueImagem) {
        var escB = Math.max(p.w / rc.sw, p.h / rc.sh) * 1.25;
        c.save();
        try { c.filter = "blur(" + Math.max(10, Math.round(p.w * 0.02)) + "px) brightness(0.65)"; } catch (e) {}
        c.drawImage(fonte, rc.sx, rc.sy, rc.sw, rc.sh,
                    (p.w - rc.sw * escB) / 2, (p.h - rc.sh * escB) / 2,
                    rc.sw * escB, rc.sh * escB);
        c.restore();
        try { c.filter = "none"; } catch (e) {}
      }
      c.save();
      c.translate(m.cx, m.cy);
      c.rotate(rotacao * Math.PI / 180);
      c.scale(espelhar ? -1 : 1, 1);
      if (fantasma && temCorte()) {
        // Só prévia com a ferramenta ligada: o que vai sair, esbatido.
        c.globalAlpha = 0.3;
        c.drawImage(fonte, -m.w / 2, -m.h / 2, m.w, m.h);
        c.globalAlpha = 1;
      }
      // Corte real: desenha só o sub-retângulo da fonte, no mesmo
      // sítio/escala — vale igual na prévia, na bandeja e no PNG.
      c.drawImage(fonte, rc.sx, rc.sy, rc.sw, rc.sh, rc.dx, rc.dy, rc.dw, rc.dh);
      c.restore();
    }
    function pontoLocalParaTela(m, lx, ly) {
      var x = espelhar ? -lx : lx, y = ly;
      if (rotacao) {
        var rad = rotacao * Math.PI / 180;
        var rx = x * Math.cos(rad) - y * Math.sin(rad);
        y = x * Math.sin(rad) + y * Math.cos(rad); x = rx;
      }
      return { x: m.cx + x, y: m.cy + y };
    }
    function posicoesAlcas(p) {
      var m = metricas(p), rc = retanguloCorte(m);
      var x0 = rc.dx, y0 = rc.dy, x1 = rc.dx + rc.dw, y1 = rc.dy + rc.dh;
      var defs = {
        tl: [x0, y0, "canto", "nwse-resize"], tr: [x1, y0, "canto", "nesw-resize"],
        bl: [x0, y1, "canto", "nesw-resize"], br: [x1, y1, "canto", "nwse-resize"],
        t: [(x0 + x1) / 2, y0, "borda", "ns-resize"],
        b: [(x0 + x1) / 2, y1, "borda", "ns-resize"],
        l: [x0, (y0 + y1) / 2, "borda", "ew-resize"],
        r: [x1, (y0 + y1) / 2, "borda", "ew-resize"]
      };
      var saida = {};
      Object.keys(defs).forEach(function (k) {
        var pt = pontoLocalParaTela(m, defs[k][0], defs[k][1]);
        saida[k] = { x: pt.x, y: pt.y, tipo: defs[k][2], cursor: defs[k][3] };
      });
      return { alcas: saida, m: m, rc: rc };
    }
    function desenharAlcas(p) {
      if (ferramenta !== "cortar" || !imagem) return;
      var info = posicoesAlcas(p), a = info.alcas;
      var escalaTela = canvas.width / Math.max(1, canvas.getBoundingClientRect().width || canvas.width);
      var raio = 9 * escalaTela;
      ctx.save();
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = Math.max(2, 2 * escalaTela);
      ctx.beginPath();
      ctx.moveTo(a.tl.x, a.tl.y); ctx.lineTo(a.tr.x, a.tr.y);
      ctx.lineTo(a.br.x, a.br.y); ctx.lineTo(a.bl.x, a.bl.y);
      ctx.closePath(); ctx.stroke();
      Object.keys(a).forEach(function (k) {
        var pt = a[k];
        ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#18181b";
        ctx.lineWidth = Math.max(2, 2 * escalaTela);
        if (pt.tipo === "canto") {
          ctx.beginPath(); ctx.arc(pt.x, pt.y, raio, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
        } else {
          var bw = (k === "t" || k === "b") ? raio * 3.2 : raio * 1.1;
          var bh = (k === "t" || k === "b") ? raio * 1.1 : raio * 3.2;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(pt.x - bw / 2, pt.y - bh / 2, bw, bh, raio * 0.5);
          else ctx.rect(pt.x - bw / 2, pt.y - bh / 2, bw, bh);
          ctx.fill(); ctx.stroke();
        }
      });
      ctx.restore();
    }
    function tracarForma(c, r) {
      // Caminho da forma dentro do retângulo r (coords locais ou do
      // ecrã, conforme a transformação ativa). Só traça; quem chama
      // decide preencher (cortar) ou riscar (borda).
      var cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      var raioMin = Math.min(r.w, r.h) / 2;
      c.beginPath();
      if (mascara.forma === "circulo") {
        c.arc(cx, cy, raioMin, 0, Math.PI * 2);
      } else if (mascara.forma === "oval") {
        c.ellipse(cx, cy, r.w / 2, r.h / 2, 0, 0, Math.PI * 2);
      } else if (mascara.forma === "coracao") {
        var topo = r.h * 0.3;
        c.moveTo(cx, r.y + topo);
        c.bezierCurveTo(cx, r.y, r.x, r.y, r.x, r.y + topo);
        c.bezierCurveTo(r.x, r.y + (r.h + topo) / 2, cx,
                        r.y + (r.h + topo) / 1.4, cx, r.y + r.h);
        c.bezierCurveTo(cx, r.y + (r.h + topo) / 1.4, r.x + r.w,
                        r.y + (r.h + topo) / 2, r.x + r.w, r.y + topo);
        c.bezierCurveTo(r.x + r.w, r.y, cx, r.y, cx, r.y + topo);
      } else if (mascara.forma === "estrela") {
        var rot = -Math.PI / 2, passo = Math.PI / 5;
        for (var i = 0; i < 10; i++) {
          var raio = i % 2 === 0 ? raioMin : raioMin * 0.42;
          var px = cx + Math.cos(rot) * raio, py = cy + Math.sin(rot) * raio;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
          rot += passo;
        }
      } else if (mascara.forma === "losango") {
        c.moveTo(cx, r.y); c.lineTo(r.x + r.w, cy);
        c.lineTo(cx, r.y + r.h); c.lineTo(r.x, cy);
      } else if (mascara.forma === "hexagono") {
        for (var j = 0; j < 6; j++) {
          var ang = (Math.PI / 3) * j - Math.PI / 2;
          var hx = cx + raioMin * Math.cos(ang), hy = cy + raioMin * Math.sin(ang);
          if (j === 0) c.moveTo(hx, hy); else c.lineTo(hx, hy);
        }
      } else {
        var rad = Math.min(mascara.raio / 100 * Math.min(r.w, r.h), raioMin);
        if (rad > 0 && c.roundRect) c.roundRect(r.x, r.y, r.w, r.h, rad);
        else c.rect(r.x, r.y, r.w, r.h);
      }
      c.closePath();
    }
    function retanguloMascara(p) {
      // A forma segue a imagem visível (já cortada), limitada ao
      // quadro: em Preencher é o quadro todo; em Caber inteiro é
      // só a imagem, sem o letterbox à volta. Coords locais da
      // câmera, para a forma rodar/espelhar com a imagem.
      if (!imagem) return { r: escalarForma({ x: 0, y: 0, w: p.w, h: p.h }), m: null };
      var m = metricas(p), rc = retanguloCorte(m);
      var x0 = Math.max(0, m.cx + rc.dx), y0 = Math.max(0, m.cy + rc.dy);
      var x1 = Math.min(p.w, m.cx + rc.dx + rc.dw);
      var y1 = Math.min(p.h, m.cy + rc.dy + rc.dh);
      if (x1 - x0 < 8 || y1 - y0 < 8) { x0 = 0; y0 = 0; x1 = p.w; y1 = p.h; }
      return { r: escalarForma({ x: x0 - m.cx, y: y0 - m.cy,
                                 w: x1 - x0, h: y1 - y0 }), m: m };
    }
    function escalarForma(r) {
      var esc = mascara.escala;
      if (esc >= 0.999) return r;
      var w = r.w * esc, h = r.h * esc;
      return { x: r.x + (r.w - w) / 2, y: r.y + (r.h - h) / 2, w: w, h: h };
    }
    function temMascaraCorte() {
      return mascara.forma !== "retangulo" || mascara.raio > 0 ||
             mascara.escala < 0.999;
    }
    function aplicarMascara(p) {
      // Corte real da forma sobre a arte já composta (imagem, estilo,
      // título, moldura): fora fica transparente, na prévia e no
      // PNG/bandeja. Guias e alças desenham depois, nunca são cortadas.
      if (!temMascaraCorte() && !mascara.borda) return;
      var info = retanguloMascara(p);
      function comTransformacao(desenhar) {
        ctx.save();
        if (info.m) {
          ctx.translate(info.m.cx, info.m.cy);
          ctx.rotate(rotacao * Math.PI / 180);
          ctx.scale(espelhar ? -1 : 1, 1);
        }
        desenhar();
        ctx.restore();
      }
      if (temMascaraCorte()) comTransformacao(function () {
        tracarForma(ctx, info.r);
        ctx.globalCompositeOperation = "destination-in";
        ctx.fill();
      });
      if (mascara.borda) comTransformacao(function () {
        tracarForma(ctx, info.r);
        ctx.strokeStyle = mascara.corBorda;
        ctx.lineWidth = mascara.espessura *
          Math.max(1, Math.min(p.w, p.h) / 1080);
        ctx.stroke();
      });
    }
    function reporMascara() {
      mascara = { forma: "retangulo", raio: 0, escala: 1,
                  borda: false, corBorda: "#fbbf24", espessura: 6 };
      q("#ea-mascara-forma").value = "retangulo";
      q("#ea-mascara-escala").value = "100";
      q("#ea-mascara-escala-txt").textContent = "100%";
      q("#ea-mascara-raio").value = "0";
      q("#ea-mascara-raio-txt").textContent = "0%";
      q("#ea-mascara-borda").checked = false;
      q("#ea-mascara-cor").value = "#fbbf24";
      q("#ea-mascara-espessura").value = "6";
    }
    function pontoCanvas(e) {
      var r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (canvas.width / Math.max(1, r.width)),
               y: (e.clientY - r.top) * (canvas.height / Math.max(1, r.height)),
               escala: canvas.width / Math.max(1, r.width) };
    }
    function alcaSobCursor(e) {
      if (ferramenta !== "cortar" || !imagem) return null;
      var pt = pontoCanvas(e), a = posicoesAlcas(preset()).alcas;
      var raio = 20 * pt.escala, melhor = null, melhorD = raio;
      Object.keys(a).forEach(function (k) {
        var d = Math.hypot(pt.x - a[k].x, pt.y - a[k].y);
        if (d <= melhorD) { melhorD = d; melhor = k; }
      });
      return melhor;
    }
    function fracaoLocal(e) {
      // Cursor -> fração da imagem-fonte, desfazendo rotação/espelho.
      var p = preset(), m = metricas(p), pt = pontoCanvas(e);
      var dx = pt.x - m.cx, dy = pt.y - m.cy;
      if (rotacao) {
        var rad = -rotacao * Math.PI / 180;
        var rx = dx * Math.cos(rad) - dy * Math.sin(rad);
        dy = dx * Math.sin(rad) + dy * Math.cos(rad); dx = rx;
      }
      if (espelhar) dx = -dx;
      return { fx: (dx + m.w / 2) / m.w, fy: (dy + m.h / 2) / m.h,
               distCentro: Math.hypot(pt.x - m.cx, pt.y - m.cy) };
    }
    function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
    function aplicarArrastoAlca(e) {
      var f = fracaoLocal(e);
      if (alcaArrastada === "l")
        corte.esquerda = limitar(f.fx, 0, 0.85 - corte.direita);
      else if (alcaArrastada === "r")
        corte.direita = limitar(1 - f.fx, 0, 0.85 - corte.esquerda);
      else if (alcaArrastada === "t")
        corte.topo = limitar(f.fy, 0, 0.85 - corte.base);
      else if (alcaArrastada === "b")
        corte.base = limitar(1 - f.fy, 0, 0.85 - corte.topo);
      else { // canto: zoom proporcional à distância ao centro
        if (alcaDist0 > 1) {
          zoom = limitar(alcaZoom0 * f.distCentro / alcaDist0, 0.1, 4);
          q("#ea-zoom").value = String(zoom);
          q("#ea-zoom-txt").textContent = Math.round(zoom * 100) + "%";
        }
      }
      q("#ea-corte-txt").textContent = textoCorte();
      renderizar();
    }
    function telaParaBuffer(e) {
      var p = preset(), r = canvas.getBoundingClientRect(), m = metricas(p);
      var x = (e.clientX - r.left) * (canvas.width / Math.max(1, r.width));
      var y = (e.clientY - r.top) * (canvas.height / Math.max(1, r.height));
      var dx = (x - m.cx) / m.esc, dy = (y - m.cy) / m.esc;
      if (rotacao) {
        var rad = -rotacao * Math.PI / 180;
        var rx = dx * Math.cos(rad) - dy * Math.sin(rad);
        dy = dx * Math.sin(rad) + dy * Math.cos(rad); dx = rx;
      }
      if (espelhar) dx = -dx;
      return { x: Math.round(dx + m.bw / 2), y: Math.round(dy + m.bh / 2) };
    }
    function guardarHistorico() {
      if (!bufferImg.width) return;
      try {
        historico.push(bufctx.getImageData(0, 0, bufferImg.width, bufferImg.height));
        if (historico.length > 8) historico.shift();
      } catch (e) { historico = []; }
    }
    function aplicarLiquify(x0, y0, x1, y1) {
      var dx = x1 - x0, dy = y1 - y0;
      if (!dx && !dy) return;
      var raio = parseFloat(q("#ea-liq-raio").value) || 60;
      var forca = parseFloat(q("#ea-liq-forca").value) || 0.45;
      var minX = Math.max(0, Math.floor(Math.min(x0, x1) - raio));
      var minY = Math.max(0, Math.floor(Math.min(y0, y1) - raio));
      var maxX = Math.min(bufferImg.width - 1, Math.ceil(Math.max(x0, x1) + raio));
      var maxY = Math.min(bufferImg.height - 1, Math.ceil(Math.max(y0, y1) + raio));
      var w = maxX - minX + 1, h = maxY - minY + 1;
      if (w <= 0 || h <= 0) return;
      var dados = bufctx.getImageData(minX, minY, w, h);
      var orig = new Uint8ClampedArray(dados.data), dest = dados.data;
      for (var py = 0; py < h; py++) for (var px = 0; px < w; px++) {
        var gx = minX + px - x1, gy = minY + py - y1;
        var d2 = gx * gx + gy * gy;
        if (d2 >= raio * raio) continue;
        var queda = Math.pow(1 - Math.sqrt(d2) / raio, 2) * forca;
        var sx = Math.min(w - 1, Math.max(0, Math.round(px - dx * queda)));
        var sy = Math.min(h - 1, Math.max(0, Math.round(py - dy * queda)));
        var id = (py * w + px) * 4, is = (sy * w + sx) * 4;
        dest[id] = orig[is]; dest[id + 1] = orig[is + 1];
        dest[id + 2] = orig[is + 2]; dest[id + 3] = orig[is + 3];
      }
      bufctx.putImageData(dados, minX, minY);
    }
    function capturarCor(e) {
      var pos = telaParaBuffer(e);
      if (pos.x < 0 || pos.y < 0 || pos.x >= bufferImg.width || pos.y >= bufferImg.height) {
        status("Clica dentro da imagem para apanhar a cor."); return;
      }
      var px = bufctx.getImageData(pos.x, pos.y, 1, 1).data;
      var r = px[0] / 255, g = px[1] / 255, b = px[2] / 255;
      var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, hue = 0;
      if (d > 0.001) {
        if (mx === r) hue = ((g - b) / d) % 6;
        else if (mx === g) hue = (b - r) / d + 2;
        else hue = (r - g) / d + 4;
        hue = (hue * 60 + 360) % 360;
      }
      corSel.alvo = hue; corSel.ativo = true;
      q("#ea-cor-ativo").checked = true;
      ferramenta = "mover"; canvas.style.cursor = "grab";
      status("Cor apanhada. Agora mexe Mudar a cor e vê a prévia.");
      renderizar();
    }
    function renderizar(exportando) {
      var p = preset();
      atualizarInfoFormato(p);
      canvas.width = p.w; canvas.height = p.h;
      ctx.fillStyle = "#18181b"; ctx.fillRect(0, 0, p.w, p.h);
      if (!imagem) {
        ctx.fillStyle = "#a1a1aa"; ctx.textAlign = "center";
        ctx.font = "400 " + Math.round(p.w * 0.026) + "px system-ui, sans-serif";
        ctx.fillText("Cole uma imagem com Ctrl+V ou carregue à esquerda", p.w / 2, p.h / 2);
        desenharTexto(p.w, p.h); desenharMoldura(p.w, p.h);
        aplicarMascara(p);
        if (!exportando) desenharGuias(p.w, p.h);
        return;
      }
      base.width = p.w; base.height = p.h;
      bctx.fillStyle = "#18181b"; bctx.fillRect(0, 0, p.w, p.h);
      desenharCamera(bctx, p, !exportando && ferramenta === "cortar");
      var estilo = parseInt(q("#ea-estilo").value, 10) || 0;
      var intensidade = parseFloat(q("#ea-intensidade").value) || 1;
      if (gl && estilo >= 0) {
        glCanvas.width = p.w; glCanvas.height = p.h;
        gl.viewport(0, 0, p.w, p.h); gl.useProgram(prog);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, base);
        gl.uniform1i(uni.u_tex, 0); gl.uniform2f(uni.u_res, p.w, p.h);
        gl.uniform1i(uni.u_estilo, estilo); gl.uniform1f(uni.u_int, intensidade);
        gl.uniform4f(uni.u_corSel, corSel.ativo ? 1 : 0, corSel.alvo, corSel.tol, corSel.deslocar);
        gl.uniform2f(uni.u_corSel2, corSel.sat / 100, corSel.luz / 200);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        ctx.drawImage(glCanvas, 0, 0);
      } else {
        var filtros = ["contrast(" + intensidade + ")",
          "grayscale(1) contrast(" + (intensidade + 0.35) + ")",
          "grayscale(1) contrast(2.2) brightness(1.05)",
          "sepia(0.75) contrast(" + intensidade + ")",
          "grayscale(1) contrast(1.25)",
          "grayscale(1) contrast(1.6)"];
        try { ctx.filter = filtros[estilo] || "none"; } catch (e) {}
        ctx.drawImage(base, 0, 0);
        try { ctx.filter = "none"; } catch (e) {}
      }
      desenharTexto(p.w, p.h); desenharMoldura(p.w, p.h);
      aplicarMascara(p);
      if (!exportando) {
        desenharGuias(p.w, p.h);
        if (imaX || imaY) { // ímã apanhou o centro: linha viva, só prévia
          ctx.save(); ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
          ctx.beginPath();
          if (imaX) { ctx.moveTo(p.w / 2, 0); ctx.lineTo(p.w / 2, p.h); }
          if (imaY) { ctx.moveTo(0, p.h / 2); ctx.lineTo(p.w, p.h / 2); }
          ctx.stroke(); ctx.restore();
        }
        desenharAlcas(p); // só prévia: nunca entra no PNG exportado
      }
    }
    function carregarBlob(blob, nome) {
      if (!blob || String(blob.type || "").indexOf("image/") !== 0) {
        status("Isso não é uma imagem."); return;
      }
      var url = URL.createObjectURL(blob), img = new Image();
      img.onload = function () {
        imagem = img; zoom = 1; offX = 0; offY = 0;
        rotacao = 0; espelhar = false; ferramenta = "mover";
        corte = { topo: 0, base: 0, esquerda: 0, direita: 0 };
        alcaArrastada = null;
        reporMascara();
        q("#ea-corte-txt").textContent = textoCorte();
        q("#ea-cortar").textContent = "Ligar alças de corte (arrastar nas bordas)";
        q("#ea-rot").value = "0"; q("#ea-rot-txt").textContent = "0°";
        q("#ea-espelho").checked = false;
        bufferImg.width = img.naturalWidth; bufferImg.height = img.naturalHeight;
        bufctx.clearRect(0, 0, bufferImg.width, bufferImg.height);
        bufctx.drawImage(img, 0, 0);
        historico = []; guardarHistorico();
        q("#ea-zoom").value = "1"; q("#ea-zoom-txt").textContent = "100%";
        status("Imagem carregada" + (nome ? ": " + nome : "") + ". Arraste para enquadrar.");
        renderizar();
      };
      img.onerror = function () { status("Não consegui abrir essa imagem."); URL.revokeObjectURL(url); };
      img.src = url;
    }
    function nomeArte() {
      var t = q("#ea-titulo").value.trim().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      var p = preset();
      return (t ? "capa-" + t : "arte") + "-" + p.w + "x" + p.h + ".png";
    }
    function gerarPNG(cb) {
      renderizar(true); // exportação sem guias de corte
      canvas.toBlob(function (blob) {
        renderizar(); // prévia volta com guias
        if (!blob) { status("Não consegui gerar o PNG."); return; }
        pngCom300Dpi(blob, function (png) { cb(png, nomeArte()); });
      }, "image/png");
    }
    q("#ea-fechar").addEventListener("click", fechar);
    q("#ea-arquivo").addEventListener("change", function (e) {
      if (e.target.files[0]) carregarBlob(e.target.files[0], e.target.files[0].name);
      e.target.value = "";
    });
    ["#ea-estilo", "#ea-pos", "#ea-cor", "#ea-moldura", "#ea-guias"].forEach(function (id) {
      q(id).addEventListener("change", function () { renderizar(); });
    });
    q("#ea-preset").addEventListener("change", function () {
      zoom = 1; offX = 0; offY = 0;
      q("#ea-zoom").value = "1"; q("#ea-zoom-txt").textContent = "100%";
      renderizar();
      var p = preset();
      if (p.segueImagem) status(imagem ?
        "Quadro segue a imagem (" + p.w + "×" + p.h + "): sem sobra nem corte forçado. Cortar nas alças muda o quadro." :
        "Carrega uma imagem: o quadro passa a seguir o tamanho dela.");
      else if (p.safeBanner)
        status("Banner 2560×1440: põe título e logo dentro da área segura verde (só prévia, não sai no PNG).");
      else if (p.personalizado)
        status("Digita largura e altura em px; a prévia muda na hora.");
      else status("Formato " + p.w + "×" + p.h + ".");
    });
    ["#ea-largura", "#ea-altura"].forEach(function (id) {
      q(id).addEventListener("input", function () { renderizar(); });
    });
    q("#ea-fonte").addEventListener("change", function () {
      renderizar();
      if (document.fonts && document.fonts.load) {
        document.fonts.load('700 40px "' + q("#ea-fonte").value + '"')
          .then(function () { renderizar(); }, function () {});
      }
    });
    ["#ea-intensidade", "#ea-titulo", "#ea-subtitulo", "#ea-autor"].forEach(function (id) {
      q(id).addEventListener("input", function () { renderizar(); });
    });
    q("#ea-zoom").addEventListener("input", function (e) {
      zoom = parseFloat(e.target.value) || 1;
      q("#ea-zoom-txt").textContent = Math.round(zoom * 100) + "%";
      renderizar();
    });
    q("#ea-centralizar").addEventListener("click", function () {
      zoom = 1; offX = 0; offY = 0; rotacao = 0; espelhar = false;
      corte = { topo: 0, base: 0, esquerda: 0, direita: 0 };
      reporMascara();
      q("#ea-corte-txt").textContent = textoCorte();
      q("#ea-zoom").value = "1"; q("#ea-zoom-txt").textContent = "100%";
      q("#ea-rot").value = "0"; q("#ea-rot-txt").textContent = "0°";
      q("#ea-espelho").checked = false;
      renderizar();
    });
    q("#ea-modo").addEventListener("change", function (e) {
      modoAjuste = e.target.value;
      // Trocar de modo recentra: zoom/deslocamento do modo anterior
      // deixavam o caber inteiro pequeno e encostado num canto.
      zoom = 1; offX = 0; offY = 0;
      q("#ea-zoom").value = "1"; q("#ea-zoom-txt").textContent = "100%";
      renderizar();
      status(modoAjuste === "contain" ?
        "Caber inteiro: nada cortado, sobra vira fundo desfocado." :
        "Preencher: corta o excesso, como antes.");
    });
    q("#ea-blur").addEventListener("change", function (e) { fundoBlur = e.target.checked; renderizar(); });
    q("#ea-rot").addEventListener("input", function (e) {
      rotacao = parseFloat(e.target.value) || 0;
      q("#ea-rot-txt").textContent = rotacao + "°"; renderizar();
    });
    q("#ea-espelho").addEventListener("change", function (e) { espelhar = e.target.checked; renderizar(); });
    q("#ea-cortar").addEventListener("click", function () {
      ferramenta = ferramenta === "cortar" ? "mover" : "cortar";
      canvas.style.cursor = ferramenta === "cortar" ? "default" : "grab";
      q("#ea-cortar").textContent = ferramenta === "cortar" ?
        "Desligar alças de corte" : "Ligar alças de corte (arrastar nas bordas)";
      status(ferramenta === "cortar" ?
        "Alças ligadas: arrasta as barras das bordas para cortar; cantos fazem zoom." :
        "Alças desligadas. O corte fica aplicado: " + textoCorte());
      renderizar();
    });
    q("#ea-corte-repor").addEventListener("click", function () {
      corte = { topo: 0, base: 0, esquerda: 0, direita: 0 };
      q("#ea-corte-txt").textContent = textoCorte();
      status("Corte reposto: imagem inteira.");
      renderizar();
    });
    function ligarMascara() {
      mascara.forma = q("#ea-mascara-forma").value;
      mascara.escala = (parseFloat(q("#ea-mascara-escala").value) || 100) / 100;
      mascara.raio = parseFloat(q("#ea-mascara-raio").value) || 0;
      mascara.borda = q("#ea-mascara-borda").checked;
      mascara.corBorda = q("#ea-mascara-cor").value || "#fbbf24";
      mascara.espessura = parseFloat(q("#ea-mascara-espessura").value) || 6;
      q("#ea-mascara-escala-txt").textContent =
        Math.round(mascara.escala * 100) + "%";
      q("#ea-mascara-raio-txt").textContent = Math.round(mascara.raio) + "%";
      renderizar();
    }
    ["#ea-mascara-forma", "#ea-mascara-escala", "#ea-mascara-raio",
     "#ea-mascara-borda", "#ea-mascara-cor", "#ea-mascara-espessura"]
      .forEach(function (id) {
        q(id).addEventListener("input", ligarMascara);
        q(id).addEventListener("change", ligarMascara);
      });
    q("#ea-mascara-forma").addEventListener("change", function () {
      status(mascara.forma === "retangulo" ?
        "Sem máscara: quadro retangular normal." :
        "Máscara ligada: fora da forma fica transparente no PNG (xadrez na prévia).");
    });
    function ligarCor() {
      corSel.ativo = q("#ea-cor-ativo").checked;
      corSel.tol = parseFloat(q("#ea-cor-tol").value) || 35;
      corSel.deslocar = parseFloat(q("#ea-cor-deslocar").value) || 0;
      corSel.sat = parseFloat(q("#ea-cor-sat").value) || 0;
      corSel.luz = parseFloat(q("#ea-cor-luz").value) || 0;
      renderizar();
    }
    ["#ea-cor-ativo", "#ea-cor-tol", "#ea-cor-deslocar", "#ea-cor-sat", "#ea-cor-luz"]
      .forEach(function (id) { q(id).addEventListener("input", ligarCor); });
    q("#ea-contagotas").addEventListener("click", function () {
      ferramenta = "contagotas"; canvas.style.cursor = "crosshair";
      status("Clica na cor que queres mudar, por exemplo a roupa.");
    });
    q("#ea-liquify").addEventListener("click", function () {
      ferramenta = ferramenta === "liquify" ? "mover" : "liquify";
      canvas.style.cursor = ferramenta === "liquify" ? "crosshair" : "grab";
      status(ferramenta === "liquify" ?
        "Liquify ligado: arrasta sobre a imagem para empurrar." : "Liquify desligado.");
    });
    q("#ea-desfazer").addEventListener("click", function () {
      if (historico.length > 1) {
        historico.pop();
        bufctx.putImageData(historico[historico.length - 1], 0, 0);
        status("Liquify desfeito um passo."); renderizar();
      } else status("Nada para desfazer.");
    });
    // Zoom na roda do rato, ancorado onde o cursor está.
    canvas.addEventListener("wheel", function (e) {
      if (!imagem) return;
      e.preventDefault();
      var p = preset(), r = canvas.getBoundingClientRect();
      var x = (e.clientX - r.left) * (canvas.width / Math.max(1, r.width));
      var y = (e.clientY - r.top) * (canvas.height / Math.max(1, r.height));
      var relX = x - p.w / 2 - offX, relY = y - p.h / 2 - offY;
      var novo = Math.min(4, Math.max(0.1, zoom * (e.deltaY < 0 ? 1.08 : 0.92)));
      var prop = novo / zoom;
      offX -= relX * (prop - 1); offY -= relY * (prop - 1); zoom = novo;
      q("#ea-zoom").value = String(zoom);
      q("#ea-zoom-txt").textContent = Math.round(zoom * 100) + "%";
      renderizar();
    }, { passive: false });
    canvas.addEventListener("pointerdown", function (e) {
      if (!imagem) return;
      if (ferramenta === "contagotas") { capturarCor(e); return; }
      if (ferramenta === "cortar") {
        var alca = alcaSobCursor(e);
        if (alca) {
          alcaArrastada = alca;
          alcaDist0 = fracaoLocal(e).distCentro; alcaZoom0 = zoom;
          canvas.setPointerCapture(e.pointerId);
          canvas.style.cursor = posicoesAlcas(preset()).alcas[alca].cursor;
          return;
        }
      }
      arrastando = true; inicioX = e.clientX; inicioY = e.clientY;
      baseOffX = offX; baseOffY = offY;
      if (ferramenta === "liquify") liqUltimo = telaParaBuffer(e);
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = ferramenta === "liquify" ? "crosshair" : "grabbing";
    });
    canvas.addEventListener("pointermove", function (e) {
      if (alcaArrastada) { aplicarArrastoAlca(e); return; }
      if (!arrastando) {
        if (ferramenta === "cortar" && imagem) {
          var sob = alcaSobCursor(e);
          canvas.style.cursor = sob ?
            posicoesAlcas(preset()).alcas[sob].cursor : "grab";
        }
        return;
      }
      if (ferramenta === "liquify") {
        var pos = telaParaBuffer(e);
        if (liqUltimo) aplicarLiquify(liqUltimo.x, liqUltimo.y, pos.x, pos.y);
        liqUltimo = pos; renderizar(); return;
      }
      var r = canvas.getBoundingClientRect();
      var brutoX = baseOffX + (e.clientX - inicioX) * (canvas.width / Math.max(1, r.width));
      var brutoY = baseOffY + (e.clientY - inicioY) * (canvas.height / Math.max(1, r.height));
      // Ímã de centro: perto de zero, alinha exato.
      var limiar = Math.max(10, canvas.width * 0.012);
      imaX = Math.abs(brutoX) < limiar; imaY = Math.abs(brutoY) < limiar;
      offX = imaX ? 0 : brutoX; offY = imaY ? 0 : brutoY;
      renderizar();
    });
    ["pointerup", "pointercancel"].forEach(function (n) {
      canvas.addEventListener(n, function () {
        if (arrastando && ferramenta === "liquify") guardarHistorico();
        if (alcaArrastada) status("Corte aplicado. " + textoCorte() +
          " Sai assim no PNG e na bandeja.");
        arrastando = false; imaX = imaY = false; liqUltimo = null;
        alcaArrastada = null;
        canvas.style.cursor = ferramenta === "mover" || ferramenta === "cortar" ?
          "grab" : "crosshair";
        renderizar();
      });
    });
    // Ctrl+V só dentro do modal: fechado, quem ouve é a timeline.
    window.addEventListener("paste", function (e) {
      if (!aberto) return;
      var files = e.clipboardData && e.clipboardData.files;
      if (files && files.length) {
        e.preventDefault(); e.stopPropagation();
        carregarBlob(files[0], files[0].name);
      }
    }, true);
    window.addEventListener("keydown", function (e) {
      if (aberto && e.key === "Escape") fechar();
    });
    q("#ea-enviar").addEventListener("click", function () {
      gerarPNG(function (blob, nome) {
        if (typeof onEnviarParaBandeja === "function") onEnviarParaBandeja(blob, nome);
        status("Arte enviada para a bandeja: " + nome);
        fechar();
      });
    });
    q("#ea-baixar").addEventListener("click", function () {
      gerarPNG(function (blob, nome) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = nome; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        status("PNG baixado: " + nome);
      });
    });
    function abrir() {
      aberto = true; modal.style.display = "flex"; renderizar();
      if (document.fonts && document.fonts.ready)
        document.fonts.ready.then(function () { if (aberto) renderizar(); });
    }
    function fechar() { aberto = false; modal.style.display = "none"; }
    return { abrirModal: abrir, fecharModal: fechar,
             estaAberto: function () { return aberto; },
             presets: PRESETS, renderizar: renderizar,
             corteAtual: function () { return { topo: corte.topo, base: corte.base,
               esquerda: corte.esquerda, direita: corte.direita }; },
             mascaraAtual: function () { return { forma: mascara.forma,
               raio: mascara.raio, escala: mascara.escala,
               borda: mascara.borda, corBorda: mascara.corBorda,
               espessura: mascara.espessura }; },
             formatoAtual: function () { var p = preset();
               return { chave: p.chave, nome: p.nome, w: p.w, h: p.h,
                        segueImagem: !!p.segueImagem,
                        personalizado: !!p.personalizado,
                        safeBanner: !!p.safeBanner }; },
             pngCom300Dpi: pngCom300Dpi, fontes: FONTES };
  }
  window.IlhaEstudioArtes = { criar: criar, presets: PRESETS,
    pngCom300Dpi: pngCom300Dpi, fontes: FONTES };
})();
