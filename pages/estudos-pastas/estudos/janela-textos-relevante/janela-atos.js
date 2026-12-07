/* ==========================================================
   PAINEL EM DESTAQUE — ÁREA DOS TEXTOS (é aqui que você mexe)

   Cole aqui o MESMO bloco que o Ateliê gera para os cartões
   (os que começam com { id: "..." e terminam com },).
   Cole ACIMA da linha ">>>>> COLE O PRÓXIMO TRECHO AQUI <<<<<".

   O painel usa:
   - texto   -> etiqueta dourada pequena (ex.: Acervo Revista ATOS)
   - titulo  -> título grande
   - abertura e secoes -> o conteúdo (seções de aprofundamento ficam de fora)
   - fonte   -> opcional, aparece no rodapé. Para usar, acrescente
               uma linha no bloco:  fonte: `Fonte: Revista ATOS — World MAP`,
   Ficam ignorados: id, categoria, resumo, conteudo, video, papel, imagens.

   A ordem dos blocos aqui é a ordem no painel.
   Se este arquivo tiver algum erro, só o painel deixa de aparecer;
   o resto da página continua funcionando.
   ========================================================== */

var JANELA_TEXTOS = [
 {
  id: "a-nossa-porta-de-acesso",
  categoria: "janela",
  titulo: "A Nossa Porta de Acesso",
  texto: "(Mc 15:38)",
  resumo: "Jesus por nós reabriu a porta a Deus que o pecado havia fechado",
  conteudo: "(Mc 15:38)",
  video: ``,
  papel: {
    "id": 2,
    "nome": "Revista Informativa",
    "tela": "Títulos em destaque, subtítulos coloridos, blocos organizados e citações marcadas.",
    "arte": "Infográfico editorial refinado, ícones modernos, setas elegantes e fonte limpa.",
    "fundoImpressao": "Fundo branco; mix-blend-mode: multiply na tela.",
    "cssTexto": "background:#FFFFFF;color:#1f2933;font-family:'Segoe UI',Arial,sans-serif;line-height:1.75;border-top:5px solid #c0392b",
    "cssTitulos": "color:#c0392b;font-weight:800",
    "cssGravura": "mix-blend-mode:multiply",
    "cssImpressao": "background:#FFFFFF",
    "colunas": 1
  },
  abertura: `A Nossa Porta de Acesso
A humanidade foi criada para um relacionamento
com o nosso Criador, o nosso Deus e Pai. Quando o pecado destruiu esta possibilidade, Deus enviou o Seu Filho para tomar a penalidade de morte pelo nosso pecado.
O sacrifício de Jesus por nós reabriu a porta a Deus que
o pecado havia fechado.
A adoração no Templo nos dias de Jesus incluía um
lugar recluso, o Santo dos Santos. Somente o Sumo Sacerdote podia entrar lá para falar com Deus a favor do
povo (Hb 9:6-9). Ele era coberto por um grande e espesso tecido conhecido como “véu”.
A Bíblia revela que, quando Jesus morreu, o véu do
Templo que cobria o Santo dos Santos foi sobrenaturalmente rasgado em dois (Mc 15:38). O rasgamento deste
pesado tecido do véu de alto a baixo significa para nós
que, através da morte de Cristo, uma vez mais havia sido
aberta, por Deus, a porta de acesso entre Ele Mesmo e
toda a humanidade!`,
  secoes: [
  ]
 },

   
   
   
   
   
   
/* >>>><<<<<<<<<<<<<<<<<<<<<<<<>>>>>> COLE O PRÓXIMO TRECHO AQUI, ACIMA DESTA LINHA <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< */
];

/* ==========================================================
   DAQUI PARA BAIXO: FUNCIONAMENTO DO PAINEL (não precisa mexer)
   ========================================================== */
(function(){
  var css = `
body{overflow-x:hidden}
.destaque{margin:34px calc(50% - 50vw) 0;border-top:1px solid var(--gold-d);border-bottom:1px solid var(--gold-d);background:radial-gradient(ellipse 45% 160% at 0% 0%,rgba(212,161,50,.16),transparent 70%),linear-gradient(180deg,#1a1208,#0e0a06)}
.destaque + .grid{margin-top:40px}
.destaque-in{max-width:2000px;margin:0 auto;padding:32px clamp(24px,5vw,110px) 26px}
.destaque-topo{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:flex-start;justify-content:space-between}
.destaque-tag{display:flex;align-items:center;gap:10px;font-family:var(--ui);font-size:.72rem;font-weight:700;letter-spacing:.16em;color:var(--gold);margin-bottom:8px;text-transform:uppercase}
.destaque-tag::before{content:"";width:30px;height:2px;background:var(--gold)}
.destaque-titulo{font-family:var(--serif);font-size:clamp(1.8rem,2.6vw,2.4rem);font-weight:700;color:var(--text);margin:0;line-height:1.15}
.destaque-trava{font-family:var(--ui);font-size:.8rem;font-weight:600;color:var(--gold);background:transparent;border:1px solid var(--gold-d);padding:9px 16px;cursor:pointer}
.destaque-trava:hover{background:var(--panel-hover)}
.destaque-trava[aria-pressed="true"]{background:var(--gold);border-color:var(--gold);color:#1a1208}
.destaque-texto{margin:26px 0 0;min-height:200px;font-size:clamp(1.1rem,.55vw + .85rem,1.4rem);columns:460px 4;column-gap:64px;column-rule:1px solid var(--line)}
.destaque-texto p{orphans:3;widows:3}
.destaque-texto > :first-child{margin-top:0}
.destaque-texto .s3{break-after:avoid;margin:22px 0 8px}
.destaque-base{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;margin-top:22px;padding-top:16px;border-top:1px solid var(--line)}
.destaque-fonte{font-family:var(--ui);font-size:.8rem;color:var(--muted)}
.destaque-nav{display:flex;align-items:center;gap:12px}
.destaque-seta{width:36px;height:36px;border:1px solid var(--gold-d);background:transparent;color:var(--gold);font-size:1.2rem;line-height:1;cursor:pointer}
.destaque-seta:hover{background:var(--panel-hover)}
.destaque-dots{display:flex;gap:8px}
.destaque-dot{width:10px;height:10px;border-radius:50%;border:1px solid var(--gold);background:transparent;padding:0;cursor:pointer}
.destaque-dot.on{background:var(--gold)}
@media (max-width:560px){.destaque-in{padding:22px 16px 18px}.destaque-texto{min-height:0;column-width:auto}}
`;
  var estilo = document.createElement("style");
  estilo.textContent = css;
  document.head.appendChild(estilo);

  function esc(s){
    return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];
    });
  }
  function paragrafos(t){
    return String(t || "").trim().split(/\n\s*\n/).map(function(p){
      return p.trim() ? "<p>" + esc(p.trim()).replace(/\n/g, "<br>") + "</p>" : "";
    }).join("");
  }
  /* usa a mesma formatação dos cartões (listas, subtítulos) quando disponível */
  function formatar(t){
    try {
      if (typeof blocos === "function") return blocos(t);
    } catch (e) {}
    return paragrafos(t);
  }

  var lista = (window.JANELA_TEXTOS || []).map(function(e){
    var corpo = "";
    if (e.abertura) corpo += formatar(e.abertura);
    (e.secoes || []).forEach(function(s){
      if (!s || s.aprofundamento) return;
      if (s.titulo) corpo += '<h3 class="s3">' + esc(s.titulo) + '</h3>';
      corpo += formatar(s.texto);
    });
    return {
      etiqueta: String(e.etiqueta || e.texto || "").trim(),
      titulo:   String(e.titulo || "").trim(),
      fonte:    String(e.fonte || "").trim(),
      corpo:    corpo
    };
  }).filter(function(x){ return x.titulo && x.corpo; });

  if (!lista.length) return;

  var timer = null, i = 0, travado = false;

  function ligar(sec){
    var tag    = sec.querySelector(".destaque-tag");
    var titulo = sec.querySelector(".destaque-titulo");
    var texto  = sec.querySelector(".destaque-texto");
    var fonte  = sec.querySelector(".destaque-fonte");
    var dots   = sec.querySelector(".destaque-dots");
    var trava  = sec.querySelector(".destaque-trava");

    i = 0; travado = false;
    dots.innerHTML = lista.map(function(_, n){
      return '<button type="button" class="destaque-dot" data-n="' + n + '" aria-label="Trecho ' + (n + 1) + '"></button>';
    }).join("");

    function mostrar(n){
      i = (n + lista.length) % lista.length;
      var s = lista[i];
      tag.textContent = s.etiqueta;
      tag.style.display = s.etiqueta ? "" : "none";
      titulo.textContent = s.titulo;
      fonte.textContent = s.fonte;
      texto.innerHTML = s.corpo;
      Array.prototype.forEach.call(dots.children, function(d, k){
        d.classList.toggle("on", k === i);
      });
    }
    function agendar(){
      clearInterval(timer);
      timer = setInterval(function(){
        if (!document.getElementById("destaque")) { clearInterval(timer); return; }
        if (!travado) mostrar(i + 1);
      }, 15000);
    }

    sec.querySelector(".destaque-ant").onclick  = function(){ mostrar(i - 1); agendar(); };
    sec.querySelector(".destaque-prox").onclick = function(){ mostrar(i + 1); agendar(); };
    dots.onclick = function(ev){
      var b = ev.target.closest(".destaque-dot");
      if (b) { mostrar(Number(b.getAttribute("data-n"))); agendar(); }
    };
    trava.onclick = function(){
      travado = !travado;
      trava.setAttribute("aria-pressed", travado);
      trava.textContent = travado ? "🔓 Destravar leitura" : "🔒 Travar leitura";
    };

    mostrar(0);
    agendar();
  }

  function montar(){
    var app = document.getElementById("app");
    if (!app) return;
    var grid = app.querySelector(".grid");
    if (!grid) { clearInterval(timer); return; }
    if (document.getElementById("destaque")) return;

    var sec = document.createElement("section");
    sec.className = "destaque";
    sec.id = "destaque";
    sec.setAttribute("aria-label", "Leitura em destaque");
    sec.innerHTML =
      '<div class="destaque-in">' +
        '<div class="destaque-topo">' +
          '<div><span class="destaque-tag"></span><h2 class="destaque-titulo"></h2></div>' +
          '<button type="button" class="destaque-trava" aria-pressed="false">🔒 Travar leitura</button>' +
        '</div>' +
        '<div class="destaque-texto" aria-live="polite"></div>' +
        '<div class="destaque-base">' +
          '<span class="destaque-fonte"></span>' +
          '<div class="destaque-nav">' +
            '<button type="button" class="destaque-seta destaque-ant" aria-label="Trecho anterior">‹</button>' +
            '<span class="destaque-dots"></span>' +
            '<button type="button" class="destaque-seta destaque-prox" aria-label="Próximo trecho">›</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    grid.parentNode.insertBefore(sec, grid);
    ligar(sec);
  }

  var app = document.getElementById("app");
  if (!app) return;
  montar();
  new MutationObserver(montar).observe(app, { childList: true });
})();
