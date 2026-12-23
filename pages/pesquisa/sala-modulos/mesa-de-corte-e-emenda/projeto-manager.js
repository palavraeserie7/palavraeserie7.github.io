// projeto-manager.js — Salvar/abrir projeto da Mesa (.mesa.json)
// Refinado do nível elevado entregue: sem módulos ES (a página carrega
// scripts clássicos), falando com o estado real do chassi (ticks,
// faixas video/narracao/musica). O ficheiro guarda nomes e cortes,
// nunca os vídeos: ao abrir, os clipes voltam ligando pelo nome aos
// ficheiros da bandeja.
(function () {
  "use strict";
  var NOME_BANCO = "MesaEdicaoDB";
  var fileHandle = null;

  function serializar(estado, nome) {
    var faixas = { video: estado.timeline.faixaVideo,
                   narracao: estado.timeline.faixaNarracao,
                   musica: estado.timeline.faixaMusica };
    var out = {
      versao: "2.0",
      aplicativo: "Mesa de Corte e Emenda",
      dataModificacao: new Date().toISOString(),
      metadados: { nome: nome || "Projeto_Mesa",
                   largura: estado.config.largura,
                   altura: estado.config.altura,
                   fps: estado.config.fps },
      arquivos: Object.values(estado.arquivos).map(function (a) {
        return { nome: a.nome, tipo: a.tipo, duracaoTicks: a.duracaoTicks };
      }),
      faixas: {}
    };
    Object.keys(faixas).forEach(function (nomeFaixa) {
      out.faixas[nomeFaixa] = faixas[nomeFaixa].map(function (c) {
        var arq = estado.arquivos[c.idArquivo];
        return {
          nomeArquivo: arq ? arq.nome : "",
          sourceInTicks: c.sourceInTicks,
          sourceOutTicks: c.sourceOutTicks,
          timelineStartTicks: c.timelineStartTicks,
          ganhoDb: c.ganhoDb || 0,
          fadeInMs: c.fadeInMs == null ? 20 : c.fadeInMs,
          fadeOutMs: c.fadeOutMs == null ? 20 : c.fadeOutMs,
          mutado: Boolean(c.mutado),
          audioDesvinculado: Boolean(c.audioDesvinculado),
          idGrupoVinculo: c.idGrupoVinculo || null,
          clipeVideoVinculadoId: c.clipeVideoVinculadoId || null,
          indiceCamera: c.indiceCamera == null ? null : c.indiceCamera,
          cor: c.cor || null,
          transicaoEntrada: c.transicaoEntrada || null
        };
      });
    });
    out.legendas = (estado.timeline.legendas || []).map(function (b) {
      return { inicioTicks: b.inicioTicks, fimTicks: b.fimTicks, texto: b.texto };
    });
    var mc = estado.timeline.multicam;
    if (mc && mc.cameras && mc.cameras.length >= 2) {
      out.multicam = {
        inicioTicks: mc.inicioTicks,
        cameras: mc.cameras.map(function (c) {
          var arq = estado.arquivos[c.idArquivo];
          return { nomeArquivo: arq ? arq.nome : "", offsetTicks: c.offsetTicks };
        })
      };
    }
    return out;
  }

  function abrirBanco() {
    return new Promise(function (resolve, reject) {
      var req = indexedDB.open(NOME_BANCO, 1);
      req.onupgradeneeded = function () { req.result.createObjectStore("autosave"); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  async function salvarAutoBackup(payload) {
    try {
      var db = await abrirBanco();
      await new Promise(function (resolve, reject) {
        var tx = db.transaction("autosave", "readwrite");
        tx.objectStore("autosave").put(JSON.stringify(payload), "ultimo_estado");
        tx.oncomplete = resolve; tx.onerror = function () { reject(tx.error); };
      });
      db.close(); return true;
    } catch (e) { return false; }
  }
  async function recuperarAutoBackup() {
    try {
      var db = await abrirBanco();
      var texto = await new Promise(function (resolve) {
        var req = db.transaction("autosave", "readonly")
          .objectStore("autosave").get("ultimo_estado");
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      });
      db.close();
      return texto ? JSON.parse(texto) : null;
    } catch (e) { return null; }
  }

  async function salvarProjeto(estado, nome) {
    var payload = serializar(estado, nome);
    var json = JSON.stringify(payload, null, 2);
    await salvarAutoBackup(payload);
    var nomeArquivo = payload.metadados.nome + ".mesa.json";
    if ("showSaveFilePicker" in window) {
      try {
        if (!fileHandle) {
          fileHandle = await window.showSaveFilePicker({
            suggestedName: nomeArquivo,
            types: [{ description: "Projeto da Mesa de Edição",
                      accept: { "application/json": [".json"] } }]
          });
        }
        var w = await fileHandle.createWritable();
        await w.write(json); await w.close();
        return { sucesso: true, nomeArquivo: fileHandle.name };
      } catch (e) {
        if (e && e.name === "AbortError") return { sucesso: false, cancelado: true };
        fileHandle = null; // cai para download, não perde o projeto
      }
    }
    var url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    var a = document.createElement("a");
    a.href = url; a.download = nomeArquivo; a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    return { sucesso: true, nomeArquivo: nomeArquivo };
  }

  function validar(p) {
    if (!p || typeof p !== "object" || !p.faixas) throw new Error("Isto não é um projeto da Mesa.");
    ["video", "narracao", "musica"].forEach(function (f) {
      if (p.faixas[f] && !Array.isArray(p.faixas[f])) throw new Error("Projeto da Mesa danificado.");
    });
    return p;
  }

  async function abrirProjeto() {
    if ("showOpenFilePicker" in window) {
      try {
        var handles = await window.showOpenFilePicker({
          types: [{ description: "Projeto da Mesa de Edição",
                    accept: { "application/json": [".json"] } }],
          multiple: false
        });
        fileHandle = handles[0];
        var file = await fileHandle.getFile();
        return validar(JSON.parse(await file.text()));
      } catch (e) {
        if (e && e.name === "AbortError") return null;
        throw e;
      }
    }
    return new Promise(function (resolve, reject) {
      var input = document.createElement("input");
      input.type = "file"; input.accept = ".json,application/json";
      input.onchange = async function () {
        var f = input.files[0];
        if (!f) return resolve(null);
        try { resolve(validar(JSON.parse(await f.text()))); }
        catch (e) { reject(e); }
      };
      input.click();
    });
  }

  // Nomes que o projeto usa e ainda não estão na bandeja.
  function faltantes(projeto, estado) {
    var naBandeja = {};
    Object.values(estado.arquivos).forEach(function (a) { naBandeja[a.nome] = true; });
    var falta = {};
    Object.values(projeto.faixas).forEach(function (lista) {
      (lista || []).forEach(function (c) {
        if (c.nomeArquivo && !naBandeja[c.nomeArquivo]) falta[c.nomeArquivo] = true;
      });
    });
    return Object.keys(falta);
  }

  window.IlhaProjeto = {
    serializar: serializar,
    salvarProjeto: salvarProjeto,
    abrirProjeto: abrirProjeto,
    salvarAutoBackup: salvarAutoBackup,
    recuperarAutoBackup: recuperarAutoBackup,
    faltantes: faltantes
  };
})();
