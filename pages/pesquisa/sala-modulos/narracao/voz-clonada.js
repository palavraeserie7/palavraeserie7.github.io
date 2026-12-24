
/* voz-clonada.js — Banco de vozes (qualquer voz) dentro da Narração própria.
   Fala com o motor local (servidor_voz.py em 127.0.0.1:8000, no computador
   do Adilson). Nada da amostra nem do texto sai para a internet.
   Painel próprio, injetado sem tocar nos outros módulos: lê o texto do
   passo 1 (#bruto) ou do passo 3 (#texto) só quando ele clica em usar.
   Áudio gerado é voz de IA com marca de água inaudível do Chatterbox:
   declarar como voz gerada onde for publicado. Só cadastrar voz de quem
   autorizou. */
(function () {
  "use strict";
  var BASE = "http://127.0.0.1:8000";
  var CABECALHO = { "X-Motor-Voz": "1" };

  function el(tag, texto, estilo) {
    var e = document.createElement(tag);
    if (texto) e.textContent = texto;
    if (estilo) e.setAttribute("style", estilo);
    return e;
  }
  function rotulo(texto, campo) {
    var l = el("label", texto, "display:block;margin:.6rem 0 .25rem;font-weight:600");
    l.appendChild(document.createElement("br"));
    l.appendChild(campo);
    return l;
  }
  function campoEstilo(extra) {
    return "width:100%;box-sizing:border-box;padding:.5rem;border-radius:.4rem;" +
      "border:1px solid #8a7a5a;background:inherit;color:inherit;" + (extra || "");
  }
  function botao(texto, principal) {
    return el("button", texto,
      "padding:.55rem 1rem;border-radius:.45rem;border:1px solid #8a7a5a;cursor:pointer;" +
      (principal ? "background:#b8860b;color:#fff;font-weight:700" : "background:transparent;color:inherit"));
  }

  var secao = el("section", null,
    "margin:1.2rem 0;padding:1rem;border:1px solid #8a7a5a;border-radius:.7rem");
  secao.id = "bancoVozes";
  secao.appendChild(el("h2", "Banco de vozes — qualquer voz (motor local)"));
  secao.appendChild(el("p",
    "Cadastre a amostra limpa de uma voz autorizada (10 a 20 segundos, sem " +
    "música nem ruído) e o motor, neste computador, lê qualquer texto com " +
    "ela, nas pausas da norma. A amostra e o texto não saem daqui."));

  var estado = el("p", "Motor local: a verificar…", "font-weight:700");
  var btnVerificar = botao("Verificar motor");
  secao.appendChild(estado);
  secao.appendChild(btnVerificar);

  // ---- cadastrar voz
  var nome = el("input"); nome.type = "text"; nome.maxLength = 60;
  nome.placeholder = "Ex.: Adilson, Flavia, Narrador convidado";
  nome.setAttribute("style", campoEstilo());
  var estilo = el("input"); estilo.type = "text"; estilo.maxLength = 60;
  estilo.value = "Natural / Devocional"; estilo.setAttribute("style", campoEstilo());
  var idioma = el("select"); idioma.setAttribute("style", campoEstilo());
  [["pt", "Português"], ["en", "Inglês"], ["es", "Espanhol"], ["fr", "Francês"],
   ["it", "Italiano"], ["de", "Alemão"], ["he", "Hebraico"], ["el", "Grego"]
  ].forEach(function (par) {
    var o = el("option", par[1]); o.value = par[0]; idioma.appendChild(o);
  });
  var amostra = el("input"); amostra.type = "file";
  amostra.accept = "audio/*,.wav,.mp3,.flac,.ogg,.m4a";
  var autorizacao = el("input"); autorizacao.type = "checkbox";
  var rotAutorizacao = el("label", null, "display:block;margin:.6rem 0");
  rotAutorizacao.appendChild(autorizacao);
  rotAutorizacao.appendChild(document.createTextNode(
    " Tenho autorização de quem fala nesta amostra para gerar narrações com a voz dela."));
  var btnCadastrar = botao("Cadastrar voz no banco", true);

  secao.appendChild(el("h3", "1. Cadastrar uma voz"));
  secao.appendChild(rotulo("Nome da voz", nome));
  secao.appendChild(rotulo("Estilo", estilo));
  secao.appendChild(rotulo("Idioma da amostra (a leitura sai neste idioma)", idioma));
  secao.appendChild(rotulo("Amostra de voz (ficheiro de áudio limpo)", amostra));
  secao.appendChild(rotAutorizacao);
  secao.appendChild(btnCadastrar);

  // ---- gerar narração
  var vozes = el("select"); vozes.setAttribute("style", campoEstilo());
  var btnApagar = botao("Apagar voz selecionada do banco");
  var texto = el("textarea"); texto.rows = 8;
  texto.placeholder = "Cole aqui o texto que a voz vai ler…";
  texto.setAttribute("style", campoEstilo());
  var btnUsarTexto = botao("Usar o texto do passo 1");
  function deslizador(min, max, passo, valor) {
    var i = el("input"); i.type = "range";
    i.min = min; i.max = max; i.step = passo; i.value = valor;
    i.setAttribute("style", "width:100%");
    return i;
  }
  var emocao = deslizador(0.2, 0.8, 0.05, 0.5);
  var timbre = deslizador(0.3, 0.7, 0.05, 0.5);
  var pausas = deslizador(50, 150, 5, 100);
  var btnGerar = botao("Gerar narração com esta voz", true);
  var btnCancelar = botao("Cancelar espera");
  btnCancelar.disabled = true;
  var aviso = el("p", "", "min-height:1.2em");
  var previa = el("audio"); previa.controls = true;
  previa.setAttribute("style", "display:none;width:100%;margin:.6rem 0");
  var btnBaixar = botao("Baixar WAV gerado");
  btnBaixar.disabled = true;

  secao.appendChild(el("h3", "2. Gerar narração"));
  secao.appendChild(rotulo("Voz do banco", vozes));
  secao.appendChild(btnApagar);
  secao.appendChild(rotulo("Texto para ler", texto));
  secao.appendChild(btnUsarTexto);
  secao.appendChild(rotulo("Expressividade (esquerda calma, direita expressiva)", emocao));
  secao.appendChild(rotulo("Fidelidade ao timbre da amostra", timbre));
  secao.appendChild(rotulo("Pausas da norma (100% = tempos da norma)", pausas));
  var linha = el("div", null, "display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.8rem");
  linha.appendChild(btnGerar); linha.appendChild(btnCancelar); linha.appendChild(btnBaixar);
  secao.appendChild(linha);
  secao.appendChild(aviso);
  secao.appendChild(previa);
  secao.appendChild(el("p",
    "O áudio gerado é voz de IA (com marca de água inaudível do motor). " +
    "Ao publicar, declare que a narração foi gerada com a voz autorizada."));

  // Entra antes da Pasta de arquivos, se existir; senão no fim da página.
  var titulos = document.querySelectorAll("h2");
  var destino = null;
  for (var i = 0; i < titulos.length; i++) {
    if (/Pasta de arquivos/.test(titulos[i].textContent)) { destino = titulos[i]; break; }
  }
  if (destino && destino.parentNode) destino.parentNode.insertBefore(secao, destino);
  else document.body.appendChild(secao);

  function dizer(msg) { aviso.textContent = msg; }
  function erroAmigavel(e) {
    if (e && e.name === "AbortError") return "Espera cancelada. O motor pode ainda terminar o que começou.";
    return "Motor local não respondeu. Ele está ligado neste computador? " +
      "(janela do servidor_voz.py aberta) Se o navegador perguntar, permita o acesso à rede local.";
  }
  function pedir(caminho, opcoes) {
    opcoes = opcoes || {};
    opcoes.headers = Object.assign({}, CABECALHO, opcoes.headers || {});
    return fetch(BASE + caminho, opcoes).then(function (r) {
      if (!r.ok) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          throw new Error(j.detail || ("Erro " + r.status + " no motor local."));
        });
      }
      return r;
    });
  }

  function atualizarVozes(selecionarId) {
    return pedir("/vozes").then(function (r) { return r.json(); }).then(function (j) {
      vozes.textContent = "";
      (j.vozes || []).forEach(function (v) {
        var o = el("option", v.nome + " — " + (v.estilo || "") +
          " (" + v.duracao + " s, " + v.idioma + ")");
        o.value = v.id;
        vozes.appendChild(o);
      });
      if (selecionarId) vozes.value = selecionarId;
      if (!vozes.options.length) {
        var o = el("option", "Nenhuma voz cadastrada ainda"); o.value = "";
        vozes.appendChild(o);
      }
    });
  }

  function verificar() {
    estado.textContent = "Motor local: a verificar…";
    return pedir("/status").then(function (r) { return r.json(); }).then(function (j) {
      estado.textContent = "Motor local: ligado (" + j.dispositivo + "), " +
        j.total_vozes + " voz(es) no banco" +
        (j.modelo_carregado ? "." : ". O modelo carrega na primeira geração e pode demorar.");
      return atualizarVozes();
    }).catch(function () {
      estado.textContent = "Motor local: desligado. Ligue o servidor_voz.py neste computador e clique em Verificar motor.";
    });
  }
  btnVerificar.addEventListener("click", verificar);

  btnCadastrar.addEventListener("click", function () {
    if (!nome.value.trim()) { dizer("Dê um nome à voz."); return; }
    if (!amostra.files || !amostra.files[0]) { dizer("Escolha o ficheiro da amostra."); return; }
    if (!autorizacao.checked) { dizer("Confirme a autorização de quem fala."); return; }
    var dados = new FormData();
    dados.append("nome", nome.value.trim());
    dados.append("estilo", estilo.value.trim() || "Natural / Devocional");
    dados.append("idioma", idioma.value);
    dados.append("autorizacao", "sim");
    dados.append("arquivo", amostra.files[0]);
    btnCadastrar.disabled = true;
    dizer("A cadastrar a voz…");
    pedir("/vozes/cadastrar", { method: "POST", body: dados })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        dizer("Voz cadastrada: " + j.voz.nome + (j.aviso ? " " + j.aviso : ""));
        autorizacao.checked = false;
        return atualizarVozes(j.voz.id);
      })
      .catch(function (e) { dizer(e.message || erroAmigavel(e)); })
      .then(function () { btnCadastrar.disabled = false; });
  });

  btnApagar.addEventListener("click", function () {
    if (!vozes.value) { dizer("Nenhuma voz selecionada."); return; }
    var rotuloVoz = vozes.options[vozes.selectedIndex].textContent;
    if (!window.confirm("Apagar do banco a voz “" + rotuloVoz + "”? A amostra guardada no computador é apagada.")) return;
    pedir("/vozes/" + encodeURIComponent(vozes.value), { method: "DELETE" })
      .then(function () { dizer("Voz apagada do banco."); return atualizarVozes(); })
      .catch(function (e) { dizer(e.message || erroAmigavel(e)); });
  });

  btnUsarTexto.addEventListener("click", function () {
    var bruto = document.getElementById("bruto");
    var passo3 = document.getElementById("texto");
    var valor = (bruto && bruto.value.trim()) || (passo3 && passo3.value.trim()) || "";
    if (!valor) { dizer("O passo 1 está vazio. Cole o texto lá ou aqui."); return; }
    texto.value = valor;
    dizer("Texto do passo 1 copiado para cá. Confira antes de gerar.");
  });

  var controlador = null, urlGerado = null, relogio = null;
  btnCancelar.addEventListener("click", function () {
    if (controlador) controlador.abort();
  });
  btnGerar.addEventListener("click", function () {
    if (!vozes.value) { dizer("Cadastre e selecione uma voz primeiro."); return; }
    if (!texto.value.trim()) { dizer("Cole o texto para ler."); return; }
    var dados = new FormData();
    dados.append("voz_id", vozes.value);
    dados.append("texto", texto.value);
    dados.append("exagero_emocao", emocao.value);
    dados.append("fidelidade_timbre", timbre.value);
    dados.append("escala_pausas", String(Number(pausas.value) / 100));
    controlador = ("AbortController" in window) ? new AbortController() : null;
    btnGerar.disabled = true; btnCancelar.disabled = false; btnBaixar.disabled = true;
    var inicio = Date.now();
    dizer("A gerar… 0 s (texto longo demora; na primeira vez o modelo ainda carrega)");
    relogio = setInterval(function () {
      dizer("A gerar… " + Math.round((Date.now() - inicio) / 1000) + " s");
    }, 1000);
    pedir("/sintetizar", {
      method: "POST", body: dados,
      signal: controlador ? controlador.signal : undefined
    }).then(function (r) { return r.blob(); }).then(function (blob) {
      if (urlGerado) URL.revokeObjectURL(urlGerado);
      urlGerado = URL.createObjectURL(blob);
      previa.src = urlGerado;
      previa.style.display = "block";
      btnBaixar.disabled = false;
      dizer("Narração gerada. Ouça na prévia e baixe o WAV se estiver boa.");
    }).catch(function (e) {
      dizer(e && e.message && e.name !== "AbortError" ? e.message : erroAmigavel(e));
    }).then(function () {
      clearInterval(relogio);
      btnGerar.disabled = false; btnCancelar.disabled = true; controlador = null;
    });
  });
  btnBaixar.addEventListener("click", function () {
    if (!urlGerado) return;
    var a = el("a"); a.href = urlGerado; a.download = "narracao-voz-clonada.wav";
    document.body.appendChild(a); a.click(); a.remove();
  });

  verificar();
})();
