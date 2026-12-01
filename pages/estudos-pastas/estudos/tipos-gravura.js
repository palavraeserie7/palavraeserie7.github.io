/* ==========================================================
   Palavra & Série | Especificações das gravuras de leitura
   Fonte: Guia Unificado v2 (seções 1, 2, 4 e 8.1)

   Onde fica:  /pages/gravuras/tipos-gravura.js
   Quem usa:   sala-do-escritor.html (carregado com <script src>)

   O MENU tem só a primeira coluna da tabela (o nome do tipo).
   Todas as outras colunas (proporção, px, formato, peso, fundo,
   posição, função) ficam aqui e são aplicadas pelo site.

   Escopo: apenas imagens de conteúdo de leitura.
   Fora daqui: ícones, vinhetas, banner/capa de seção e itens do
   YouTube (miniatura, banner, Shorts).
   ========================================================== */
(function () {

  /* Classes de peso em KB (decisão 9 do guia) */
  var classesPeso = { P: 150, G: 300, C: 600, B: 1024 };

  /* Número do item no menu -> chave do tipo.
     Os números são os mesmos que o menu já grava no campo layout. */
  var porNumero = {
    "1": "ilustracao", "2": "quadrinhos", "3": "charge", "4": "mascote",
    "5": "esquema", "6": "fluxograma", "7": "linha_tempo", "8": "mapa_mental",
    "9": "infografico", "10": "nuvem", "11": "mapa_biblico"
  };

  /* Cada tipo tem 1 ou mais subtipos. O site escolhe o subtipo sozinho,
     pela proporção real da imagem (identificarSpec).
     Campos:
       prop, w, h     proporção e px de tela
       formatos       formatos de master aceitos
       classe         P | G | C | B
       fundo          "transparente" | "solido"
       exportar300    largura em px para gráfica (null = já supera 300 DPI)
       gsFundo        posições aceitas (seção 4); [] = só bloco/página
       paginaGravura  true = ocupa a página, fora da regra 60/40
       posicao        onde entra na página
       funcao         função no estudo
  */
  var tipos = {
    ilustracao: {
      grupo: "Narrativo e humor",
      subtipos: {
        cena: {
          prop: "3:2", w: 1200, h: 800, formatos: ["JPG"], classe: "G",
          fundo: "solido", exportar300: 1772, gsFundo: ["acima", "abaixo"],
          posicao: "Centralizada, abaixo do subtítulo",
          funcao: "Cena bíblica, histórica ou literária que ancora o tópico"
        },
        personagem: {
          prop: "1:1", w: 1200, h: 1200, formatos: ["JPG", "PNG"], classe: "G",
          fundo: "solido", exportar300: null, gsFundo: [],
          posicao: "Bloco ou abertura de seção",
          funcao: "Retrato ou cena de personagem bíblico"
        }
      }
    },

    quadrinhos: {
      grupo: "Narrativo e humor",
      subtipos: {
        tirinha: {
          prop: "3:1", w: 1200, h: 400, formatos: ["PNG", "JPG"], classe: "G",
          fundo: "solido", exportar300: 1772, gsFundo: [],
          posicao: "Topo ou meio, quebrando o texto",
          funcao: "Introduzir tema ou exemplo prático rápido"
        },
        hq: {
          prop: "3:4", w: 1200, h: 1600, formatos: ["JPG"], classe: "C",
          fundo: "solido", exportar300: 2126, gsFundo: [], paginaGravura: true,
          posicao: "Página-gravura (página inteira)",
          funcao: "Narrativa longa, leve e visual"
        }
      }
    },

    charge: {
      grupo: "Narrativo e humor",
      subtipos: {
        charge: {
          prop: "1:1", w: 1200, h: 1200, formatos: ["PNG", "JPG"], classe: "G",
          fundo: "solido", exportar300: null, gsFundo: [],
          posicao: "Início ou fim do capítulo",
          funcao: "Reflexão crítica ou questão de interpretação"
        },
        caricatura: {
          prop: "3:4", w: 600, h: 800, formatos: ["PNG"], classe: "P",
          fundo: "transparente", exportar300: null, gsFundo: ["esquerda", "direita"],
          posicao: "Lateral, ao lado de biografia ou citação",
          funcao: "Autores, cientistas e figuras históricas",
          aviso: "Pessoa viva: enviar para revisão jurídica antes de publicar."
        }
      }
    },

    mascote: {
      grupo: "Narrativo e humor",
      subtipos: {
        mascote: {
          prop: "3:4", w: 600, h: 800, formatos: ["PNG"], classe: "P",
          fundo: "transparente", exportar300: null, gsFundo: ["esquerda", "direita"],
          posicao: "Cantos ou laterais dos parágrafos",
          funcao: "Dicas, perguntas e alertas sobre erros"
        }
      }
    },

    esquema: {
      grupo: "Informativo e esquemas",
      subtipos: {
        esquema: {
          prop: "3:2", w: 1200, h: 800, formatos: ["PNG", "SVG"], classe: "G",
          fundo: "solido", exportar300: 1772, gsFundo: ["acima", "abaixo"],
          posicao: "Centralizada, abaixo da explicação",
          funcao: "Partes detalhadas com setas e legendas",
          textoEquivalente: true
        }
      }
    },

    fluxograma: {
      grupo: "Informativo e esquemas",
      subtipos: {
        fluxograma: {
          prop: "16:9", w: 1200, h: 675, formatos: ["PNG", "SVG"], classe: "G",
          fundo: "solido", exportar300: 1890, gsFundo: ["acima", "abaixo"],
          posicao: "Centralizado, no meio da teoria",
          funcao: "Passo a passo, regras ou decisões",
          textoEquivalente: true
        }
      }
    },

    linha_tempo: {
      grupo: "Informativo e esquemas",
      subtipos: {
        linha_tempo: {
          prop: "16:9", w: 1600, h: 900, formatos: ["PNG"], classe: "C",
          fundo: "solido", exportar300: 1890, gsFundo: ["acima", "abaixo"],
          posicao: "Topo, meio ou lateral longa",
          funcao: "Datas e fatos em ordem cronológica"
        }
      }
    },

    mapa_mental: {
      grupo: "Informativo e esquemas",
      subtipos: {
        mapa_mental: {
          prop: "1:1", w: 1200, h: 1200, formatos: ["PNG", "SVG"], classe: "C",
          fundo: "solido", exportar300: 1417, gsFundo: [],
          posicao: "Centralizado (bloco) ou página-gravura",
          funcao: "Ideia central ligada a subtópicos",
          textoEquivalente: true
        }
      }
    },

    infografico: {
      grupo: "Informativo e esquemas",
      subtipos: {
        infografico: {
          prop: "4:5", w: 1600, h: 2000, formatos: ["PNG"], classe: "C",
          fundo: "solido", exportar300: 1890, gsFundo: [], paginaGravura: true,
          posicao: "Página-gravura, final do módulo",
          funcao: "Resumir o capítulo com ícones e números",
          textoEquivalente: true
        },
        grafico: {
          prop: "16:9", w: 1200, h: 675, formatos: ["PNG", "SVG"], classe: "G",
          fundo: "solido", exportar300: 1890, gsFundo: ["acima", "abaixo"],
          posicao: "Centralizado, abaixo do texto que cita",
          funcao: "Dados, estatísticas e comparações",
          textoEquivalente: true,
          aviso: "Tabela não é imagem: publicar sempre como texto HTML. Os dados do gráfico também vão em texto."
        }
      }
    },

    nuvem: {
      grupo: "Informativo e esquemas",
      subtipos: {
        nuvem: {
          prop: "16:9", w: 1200, h: 675, formatos: ["PNG"], classe: "G",
          fundo: "solido", exportar300: 1417, gsFundo: ["acima", "abaixo"],
          posicao: "Quadro no final do capítulo",
          funcao: "15 termos-chave para revisão"
        }
      }
    },

    mapa_biblico: {
      grupo: "Informativo e esquemas",
      subtipos: {
        mapa_biblico: {
          prop: "4:3", w: 1600, h: 1200, formatos: ["PNG"], classe: "C",
          fundo: "solido", exportar300: 1654, gsFundo: [],
          posicao: "Centralizado, abaixo da explicação",
          funcao: "Localizar regiões, rotas e cidades"
        }
      }
    }
  };

  /* ==========================================================
     Funções
     ========================================================== */

  /* Especificação completa. "tipo" pode ser a chave ("charge") ou o
     número do menu ("3"). Com um subtipo só, "subtipo" pode faltar. */
  function getSpec(tipo, subtipo) {
    tipo = porNumero[tipo] || tipo;
    var t = tipos[tipo];
    if (!t) return null;
    var chaves = Object.keys(t.subtipos);
    var chave = subtipo || (chaves.length === 1 ? chaves[0] : null);
    if (!chave || !t.subtipos[chave]) return null;
    var s = t.subtipos[chave], out = { tipo: tipo, subtipo: chave, grupo: t.grupo, pesoMaxKB: classesPeso[s.classe] };
    Object.keys(s).forEach(function (k) { out[k] = s[k]; });
    return out;
  }

  /* Identificação automática do subtipo pelas medidas reais da imagem.
     Empate de proporção: vence o px mais próximo.
     Devolve a spec com proporcaoOk = true/false. */
  function identificarSpec(tipo, w, h) {
    tipo = porNumero[tipo] || tipo;
    var t = tipos[tipo];
    if (!t || !w || !h) return null;
    var r = w / h, melhor = null, menor = Infinity;
    Object.keys(t.subtipos).forEach(function (k) {
      var s = t.subtipos[k];
      var dp = Math.abs(Math.log(r / (s.w / s.h)));
      var dw = Math.abs(Math.log(w / s.w)) * 0.1;
      if (dp + dw < menor) { menor = dp + dw; melhor = k; }
    });
    var spec = getSpec(tipo, melhor);
    spec.proporcaoOk = Math.abs(Math.log(r / (spec.w / spec.h))) < 0.02;
    return spec;
  }

  /* Mede uma imagem pela URL. Resolve {w,h} ou null se não abrir. */
  function medirImagem(url) {
    return new Promise(function (ok) {
      var i = new Image();
      i.onload = function () { ok({ w: i.naturalWidth, h: i.naturalHeight }); };
      i.onerror = function () { ok(null); };
      i.src = url;
    });
  }

  /* Valida um arquivo escolhido contra a especificação.
     Devolve uma lista de problemas (vazia = tudo certo). */
  function validarArquivo(file, spec) {
    return new Promise(function (resolve) {
      var problemas = [];
      if (!spec) return resolve(problemas);
      var kb = file.size / 1024;
      if (kb > spec.pesoMaxKB) {
        problemas.push("Peso " + Math.round(kb) + " KB passa do limite de " + spec.pesoMaxKB + " KB (classe " + spec.classe + ").");
      }
      var img = new Image();
      img.onload = function () {
        var p = spec.prop.split(":").map(Number);
        var esperada = p[0] / p[1], real = img.naturalWidth / img.naturalHeight;
        if (Math.abs(real - esperada) / esperada > 0.01) {
          problemas.push("Proporção " + img.naturalWidth + "×" + img.naturalHeight + " não é " + spec.prop + ".");
        }
        if (img.naturalWidth < spec.w) {
          problemas.push("Largura " + img.naturalWidth + " px é menor que os " + spec.w + " px da tabela.");
        }
        resolve(problemas);
      };
      img.onerror = function () { problemas.push("Não foi possível ler a imagem."); resolve(problemas); };
      img.src = URL.createObjectURL(file);
    });
  }

  /* Texto de briefing para colar no gerador de imagem. */
  function montarBriefing(spec, descricao) {
    if (!spec) return descricao || "";
    var linhas = [
      descricao || "",
      "",
      "Proporção: " + spec.prop + " (" + spec.w + "×" + spec.h + " px)",
      "Fundo: " + (spec.fundo === "transparente" ? "transparente (PNG)" : "sólido próprio, sem transparência"),
      "Formato: " + spec.formatos.join(" ou ") + " | peso máximo " + spec.pesoMaxKB + " KB (classe " + spec.classe + ")",
      "Texto dentro da arte: corpo mínimo de " + Math.round(spec.w / 30) + " px, contraste mínimo 4,5:1",
      "Sem marca d’água de terceiros"
    ];
    if (spec.exportar300) linhas.push("Para gráfica: exportar com " + spec.exportar300 + " px de largura (300 DPI)");
    return linhas.join("\n").trim();
  }

  window.PS_GRAVURAS = {
    classesPeso: classesPeso,
    porNumero: porNumero,
    tipos: tipos,
    getSpec: getSpec,
    identificarSpec: identificarSpec,
    medirImagem: medirImagem,
    validarArquivo: validarArquivo,
    montarBriefing: montarBriefing
  };
})();
