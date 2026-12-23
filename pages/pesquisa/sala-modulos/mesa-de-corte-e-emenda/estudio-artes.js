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
  var PRESETS = {
    "1920x1080": { nome: "YouTube / Cena Vídeo (16:9 - 1920×1080)", w: 1920, h: 1080 },
    "1080x1920": { nome: "Reels / Shorts (9:16 - 1080×1920)", w: 1080, h: 1920 },
    "1080x1350": { nome: "Feed Instagram / Facebook (4:5 - 1080×1350)", w: 1080, h: 1350 },
    "1080x1080": { nome: "Quadrado / Post (1:1 - 1080×1080)", w: 1080, h: 1080 },
    "1600x2560": { nome: "Capa Livro E-book / Amazon KDP (1600×2560)", w: 1600, h: 2560 },
    "1875x2775": { nome: "Capa Livro Impresso 6×9\" 300DPI (1875×2775)", w: 1875, h: 2775 },
    "2400x3200": { nome: "Gravura Editorial / Quadro (2400×3200)", w: 2400, h: 3200 }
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
      '<select id="ea-preset" style="width:100%;padding:8px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px">' + opcoes + "</select></div>" +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">ESTILO ARTÍSTICO</label>' +
      '<select id="ea-estilo" style="width:100%;padding:8px;background:#09090b;color:#fff;border:1px solid #3f3f46;border-radius:6px;margin-top:4px">' +
      '<option value="0">Original (Alta Nitidez)</option>' +
      '<option value="1">Gravura Clássica (Bico de Pena + Sobel)</option>' +
      '<option value="2">Xilogravura Editorial (Alto Contraste)</option>' +
      '<option value="3">Pergaminho / Sépia Envelhecido</option>' +
      '<option value="4">Preto &amp; Branco Cinematográfico</option></select>' +
      '<div id="ea-nota-gl" style="font-size:11px;color:#a1a1aa;margin-top:4px"></div></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">INTENSIDADE DO TRAÇO / CONTRASTE</label>' +
      '<input type="range" id="ea-intensidade" min="0.5" max="2" step="0.05" value="1.15" style="width:100%;accent-color:#fbbf24"></div>' +
      '<div><label style="font-size:11px;color:#a1a1aa;font-weight:600">ZOOM (<span id="ea-zoom-txt">100%</span>)</label>' +
      '<input type="range" id="ea-zoom" min="0.1" max="4" step="0.05" value="1" style="width:100%;accent-color:#fbbf24">' +
      '<button id="ea-centralizar" style="width:100%;margin-top:4px;padding:6px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:6px;cursor:pointer;font-size:12px">Ajustar Enquadramento</button></div>' +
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
      '<canvas id="ea-canvas" width="1920" height="1080" style="max-width:100%;max-height:100%;box-shadow:0 20px 50px rgba(0,0,0,.85);cursor:grab;background:#18181b"></canvas></div>';
    document.body.appendChild(modal);
    function q(id) { return modal.querySelector(id); }
    var canvas = q("#ea-canvas"), ctx = canvas.getContext("2d");
    var base = document.createElement("canvas"), bctx = base.getContext("2d");
    var glCanvas = document.createElement("canvas");
    var gl = null, prog = null, tex = null, uni = {};
    try { gl = glCanvas.getContext("webgl2", { preserveDrawingBuffer: true }); } catch (e) { gl = null; }
    if (gl) {
      var vs = "#version 300 es\nin vec2 a_pos;in vec2 a_uv;out vec2 v_uv;void main(){gl_Position=vec4(a_pos,0.,1.);v_uv=a_uv;}";
      var fs = "#version 300 es\nprecision highp float;uniform sampler2D u_tex;uniform vec2 u_res;uniform int u_estilo;uniform float u_int;in vec2 v_uv;out vec4 o;" +
        "float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}" +
        "void main(){vec2 px=1./u_res;vec4 t=texture(u_tex,v_uv);vec3 cor=(t.rgb-.5)*u_int+.5;float lum=clamp(luma(cor),0.,1.);" +
        "if(u_estilo==0){o=vec4(clamp(cor,0.,1.),t.a);return;}" +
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
        ["u_tex", "u_res", "u_estilo", "u_int"].forEach(function (n) { uni[n] = gl.getUniformLocation(prog, n); });
      } else gl = null;
    }
    q("#ea-nota-gl").textContent = gl ? "Estilos na GPU (WebGL2)." :
      "Sem WebGL2 neste navegador: estilos em aproximação 2D.";
    function preset() { return PRESETS[q("#ea-preset").value] || PRESETS["1920x1080"]; }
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
      ctx.stroke(); ctx.restore();
    }
    function renderizar(exportando) {
      var p = preset();
      canvas.width = p.w; canvas.height = p.h;
      ctx.fillStyle = "#18181b"; ctx.fillRect(0, 0, p.w, p.h);
      if (!imagem) {
        ctx.fillStyle = "#a1a1aa"; ctx.textAlign = "center";
        ctx.font = "400 " + Math.round(p.w * 0.026) + "px system-ui, sans-serif";
        ctx.fillText("Cole uma imagem com Ctrl+V ou carregue à esquerda", p.w / 2, p.h / 2);
        desenharTexto(p.w, p.h); desenharMoldura(p.w, p.h);
        if (!exportando) desenharGuias(p.w, p.h);
        return;
      }
      base.width = p.w; base.height = p.h;
      bctx.fillStyle = "#18181b"; bctx.fillRect(0, 0, p.w, p.h);
      var esc = Math.max(p.w / imagem.naturalWidth, p.h / imagem.naturalHeight) * zoom;
      var w = imagem.naturalWidth * esc, h = imagem.naturalHeight * esc;
      bctx.drawImage(imagem, (p.w - w) / 2 + offX, (p.h - h) / 2 + offY, w, h);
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
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        ctx.drawImage(glCanvas, 0, 0);
      } else {
        var filtros = ["contrast(" + intensidade + ")",
          "grayscale(1) contrast(" + (intensidade + 0.35) + ")",
          "grayscale(1) contrast(2.2) brightness(1.05)",
          "sepia(0.75) contrast(" + intensidade + ")",
          "grayscale(1) contrast(1.25)"];
        try { ctx.filter = filtros[estilo] || "none"; } catch (e) {}
        ctx.drawImage(base, 0, 0);
        try { ctx.filter = "none"; } catch (e) {}
      }
      desenharTexto(p.w, p.h); desenharMoldura(p.w, p.h);
      if (!exportando) desenharGuias(p.w, p.h);
    }
    function carregarBlob(blob, nome) {
      if (!blob || String(blob.type || "").indexOf("image/") !== 0) {
        status("Isso não é uma imagem."); return;
      }
      var url = URL.createObjectURL(blob), img = new Image();
      img.onload = function () {
        imagem = img; zoom = 1; offX = 0; offY = 0;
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
      return (t ? "capa-" + t : "arte") + "-" + q("#ea-preset").value + ".png";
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
    ["#ea-preset", "#ea-estilo", "#ea-pos", "#ea-cor", "#ea-moldura", "#ea-guias"].forEach(function (id) {
      q(id).addEventListener("change", function () { renderizar(); });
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
      zoom = 1; offX = 0; offY = 0;
      q("#ea-zoom").value = "1"; q("#ea-zoom-txt").textContent = "100%";
      renderizar();
    });
    canvas.addEventListener("pointerdown", function (e) {
      arrastando = true; inicioX = e.clientX; inicioY = e.clientY;
      baseOffX = offX; baseOffY = offY;
      canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing";
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!arrastando) return;
      var r = canvas.getBoundingClientRect();
      offX = baseOffX + (e.clientX - inicioX) * (canvas.width / Math.max(1, r.width));
      offY = baseOffY + (e.clientY - inicioY) * (canvas.height / Math.max(1, r.height));
      renderizar();
    });
    ["pointerup", "pointercancel"].forEach(function (n) {
      canvas.addEventListener(n, function () { arrastando = false; canvas.style.cursor = "grab"; });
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
             pngCom300Dpi: pngCom300Dpi, fontes: FONTES };
  }
  window.IlhaEstudioArtes = { criar: criar, presets: PRESETS,
    pngCom300Dpi: pngCom300Dpi, fontes: FONTES };
})();
