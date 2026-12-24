/* voz-clonada.js — Banco de vozes (qualquer voz) dentro da Narração própria.
   Versão modal (Código 2 incorporado): botão na página abre o estúdio de
   clonagem; cadastrar gravando no microfone ou subindo ficheiro; gerar a
   narração e ENVIAR PARA A NARRAÇÃO, onde ela entra como o áudio do passo 3
   (gravacaoBlob) e passa pelo fluxo que já existe — AJUSTAR PAUSAS, limpeza
   (limpeza.js), master broadcast (master.js) e trilha com ducking
   (trilha.js) — sem tocar nos outros módulos.
   Fala com o motor local (servidor_voz.py em 127.0.0.1:8000, no computador
   do Adilson). Amostra e texto não saem para a internet.
   A amostra é convertida para WAV mono no navegador antes de enviar: a
   gravação do microfone sai em WebM e o motor não lê WebM/M4A.
   Áudio gerado é voz de IA com marca de água inaudível do Chatterbox:
   declarar como voz gerada onde for publicado. Só cadastrar voz autorizada.
   Carregar DEPOIS de interface.js (usa lerInfoArquivo/atualizarLuzes). */
(function () {
  "use strict";
  if (window.BancoVozes) return; // carregado duas vezes: não duplicar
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
      "border:1px solid #8a7a5a;background:rgba(255,255,255,.06);color:inherit;" + (extra || "");
  }
  function botao(texto, principal) {
    var b = el("button", texto,
      "padding:.55rem 1rem;border-radius:.45rem;border:1px solid #8a7a5a;cursor:pointer;font:inherit;" +
      (principal ? "background:#b8860b;color:#fff;font-weight:700" : "background:transparent;color:inherit"));
    b.type = "button";
    return b;
  }
  function caixa(titulo) {
    var d = el("div", null,
      "border:1px solid #8a7a5a;border-radius:.6rem;padding:.8rem;margin-bottom:.9rem");
    d.appendChild(el("h3", titulo, "margin:.1rem 0 .5rem;font-size:1rem"));
    return d;
  }

  // ---------- botão na página ----------
  var secao = el("section", null,
    "margin:1.2rem 0;padding:1rem;border:1px solid #8a7a5a;border-radius:.7rem");
  secao.id = "bancoVozes";
  secao.appendChild(el("h2", "Banco de vozes — qualquer voz (motor local)"));
  secao.appendChild(el("p",
    "Cadastre a amostra limpa de uma voz autorizada (10 a 20 segundos, sem " +
    "música nem ruído) e o motor, neste computador, lê qualquer texto com " +
    "ela, nas pausas da norma. Depois envie a narração gerada para o passo 3 " +
    "e ela passa pela limpeza, master e trilha como uma gravação sua."));
  var estado = el("p", "Motor local: a verificar…", "font-weight:700");
  var btnAbrir = botao("🎙 Abrir o Banco de Vozes (Clonagem de Voz — Motor GPU)", true);
  var btnVerificar = botao("Verificar motor");
  var linhaTopo = el("div", null, "display:flex;gap:.6rem;flex-wrap:wrap");
  linhaTopo.appendChild(btnAbrir);
  linhaTopo.appendChild(btnVerificar);
  secao.appendChild(estado);
  secao.appendChild(linhaTopo);

  var titulos = document.querySelectorAll("h2");
  var destino = null;
  for (var i = 0; i < titulos.length; i++) {
    if (/Pasta de arquivos/.test(titulos[i].textContent)) { destino = titulos[i]; break; }
  }
  if (destino && destino.parentNode) destino.parentNode.insertBefore(secao, destino);
  else document.body.appendChild(secao);

  // ---------- modal ----------
  var modal = el("div", null,
    "display:none;position:fixed;inset:0;z-index:9999;background:rgba(12,10,7,.97);" +
    "color:#f0e6d2;font-family:Georgia,serif;overflow:auto");
  modal.id = "modalBancoVozes";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-label", "Banco de vozes — clonagem de voz");
  var grade = el("div", null,
    "display:flex;gap:1rem;flex-wrap:wrap;max-width:1180px;margin:0 auto;padding:1rem");
  var colunaEsq = el("div", null, "flex:1 1 340px;min-width:300px");
  var colunaDir = el("div", null, "flex:2 1 420px;min-width:320px");
  grade.appendChild(colunaEsq);
  grade.appendChild(colunaDir);
  modal.appendChild(grade);
  document.body.appendChild(modal);

  var cabeca = el("div", null, "display:flex;justify-content:space-between;align-items:start;gap:1rem");
  var cabecaTxt = el("div");
  cabecaTxt.appendChild(el("h2", "Banco de Vozes", "margin:.1rem 0"));
  var estadoModal = el("p", "Motor local: a verificar…", "margin:.2rem 0;font-weight:700");
  cabecaTxt.appendChild(estadoModal);
  var btnFechar = botao("✕ Fechar (Esc)");
  cabeca.appendChild(cabecaTxt);
  cabeca.appendChild(btnFechar);
  colunaEsq.appendChild(cabeca);

  // ----- cadastrar
  var cxCadastro = caixa("1. Cadastrar uma voz no banco");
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
  var btnGravar = botao("● Gravar amostra no microfone");
  var amostraArq = el("input"); amostraArq.type = "file";
  amostraArq.accept = "audio/*,.wav,.mp3,.flac,.ogg,.m4a,.webm";
  var infoAmostra = el("p", "Grave ou suba de 10 a 20 segundos só com a voz, sem música, eco nem chiado.",
    "margin:.5rem 0");
  var previaAmostra = el("audio"); previaAmostra.controls = true;
  previaAmostra.setAttribute("style", "display:none;width:100%;margin:.4rem 0");
  var autorizacao = el("input"); autorizacao.type = "checkbox";
  var rotAutorizacao = el("label", null, "display:block;margin:.6rem 0");
  rotAutorizacao.appendChild(autorizacao);
  rotAutorizacao.appendChild(document.createTextNode(
    " Tenho autorização de quem fala nesta amostra para gerar narrações com a voz dela."));
  var btnCadastrar = botao("+ Salvar voz no banco local", true);
  btnCadastrar.disabled = true;

  cxCadastro.appendChild(rotulo("Nome da voz", nome));
  cxCadastro.appendChild(rotulo("Estilo", estilo));
  cxCadastro.appendChild(rotulo("Idioma da amostra (a leitura sai neste idioma)", idioma));
  var linhaAmostra = el("div", null, "display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin-top:.6rem");
  linhaAmostra.appendChild(btnGravar);
  linhaAmostra.appendChild(amostraArq);
  cxCadastro.appendChild(linhaAmostra);
  cxCadastro.appendChild(infoAmostra);
  cxCadastro.appendChild(previaAmostra);
  cxCadastro.appendChild(rotAutorizacao);
  cxCadastro.appendChild(btnCadastrar);
  colunaEsq.appendChild(cxCadastro);

  // ----- vozes do banco
  var cxVozes = caixa("2. Selecione a voz para narrar");
  var listaVozes = el("div", null, "display:flex;flex-direction:column;gap:.45rem");
  var btnApagar = botao("Apagar voz selecionada do banco");
  cxVozes.appendChild(listaVozes);
  cxVozes.appendChild(el("p", "", "margin:.4rem 0"));
  cxVozes.appendChild(btnApagar);
  colunaEsq.appendChild(cxVozes);

  // ----- gerar
  colunaDir.appendChild(el("h2", "Estúdio de Narração Neural", "margin:.1rem 0"));
  var vozAtiva = el("p", "Voz ativa: nenhuma selecionada", "margin:.2rem 0 .6rem");
  colunaDir.appendChild(vozAtiva);
  var texto = el("textarea"); texto.rows = 10;
  texto.placeholder = "Cole aqui o texto que a voz vai ler…";
  texto.setAttribute("style", campoEstilo("font-size:1.05rem;line-height:1.55"));
  var btnUsarTexto = botao("Usar o texto do passo 1");
  function deslizador(min, max, passo, valor) {
    var inp = el("input"); inp.type = "range";
    inp.min = min; inp.max = max; inp.step = passo; inp.value = valor;
    inp.setAttribute("style", "width:100%");
    return inp;
  }
  var emocao = deslizador(0.2, 0.85, 0.05, 0.45);
  var timbre = deslizador(0.3, 0.75, 0.05, 0.55);
  var pausas = deslizador(50, 150, 5, 100);
  var btnGerar = botao("▶ Gerar narração com esta voz", true);
  var btnCancelar = botao("Cancelar espera");
  btnCancelar.disabled = true;
  var btnEnviar = botao("＋ Enviar para a Narração (passo 3)", true);
  btnEnviar.disabled = true;
  var btnBaixar = botao("Baixar WAV gerado");
  btnBaixar.disabled = true;
  var aviso = el("p", "Aguardando comando…", "min-height:1.2em;font-weight:600");
  var previa = el("audio"); previa.controls = true;
  previa.setAttribute("style", "display:none;width:100%;margin:.6rem 0");

  colunaDir.appendChild(rotulo("Texto para ler", texto));
  colunaDir.appendChild(btnUsarTexto);
  colunaDir.appendChild(rotulo("Expressividade / emoção (esquerda calma e solene, direita expressiva)", emocao));
  colunaDir.appendChild(rotulo("Fidelidade ao timbre da amostra", timbre));
  colunaDir.appendChild(rotulo("Pausas da norma (100% = tempos da norma)", pausas));
  var linhaAcoes = el("div", null, "display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.8rem");
  linhaAcoes.appendChild(btnGerar);
  linhaAcoes.appendChild(btnCancelar);
  linhaAcoes.appendChild(btnEnviar);
  linhaAcoes.appendChild(btnBaixar);
  colunaDir.appendChild(linhaAcoes);
  colunaDir.appendChild(aviso);
  colunaDir.appendChild(previa);
  colunaDir.appendChild(el("p",
    "Enviar para a Narração põe o áudio gerado como o áudio do passo 3, com o " +
    "texto acima no campo do passo 3. Aí o AJUSTAR PAUSAS passa pela limpeza, " +
    "master e trilha conforme as caixas marcadas. As pausas já vêm da norma; " +
    "áudio gerado é limpo — tratamentos pesados (limpar fundo, supressão " +
    "neural, remover eco, preencher pausas com ruído) podem sujar, desmarque " +
    "se estiverem marcados. O áudio é voz de IA (marca de água inaudível do " +
    "motor): ao publicar, declare que a narração foi gerada com a voz autorizada."));

  // ---------- estado e rede ----------
  var vozesBanco = [], vozSelecionadaId = "", amostraWav = null, amostraNome = "";
  var blobGerado = null, urlGerado = null, urlAmostra = null;
  var controlador = null, relogio = null;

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
  function vozAtual() {
    for (var k = 0; k < vozesBanco.length; k++)
      if (vozesBanco[k].id === vozSelecionadaId) return vozesBanco[k];
    return null;
  }
  function pintarVozes() {
    listaVozes.textContent = "";
    if (!vozesBanco.length) {
      listaVozes.appendChild(el("p", "Nenhuma voz cadastrada ainda. Cadastre a primeira acima."));
    }
    vozesBanco.forEach(function (v) {
      var ativa = v.id === vozSelecionadaId;
      var b = botao((ativa ? "● " : "○ ") + v.nome + " — " + (v.estilo || "") +
        " (" + v.duracao + " s, " + v.idioma + ")", ativa);
      b.setAttribute("style", b.getAttribute("style") + ";text-align:left;width:100%");
      b.addEventListener("click", function () {
        vozSelecionadaId = v.id;
        pintarVozes();
      });
      listaVozes.appendChild(b);
    });
    var atual = vozAtual();
    vozAtiva.textContent = "Voz ativa: " + (atual ? atual.nome : "nenhuma selecionada");
  }
  function atualizarVozes(selecionarId) {
    return pedir("/vozes").then(function (r) { return r.json(); }).then(function (j) {
      vozesBanco = j.vozes || [];
      if (selecionarId) vozSelecionadaId = selecionarId;
      if (!vozAtual()) vozSelecionadaId = vozesBanco.length ? vozesBanco[0].id : "";
      pintarVozes();
    });
  }
  function verificar() {
    estado.textContent = "Motor local: a verificar…";
    estadoModal.textContent = estado.textContent;
    return pedir("/status").then(function (r) { return r.json(); }).then(function (j) {
      var msg = "Motor local: ligado (" + j.dispositivo + "), " +
        j.total_vozes + " voz(es) no banco" +
        (j.modelo_carregado ? "." : ". O modelo carrega na primeira geração e pode demorar.");
      estado.textContent = msg;
      estadoModal.textContent = msg;
      return atualizarVozes();
    }).catch(function () {
      var msg = "Motor local: desligado. Ligue o servidor_voz.py neste computador e clique em Verificar motor.";
      estado.textContent = msg;
      estadoModal.textContent = msg;
    });
  }
  btnVerificar.addEventListener("click", verificar);

  function abrir() {
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
    verificar();
    nome.focus();
  }
  function fechar() {
    pararGravacaoAmostra();
    modal.style.display = "none";
    document.body.style.overflow = "";
    btnAbrir.focus();
  }
  btnAbrir.addEventListener("click", abrir);
  btnFechar.addEventListener("click", fechar);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.style.display === "block") fechar();
  });

  // ---------- amostra: converter para WAV mono ----------
  function bufferParaWavMono(buf, maxSeg) {
    var taxa = buf.sampleRate;
    var total = Math.min(buf.length, Math.round(taxa * maxSeg));
    var canais = [];
    for (var c = 0; c < buf.numberOfChannels; c++) canais.push(buf.getChannelData(c));
    var bytes = 44 + total * 2;
    var dados = new ArrayBuffer(bytes);
    var vista = new DataView(dados);
    function escreverTexto(pos, s) {
      for (var k = 0; k < s.length; k++) vista.setUint8(pos + k, s.charCodeAt(k));
    }
    escreverTexto(0, "RIFF"); vista.setUint32(4, bytes - 8, true);
    escreverTexto(8, "WAVE"); escreverTexto(12, "fmt ");
    vista.setUint32(16, 16, true); vista.setUint16(20, 1, true);
    vista.setUint16(22, 1, true); vista.setUint32(24, taxa, true);
    vista.setUint32(28, taxa * 2, true); vista.setUint16(32, 2, true);
    vista.setUint16(34, 16, true); escreverTexto(36, "data");
    vista.setUint32(40, total * 2, true);
    for (var n = 0; n < total; n++) {
      var soma = 0;
      for (var ch = 0; ch < canais.length; ch++) soma += canais[ch][n];
      var amostra = Math.max(-1, Math.min(1, soma / canais.length));
      vista.setInt16(44 + n * 2, amostra < 0 ? amostra * 0x8000 : amostra * 0x7fff, true);
    }
    return new Blob([dados], { type: "audio/wav" });
  }
  function prepararAmostra(blob, origem) {
    infoAmostra.textContent = "A ler a amostra (" + origem + ")…";
    btnCadastrar.disabled = true;
    var AC = window.AudioContext || window.webkitAudioContext;
    var ac = new AC();
    return blob.arrayBuffer()
      .then(function (ab) { return ac.decodeAudioData(ab); })
      .then(function (buf) {
        var dur = buf.duration;
        if (dur < 3) {
          amostraWav = null;
          infoAmostra.textContent = "Amostra curta demais (" + dur.toFixed(1) +
            " s). Grave de 10 a 20 segundos de fala.";
          return;
        }
        amostraWav = bufferParaWavMono(buf, 30);
        amostraNome = origem;
        if (urlAmostra) URL.revokeObjectURL(urlAmostra);
        urlAmostra = URL.createObjectURL(amostraWav);
        previaAmostra.src = urlAmostra;
        previaAmostra.style.display = "block";
        infoAmostra.textContent = "Amostra pronta: " + origem + ", " +
          Math.min(dur, 30).toFixed(1).replace(".", ",") + " s" +
          (dur > 30 ? " (cortada nos primeiros 30 s)" : "") +
          ". Ouça: só a voz, sem música nem ruído. Depois confirme a autorização e salve.";
        btnCadastrar.disabled = false;
      })
      .catch(function () {
        amostraWav = null;
        infoAmostra.textContent = "Não consegui ler este áudio. Tente WAV, MP3 ou grave no microfone.";
      })
      .then(function () { if (ac.close) ac.close(); });
  }
  amostraArq.addEventListener("change", function () {
    var f = amostraArq.files && amostraArq.files[0];
    if (f) prepararAmostra(f, f.name);
  });

  var gravador = null, pedacos = [], fluxoMic = null, timerGrav = null, segGrav = 0;
  function pararGravacaoAmostra() {
    if (gravador && gravador.state === "recording") gravador.stop();
  }
  btnGravar.addEventListener("click", function () {
    if (gravador && gravador.state === "recording") { pararGravacaoAmostra(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      infoAmostra.textContent = "Este navegador não grava pelo microfone aqui. Suba um ficheiro de amostra.";
      return;
    }
    navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    }).then(function (fluxo) {
      fluxoMic = fluxo;
      pedacos = [];
      gravador = new MediaRecorder(fluxo);
      gravador.ondataavailable = function (ev) { if (ev.data.size > 0) pedacos.push(ev.data); };
      gravador.onstop = function () {
        clearInterval(timerGrav);
        if (fluxoMic) fluxoMic.getTracks().forEach(function (t) { t.stop(); });
        fluxoMic = null;
        btnGravar.textContent = "● Gravar amostra no microfone";
        var blob = new Blob(pedacos, { type: gravador.mimeType || "audio/webm" });
        prepararAmostra(blob, "gravação do microfone");
      };
      gravador.start();
      segGrav = 0;
      btnGravar.textContent = "■ Parar gravação (0 s)";
      timerGrav = setInterval(function () {
        segGrav++;
        btnGravar.textContent = "■ Parar gravação (" + segGrav + " s)" +
          (segGrav >= 10 && segGrav <= 20 ? " — tempo bom" : "");
        if (segGrav >= 30) pararGravacaoAmostra();
      }, 1000);
      infoAmostra.textContent = "A gravar… fale de 10 a 20 segundos, perto do microfone, sem música.";
    }).catch(function (e) {
      infoAmostra.textContent = "Não consegui usar o microfone: " + e.message +
        ". Permita o acesso ou suba um ficheiro. (Sem microfone no computador, grave no celular e suba o ficheiro.)";
    });
  });

  btnCadastrar.addEventListener("click", function () {
    if (!nome.value.trim()) { dizer("Dê um nome à voz."); nome.focus(); return; }
    if (!amostraWav) { dizer("Grave ou suba a amostra primeiro."); return; }
    if (!autorizacao.checked) { dizer("Confirme a autorização de quem fala."); return; }
    var dados = new FormData();
    dados.append("nome", nome.value.trim());
    dados.append("estilo", estilo.value.trim() || "Natural / Devocional");
    dados.append("idioma", idioma.value);
    dados.append("autorizacao", "sim");
    dados.append("arquivo", amostraWav, "amostra.wav");
    btnCadastrar.disabled = true;
    dizer("A cadastrar a voz…");
    pedir("/vozes/cadastrar", { method: "POST", body: dados })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        dizer("Voz cadastrada e selecionada: " + j.voz.nome + (j.aviso ? " " + j.aviso : ""));
        autorizacao.checked = false;
        return atualizarVozes(j.voz.id).then(verificarSemVozes);
      })
      .catch(function (e) { dizer(e.message || erroAmigavel(e)); })
      .then(function () { btnCadastrar.disabled = !amostraWav; });
  });
  function verificarSemVozes() {
    // Atualiza só a linha de estado, sem mexer na seleção feita.
    return pedir("/status").then(function (r) { return r.json(); }).then(function (j) {
      var msg = "Motor local: ligado (" + j.dispositivo + "), " + j.total_vozes + " voz(es) no banco.";
      estado.textContent = msg;
      estadoModal.textContent = msg;
    }).catch(function () {});
  }

  btnApagar.addEventListener("click", function () {
    var atual = vozAtual();
    if (!atual) { dizer("Nenhuma voz selecionada."); return; }
    if (!window.confirm("Apagar do banco a voz “" + atual.nome +
      "”? A amostra guardada no computador é apagada.")) return;
    pedir("/vozes/" + encodeURIComponent(atual.id), { method: "DELETE" })
      .then(function () {
        dizer("Voz apagada do banco.");
        vozSelecionadaId = "";
        return atualizarVozes().then(verificarSemVozes);
      })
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

  btnCancelar.addEventListener("click", function () {
    if (controlador) controlador.abort();
  });
  btnGerar.addEventListener("click", function () {
    var atual = vozAtual();
    if (!atual) { dizer("Cadastre e selecione uma voz primeiro."); return; }
    if (!texto.value.trim()) { dizer("Cole o texto para ler."); texto.focus(); return; }
    var dados = new FormData();
    dados.append("voz_id", atual.id);
    dados.append("texto", texto.value);
    dados.append("exagero_emocao", emocao.value);
    dados.append("fidelidade_timbre", timbre.value);
    dados.append("escala_pausas", String(Number(pausas.value) / 100));
    controlador = ("AbortController" in window) ? new AbortController() : null;
    btnGerar.disabled = true; btnCancelar.disabled = false;
    btnEnviar.disabled = true; btnBaixar.disabled = true;
    var inicio = Date.now();
    dizer("A gerar… 0 s (texto longo demora; na primeira vez o modelo ainda carrega)");
    relogio = setInterval(function () {
      dizer("A gerar… " + Math.round((Date.now() - inicio) / 1000) + " s");
    }, 1000);
    pedir("/sintetizar", {
      method: "POST", body: dados,
      signal: controlador ? controlador.signal : undefined
    }).then(function (r) { return r.blob(); }).then(function (blob) {
      blobGerado = blob;
      if (urlGerado) URL.revokeObjectURL(urlGerado);
      urlGerado = URL.createObjectURL(blob);
      previa.src = urlGerado;
      previa.style.display = "block";
      btnEnviar.disabled = false;
      btnBaixar.disabled = false;
      dizer("Narração gerada com a voz " + atual.nome +
        ". Ouça na prévia; estando boa, envie para a Narração (passo 3) ou baixe o WAV.");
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

  // ---------- enviar para a Narração (passo 3 → limpeza/master/trilha) ----------
  btnEnviar.addEventListener("click", function () {
    if (!blobGerado) { dizer("Gere a narração primeiro."); return; }
    var campoArq = document.getElementById("arquivo");
    var campoTexto = document.getElementById("texto");
    if (!campoArq || !campoTexto) {
      dizer("Esta página não é a Narração própria; baixe o WAV e carregue-o no passo 3.");
      return;
    }
    var jaTem = (campoArq.files && campoArq.files[0]) || window.gravacaoBlob;
    if (jaTem && !window.confirm(
      "Já há um áudio carregado no passo 3. Substituir pela narração gerada?")) return;
    var atual = vozAtual();
    var nomeAudio = "Narração gerada — voz clonada" + (atual ? " (" + atual.nome + ")" : "");
    window.gravacaoBlob = blobGerado;
    campoArq.value = "";
    campoTexto.value = texto.value;
    var bruto = document.getElementById("bruto");
    if (bruto && !bruto.value.trim()) bruto.value = texto.value;
    var pg = document.getElementById("previaGrav");
    if (pg) { pg.src = urlGerado; pg.style.display = "block"; }
    if (typeof window.lerInfoArquivo === "function") window.lerInfoArquivo(blobGerado, nomeAudio);
    if (typeof window.atualizarLuzes === "function") window.atualizarLuzes();
    var pesados = [];
    [["limparFundo", "Limpar ruído de fundo"],
     ["supressaoNeural", "Supressão Neural de Ruído"],
     ["removerEco", "Remover eco de sala"],
     ["usarRT", "Preencher pausas com ruído de fundo"]
    ].forEach(function (par) {
      var c = document.getElementById(par[0]);
      if (c && c.checked) pesados.push(par[1]);
    });
    var status = document.getElementById("status");
    if (status) status.textContent =
      "Narração gerada entrou no passo 3. Confira as caixas de limpeza/master/trilha " +
      "e clique em AJUSTAR PAUSAS PELA NORMA." +
      (pesados.length ? " Atenção: áudio gerado é limpo e estão marcados: " +
        pesados.join(", ") + " — tratamento pesado em áudio limpo pode chiar; desmarque se não precisar." : "");
    fechar();
    var ajustar = document.getElementById("ajustar");
    if (ajustar) ajustar.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  window.BancoVozes = { abrir: abrir, fechar: fechar };
  pintarVozes();
  verificar();
})();
