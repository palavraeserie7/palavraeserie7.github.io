// efeitos-webgl.js — Correção de cor + transições (GPU WebGL2, fallback 2D)
// Refinado do nível elevado entregue (vinha cortado e em módulo ES; a
// página carrega scripts clássicos): shader completo do desenho dela
// (exposição EV, temperatura, sombras/realces, contraste pivô 0.18,
// saturação Rec.709, vinheta; crossfade/wipe/zoom/dip com ease cúbico),
// ligado ao monitor e à exportação reais da Mesa. Sem WebGL2, desenha
// em canvas 2D com filter + aproximações honestas — nunca finge GPU.
(function () {
  "use strict";

  var COR_PADRAO = { exposicao: 0, contraste: 1, saturacao: 1,
                     temperatura: 0, sombras: 0, realces: 0, vinheta: 0 };
  var LIMITES = { exposicao: [-2, 2], contraste: [0, 2], saturacao: [0, 2],
                  temperatura: [-1, 1], sombras: [-1, 1], realces: [-1, 1],
                  vinheta: [0, 1] };
  var TIPOS = { crossfade: 0, wipe_direita: 1, zoom_in: 2, dip_black: 3 };

  function normalizarCor(cor) {
    var out = {};
    Object.keys(COR_PADRAO).forEach(function (k) {
      var v = cor && cor[k] != null ? Number(cor[k]) : COR_PADRAO[k];
      if (!isFinite(v)) v = COR_PADRAO[k];
      out[k] = Math.max(LIMITES[k][0], Math.min(LIMITES[k][1], v));
    });
    return out;
  }
  function corNeutra(cor) {
    var c = normalizarCor(cor);
    return Object.keys(COR_PADRAO).every(function (k) { return c[k] === COR_PADRAO[k]; });
  }
  function normalizarTransicao(t) {
    if (!t || !(t.tipo in TIPOS)) return null;
    var dur = Number(t.duracaoSeg);
    if (!isFinite(dur) || dur <= 0) return null;
    return { tipo: t.tipo, duracaoSeg: Math.min(5, dur) };
  }

  // Transição de entrada do clipe i no instante seg (segundos de
  // timeline): janela [inicio, inicio+dur], progresso 0..1 e o ponto
  // do clipe anterior a mostrar (a cauda dele, terminando no out).
  // clipes: [{inicioSeg,fimSeg,inSeg,outSeg,transicaoEntrada}] ordenados.
  function transicaoEm(clipes, indice, seg) {
    if (!clipes || indice <= 0 || indice >= clipes.length) return null;
    var atual = clipes[indice], ant = clipes[indice - 1];
    var t = normalizarTransicao(atual.transicaoEntrada);
    if (!t) return null;
    var dur = Math.min(t.duracaoSeg, atual.fimSeg - atual.inicioSeg,
                       ant.outSeg - ant.inSeg);
    if (dur <= 0) return null;
    var decorrido = seg - atual.inicioSeg;
    if (decorrido < 0 || decorrido >= dur) return null;
    return { tipo: t.tipo, progresso: decorrido / dur, duracaoSeg: dur,
             indiceAnterior: indice - 1,
             anteriorSeg: ant.outSeg - dur + decorrido };
  }

  // ---------- pipeline WebGL2 ----------
  var gl = null, programa = null, vao = null, texAtual = null, texAnt = null;
  var canvasGL = null, glFalhou = false, locais = {};

  var VS = "#version 300 es\n" +
    "layout(location=0) in vec2 a_posicao;\n" +
    "layout(location=1) in vec2 a_texCoord;\n" +
    "out vec2 v_uv;\n" +
    "void main(){ gl_Position = vec4(a_posicao,0.0,1.0); v_uv = a_texCoord; }\n";
  var FS = "#version 300 es\n" +
    "precision highp float;\n" +
    "uniform sampler2D u_atual; uniform sampler2D u_anterior;\n" +
    "uniform bool u_temTrans; uniform int u_tipoTrans; uniform float u_prog;\n" +
    "uniform float u_exposicao,u_contraste,u_saturacao,u_temperatura," +
    "u_sombras,u_realces,u_vinheta;\n" +
    "in vec2 v_uv; out vec4 frag;\n" +
    "float luma(vec3 c){ return dot(c, vec3(0.2126,0.7152,0.0722)); }\n" +
    "vec3 corrigir(vec3 cor, vec2 uv){\n" +
    "  cor *= pow(2.0, u_exposicao);\n" +
    "  cor.r += u_temperatura*0.08; cor.b -= u_temperatura*0.08;\n" +
    "  float l = luma(cor);\n" +
    "  cor += cor*(u_sombras*0.35*(1.0-smoothstep(0.0,0.5,l)));\n" +
    "  cor += cor*(u_realces*0.35*smoothstep(0.5,1.0,l));\n" +
    "  cor = (cor-0.18)*u_contraste+0.18;\n" +
    "  cor = mix(vec3(luma(cor)), cor, u_saturacao);\n" +
    "  if(u_vinheta>0.001){\n" +
    "    float d = length(uv-0.5);\n" +
    "    float f = smoothstep(0.85,0.25,d*(0.8+u_vinheta*0.7));\n" +
    "    cor *= mix(1.0,f,u_vinheta);\n" +
    "  }\n" +
    "  return clamp(cor,0.0,1.0);\n" +
    "}\n" +
    "void main(){\n" +
    "  vec3 cor = corrigir(texture(u_atual,v_uv).rgb, v_uv);\n" +
    "  if(u_temTrans){\n" +
    "    float t = u_prog*u_prog*(3.0-2.0*u_prog);\n" +
    "    vec3 ant = texture(u_anterior,v_uv).rgb;\n" +
    "    if(u_tipoTrans==0){ cor = mix(ant,cor,t); }\n" +
    "    else if(u_tipoTrans==1){\n" +
    "      float b = smoothstep(t-0.08,t+0.08,v_uv.x);\n" +
    "      cor = mix(cor,ant,b);\n" +
    "    } else if(u_tipoTrans==2){\n" +
    "      float esc = mix(1.25,1.0,t);\n" +
    "      vec2 uvz = (v_uv-0.5)*esc+0.5;\n" +
    "      cor = mix(ant, corrigir(texture(u_atual,uvz).rgb,uvz), t);\n" +
    "    } else {\n" +
    "      cor = t<0.5 ? mix(ant,vec3(0.0),t*2.0)\n" +
    "                  : mix(vec3(0.0),cor,(t-0.5)*2.0);\n" +
    "    }\n" +
    "  }\n" +
    "  frag = vec4(cor,1.0);\n" +
    "}\n";

  function compilar(tipo, fonte) {
    var s = gl.createShader(tipo);
    gl.shaderSource(s, fonte); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(s) || "shader");
    }
    return s;
  }
  function criarTextura() {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }
  function iniciarGL() {
    if (gl) return true;
    if (glFalhou) return false;
    try {
      canvasGL = document.createElement("canvas");
      gl = canvasGL.getContext("webgl2", { alpha: false, antialias: false,
        preserveDrawingBuffer: true, powerPreference: "high-performance" });
      if (!gl) throw new Error("sem WebGL2");
      programa = gl.createProgram();
      gl.attachShader(programa, compilar(gl.VERTEX_SHADER, VS));
      gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(programa) || "link");
      }
      var vertices = new Float32Array([
        -1, -1, 0, 1,   1, -1, 1, 1,   -1, 1, 0, 0,   1, 1, 1, 0 ]);
      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
      texAtual = criarTextura();
      texAnt = criarTextura();
      ["u_atual","u_anterior","u_temTrans","u_tipoTrans","u_prog",
       "u_exposicao","u_contraste","u_saturacao","u_temperatura",
       "u_sombras","u_realces","u_vinheta"].forEach(function (n) {
        locais[n] = gl.getUniformLocation(programa, n);
      });
      return true;
    } catch (e) {
      gl = null; glFalhou = true; return false;
    }
  }

  // Vídeo ou imagem (capa da bandeja): dimensões e prontidão.
  function largMidia(el) { return el ? (el.videoWidth || el.naturalWidth || 0) : 0; }
  function altMidia(el) { return el ? (el.videoHeight || el.naturalHeight || 0) : 0; }
  function midiaPronta(el) {
    return Boolean(el && largMidia(el) &&
      (el.naturalWidth ? el.complete : el.readyState >= 2));
  }
  function retanguloFit(largura, altura, vw, vh) {
    var escala = Math.min(largura / vw, altura / vh);
    var w = Math.max(2, Math.round(vw * escala));
    var h = Math.max(2, Math.round(vh * escala));
    return { x: Math.round((largura - w) / 2), y: Math.round((altura - h) / 2),
             w: w, h: h };
  }

  function desenharGL(el, cor, trans, largura, altura) {
    if (canvasGL.width !== largura) canvasGL.width = largura;
    if (canvasGL.height !== altura) canvasGL.height = altura;
    var r = retanguloFit(largura, altura, largMidia(el), altMidia(el));
    gl.viewport(0, 0, largura, altura);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    // viewport só no retângulo do vídeo (aspect fit); y do GL é invertido
    gl.viewport(r.x, altura - r.y - r.h, r.w, r.h);
    gl.useProgram(programa);
    gl.bindVertexArray(vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texAtual);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
    gl.uniform1i(locais.u_atual, 0);
    var temTrans = Boolean(trans && midiaPronta(trans.midiaAnterior));
    gl.uniform1i(locais.u_temTrans, temTrans ? 1 : 0);
    if (temTrans) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texAnt);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE,
                    trans.midiaAnterior);
      gl.uniform1i(locais.u_anterior, 1);
      gl.uniform1i(locais.u_tipoTrans, TIPOS[trans.tipo] || 0);
      gl.uniform1f(locais.u_prog, Math.max(0, Math.min(1, trans.progresso)));
    }
    gl.uniform1f(locais.u_exposicao, cor.exposicao);
    gl.uniform1f(locais.u_contraste, cor.contraste);
    gl.uniform1f(locais.u_saturacao, cor.saturacao);
    gl.uniform1f(locais.u_temperatura, cor.temperatura);
    gl.uniform1f(locais.u_sombras, cor.sombras);
    gl.uniform1f(locais.u_realces, cor.realces);
    gl.uniform1f(locais.u_vinheta, cor.vinheta);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return canvasGL;
  }

  // ---------- fallback 2D (sem WebGL2) ----------
  function filtro2D(cor) {
    var brilho = Math.pow(2, cor.exposicao) *
      (1 + cor.sombras * 0.15 + cor.realces * 0.15);
    var sepia = Math.max(0, cor.temperatura) * 0.35;
    var matiz = cor.temperatura < 0 ? cor.temperatura * 12 : 0;
    return "brightness(" + brilho.toFixed(3) + ") contrast(" +
      cor.contraste + ") saturate(" + cor.saturacao + ") sepia(" +
      sepia.toFixed(3) + ") hue-rotate(" + matiz.toFixed(1) + "deg)";
  }
  function pintar2D(ctx, el, cor, r, escalaExtra) {
    var w = r.w * (escalaExtra || 1), h = r.h * (escalaExtra || 1);
    ctx.save();
    try { ctx.filter = filtro2D(cor); } catch (e) {}
    ctx.drawImage(el, r.x + (r.w - w) / 2, r.y + (r.h - h) / 2, w, h);
    ctx.restore();
  }
  function desenhar2D(ctx, el, cor, trans, largura, altura) {
    var r = retanguloFit(largura, altura, largMidia(el), altMidia(el));
    var ant = trans && midiaPronta(trans.midiaAnterior)
      ? trans.midiaAnterior : null;
    if (!ant) {
      pintar2D(ctx, el, cor, r, 1);
    } else {
      var t = trans.progresso;
      t = t * t * (3 - 2 * t);
      if (trans.tipo === "wipe_direita") {
        pintar2D(ctx, ant, COR_PADRAO, r, 1);
        ctx.save();
        ctx.beginPath(); ctx.rect(r.x, r.y, r.w * t, r.h); ctx.clip();
        pintar2D(ctx, el, cor, r, 1);
        ctx.restore();
      } else if (trans.tipo === "dip_black") {
        if (t < 0.5) { pintar2D(ctx, ant, COR_PADRAO, r, 1);
          ctx.fillStyle = "rgba(0,0,0," + (t * 2) + ")"; }
        else { pintar2D(ctx, el, cor, r, 1);
          ctx.fillStyle = "rgba(0,0,0," + (1 - (t - 0.5) * 2) + ")"; }
        ctx.fillRect(r.x, r.y, r.w, r.h);
      } else if (trans.tipo === "zoom_in") {
        pintar2D(ctx, ant, COR_PADRAO, r, 1);
        ctx.save(); ctx.globalAlpha = t;
        pintar2D(ctx, el, cor, r, 1.25 - 0.25 * t);
        ctx.restore();
      } else { // crossfade
        pintar2D(ctx, ant, COR_PADRAO, r, 1);
        ctx.save(); ctx.globalAlpha = t;
        pintar2D(ctx, el, cor, r, 1);
        ctx.restore();
      }
    }
    if (cor.vinheta > 0.001) {
      var grad = ctx.createRadialGradient(
        largura / 2, altura / 2, Math.min(largura, altura) * 0.35,
        largura / 2, altura / 2, Math.max(largura, altura) * 0.72);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, "rgba(0,0,0," + (0.75 * cor.vinheta) + ")");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, largura, altura);
    }
  }

  // Desenha o quadro no ctx 2D de destino (monitor/exportação), já com
  // fundo preto. Devolve "webgl2" ou "2d".
  function desenhar(ctx, el, corBruta, trans, largura, altura) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, largura, altura);
    if (!midiaPronta(el)) return null;
    var cor = normalizarCor(corBruta);
    if (iniciarGL()) {
      try {
        ctx.drawImage(desenharGL(el, cor, trans, largura, altura), 0, 0);
        return "webgl2";
      } catch (e) { glFalhou = true; gl = null; }
    }
    desenhar2D(ctx, el, cor, trans, largura, altura);
    return "2d";
  }

  window.IlhaEfeitos = {
    COR_PADRAO: COR_PADRAO,
    normalizarCor: normalizarCor,
    corNeutra: corNeutra,
    normalizarTransicao: normalizarTransicao,
    transicaoEm: transicaoEm,
    desenhar: desenhar,
    webgl2Disponivel: function () { return iniciarGL(); },
    _filtro2D: filtro2D
  };
})();
