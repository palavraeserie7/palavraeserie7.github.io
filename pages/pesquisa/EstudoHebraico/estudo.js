/* ==========================================================
   Estudo de Hebraico — aplicação
   Arquitetura (cada bloco tem uma única responsabilidade):

   Config  → constantes
   Store   → estado único + inscrição em mudanças
   Data    → acesso aos dados globais (dados.js / dicionário Strong)
   Speech  → áudio (mp3 ou voz do navegador)
   Dom     → utilidades de DOM e escape de HTML
   Views   → registro de telas  { render(root, state) }
   Router  → lê location.hash e escolhe a tela
   App     → liga tudo e inicia
   ========================================================== */
(() => {
  "use strict";

  /* ---------- Config ---------- */
  const Config = Object.freeze({
    defaultView: "inicio",
    speechLang: "he-IL",
    pageSize: 80
  });

  /* ---------- Store ---------- */
  const Store = (() => {
    let state = { view: Config.defaultView, params: {}, system: "sef" };
    const listeners = new Set();

    return {
      get: () => state,
      set(patch) {
        state = { ...state, ...patch };
        listeners.forEach((fn) => fn(state));
      },
      subscribe(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      }
    };
  })();

  /* ---------- Dom ---------- */
  const Dom = {
    $: (sel, root = document) => root.querySelector(sel),
    esc(value) {
      return String(value ?? "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    },
    /** Define o conteúdo de um elemento a partir de uma string HTML já escapada. */
    mount(el, html) { el.innerHTML = html; }
  };

  /* ---------- Data ---------- */
  const Data = {
    /** Módulos de estudo definidos em dados.js (ou lista vazia). */
    modules() {
      return typeof MODULOS_ESTUDO !== "undefined" ? MODULOS_ESTUDO : [];
    },
    hasStrong() {
      return typeof strongsHebrewDictionary !== "undefined";
    }
  };

  /* ---------- Speech ---------- */
  const Speech = (() => {
    let voice = null;
    let audio = null;
    const supported = "speechSynthesis" in window;

    const pickVoice = () => {
      if (!supported) return;
      voice = speechSynthesis.getVoices().find((v) => /^(he|iw)\b/i.test(v.lang)) || null;
    };

    if (supported) {
      pickVoice();
      speechSynthesis.onvoiceschanged = pickVoice;
    }

    return {
      hasHebrewVoice: () => !!voice,
      stop() {
        if (audio) { audio.pause(); audio = null; }
        if (supported) speechSynthesis.cancel();
      },
      /** Toca um mp3 se informado; caso contrário, fala o texto. */
      play({ mp3 = "", text = "", rate = 0.9 } = {}) {
        this.stop();
        if (mp3) { audio = new Audio(mp3); return audio.play(); }
        if (!supported || !text) return;
        const u = new SpeechSynthesisUtterance(text);
        u.lang = Config.speechLang;
        u.rate = rate;
        if (voice) u.voice = voice;
        speechSynthesis.speak(u);
      }
    };
  })();

  /* ---------- Views ---------- */
  const Views = (() => {
    const registry = new Map();
    return {
      register(name, def) { registry.set(name, def); },
      get: (name) => registry.get(name) || registry.get(Config.defaultView),
      names: () => [...registry.keys()]
    };
  })();

  /* Tela inicial: página em branco, pronta para receber conteúdo */
  Views.register("inicio", {
    title: "Início",
    render(root /*, state */) {
      const mods = Data.modules();
      const total = mods.reduce((n, m) => n + m.itens.length, 0);
      const resumo = mods.length
        ? `${mods.length} módulos e ${total.toLocaleString("pt-BR")} entradas para ouvir e comparar.`
        : "Nenhum módulo carregado. Confira o arquivo dados.js.";

      Dom.mount(root, `
        <section class="banner" aria-labelledby="bannerTitulo">
          <div class="banner__texto">
            <h1 class="banner__titulo" id="bannerTitulo">Hebraico Bíblico</h1>
            <p class="banner__sub">Ouça cada palavra e compare a leitura Sefardita com a pronúncia Tiberiana.</p>
            <p class="banner__resumo">${Dom.esc(resumo)}</p>
          </div>
          <div class="banner__palavra" aria-hidden="true">
            <span class="banner__he he" lang="he">שְׁמַע</span>
            <span class="banner__trans">Shemá: ouve</span>
          </div>
        </section>
      `);
    }
  });

  /* ---------- Router ---------- */
  const Router = {
    /** Formato: #nome-da-tela */
    read() {
      const name = location.hash.replace(/^#/, "") || Config.defaultView;
      return { view: name, params: {} };
    },
    go(name) { location.hash = name; },
    start() {
      const sync = () => Store.set(Router.read());
      addEventListener("hashchange", sync);
      sync();
    }
  };

  /* ---------- App ---------- */
  const App = {
    root: null,

    init() {
      this.root = Dom.$("#view");
      Store.subscribe((state) => this.render(state));
      Router.start();
    },

    render(state) {
      const view = Views.get(state.view);
      document.title = `${view.title || "Hebraico Bíblico"} — Hebraico Bíblico`;
      view.render(this.root, state);
    }
  };

  /* API pública mínima, útil para depurar no Console e para novas telas */
  window.Estudo = { Config, Store, Data, Speech, Dom, Views, Router };

  document.addEventListener("DOMContentLoaded", () => App.init());
})();
