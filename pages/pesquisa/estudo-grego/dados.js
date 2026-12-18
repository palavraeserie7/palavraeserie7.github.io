const MODULOS_ESTUDO = [
  {
    "id": "mod-alfabeto",
    "menuNome": "1.1 As 24 Letras do Alfabeto Grego",
    "grupo": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "nivel": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "modulo": "Módulo 1 Fundamentos da Escrita e Fonologia",
    "tag": "Nível 1 Iniciante · Módulo 1 · Lição 1.1",
    "titulo": "As 24 Letras e o Sigma Final",
    "descricao": "O alfabeto grego se lê da esquerda para a direita. Maiúsculas aparecem em nomes próprios e início de parágrafo; o sigma tem forma própria no fim da palavra. Compare a pronúncia escolar, erasmiana, com a moderna.",
    "itens": [
      {
        "id": "alfa",
        "original": "Α α",
        "traducao": "Alfa",
        "classe": "Vogal • Letra do alfabeto",
        "escolar": {
          "translit": "Alfa",
          "som": "a curto, como em pai",
          "fala": "Alfa",
          "tts": "Α α",
          "mp3": ""
        },
        "moderna": {
          "translit": "Alfa",
          "som": "a",
          "fala": "Alfa",
          "tts": "Α α",
          "mp3": ""
        },
        "explicacao": "Primeira letra. É vogal de quantidade variável: pode ser curta ou longa conforme a palavra."
      },
      {
        "id": "beta",
        "original": "Β β",
        "traducao": "Beta",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Beta",
          "som": "b, como em bola",
          "fala": "Beta",
          "tts": "Β β",
          "mp3": ""
        },
        "moderna": {
          "translit": "Beta",
          "som": "v, como em vida",
          "fala": "Beta",
          "tts": "Β β",
          "mp3": ""
        },
        "explicacao": "Na pronúncia escolar soa b; no grego moderno soa v. Por isso Βίβλος se lê bíblos na escola e vívlos hoje."
      },
      {
        "id": "gama",
        "original": "Γ γ",
        "traducao": "Gama",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Gama",
          "som": "g duro, como em gato",
          "fala": "Gama",
          "tts": "Γ γ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Gama",
          "som": "g suave, quase um i consonantal antes de e/i",
          "fala": "Gama",
          "tts": "Γ γ",
          "mp3": ""
        },
        "explicacao": "Antes de γ, κ, χ, ξ o gama soa nasal, como n: ἄγγελος, ánguelos, anjo."
      },
      {
        "id": "delta",
        "original": "Δ δ",
        "traducao": "Delta",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Delta",
          "som": "d, como em Deus",
          "fala": "Delta",
          "tts": "Δ δ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Delta",
          "som": "d suave, entre os dentes, como o th inglês de the",
          "fala": "Delta",
          "tts": "Δ δ",
          "mp3": ""
        },
        "explicacao": "Quarta letra. Não confundir com lambda λ nem com alfa α maiúsculo."
      },
      {
        "id": "epsilon",
        "original": "Ε ε",
        "traducao": "Épsilon",
        "classe": "Vogal curta • Letra do alfabeto",
        "escolar": {
          "translit": "Épsilon",
          "som": "e curto e aberto, como em fé",
          "fala": "Épsilon",
          "tts": "Ε ε",
          "mp3": ""
        },
        "moderna": {
          "translit": "Épsilon",
          "som": "e, como em fé",
          "fala": "Épsilon",
          "tts": "Ε ε",
          "mp3": ""
        },
        "explicacao": "Épsilon é sempre curto. O e longo é o eta η."
      },
      {
        "id": "zeta",
        "original": "Ζ ζ",
        "traducao": "Zeta",
        "classe": "Consoante dupla • Letra do alfabeto",
        "escolar": {
          "translit": "Zeta",
          "som": "dz, como em adze",
          "fala": "Zeta",
          "tts": "Ζ ζ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Zeta",
          "som": "z, como em zebra",
          "fala": "Zeta",
          "tts": "Ζ ζ",
          "mp3": ""
        },
        "explicacao": "Vale por dois sons juntos. Em ζωή, vida, a escola lê dzo-ḗ."
      },
      {
        "id": "eta",
        "original": "Η η",
        "traducao": "Eta",
        "classe": "Vogal longa • Letra do alfabeto",
        "escolar": {
          "translit": "Eta",
          "som": "ê longo, como em você prolongado",
          "fala": "Eta",
          "tts": "Η η",
          "mp3": ""
        },
        "moderna": {
          "translit": "Eta",
          "som": "i, como em vida",
          "fala": "Eta",
          "tts": "Η η",
          "mp3": ""
        },
        "explicacao": "Eta é o e longo do grego antigo; no moderno virou i, por isso muitas palavras mudam de som."
      },
      {
        "id": "teta",
        "original": "Θ θ",
        "traducao": "Teta",
        "classe": "Consoante aspirada • Letra do alfabeto",
        "escolar": {
          "translit": "Teta",
          "som": "th soprado, como o th inglês de think",
          "fala": "Teta",
          "tts": "Θ θ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Teta",
          "som": "th soprado, igual",
          "fala": "Teta",
          "tts": "Θ θ",
          "mp3": ""
        },
        "explicacao": "Não é t comum nem f: é t com sopro. θεός, Deus, começa com esse som."
      },
      {
        "id": "iota",
        "original": "Ι ι",
        "traducao": "Iota",
        "classe": "Vogal • Letra do alfabeto",
        "escolar": {
          "translit": "Iota",
          "som": "i, como em vida",
          "fala": "Iota",
          "tts": "Ι ι",
          "mp3": ""
        },
        "moderna": {
          "translit": "Iota",
          "som": "i, como em vida",
          "fala": "Iota",
          "tts": "Ι ι",
          "mp3": ""
        },
        "explicacao": "A menor letra, a que Jesus menciona em Mt 5.18. Pode ser curta ou longa e forma ditongos."
      },
      {
        "id": "capa",
        "original": "Κ κ",
        "traducao": "Capa",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Capa",
          "som": "k, como em casa",
          "fala": "Capa",
          "tts": "Κ κ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Capa",
          "som": "k, como em casa",
          "fala": "Capa",
          "tts": "Κ κ",
          "mp3": ""
        },
        "explicacao": "Sempre som de k, mesmo antes de e e i: κύριος, kýrios, Senhor."
      },
      {
        "id": "lambda",
        "original": "Λ λ",
        "traducao": "Lambda",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Lambda",
          "som": "l, como em luz",
          "fala": "Lambda",
          "tts": "Λ λ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Lambda",
          "som": "l, como em luz",
          "fala": "Lambda",
          "tts": "Λ λ",
          "mp3": ""
        },
        "explicacao": "Não confundir com alfa maiúsculo Α nem com delta δ."
      },
      {
        "id": "mi",
        "original": "Μ μ",
        "traducao": "Mi",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Mi",
          "som": "m, como em mão",
          "fala": "Mi",
          "tts": "Μ μ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Mi",
          "som": "m, como em mão",
          "fala": "Mi",
          "tts": "Μ μ",
          "mp3": ""
        },
        "explicacao": "Som nasal dos lábios, igual ao português."
      },
      {
        "id": "ni",
        "original": "Ν ν",
        "traducao": "Ni",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Ni",
          "som": "n, como em nome",
          "fala": "Ni",
          "tts": "Ν ν",
          "mp3": ""
        },
        "moderna": {
          "translit": "Ni",
          "som": "n, como em nome",
          "fala": "Ni",
          "tts": "Ν ν",
          "mp3": ""
        },
        "explicacao": "No fim de palavra aparece muito, como em ἔργον, obra."
      },
      {
        "id": "csi",
        "original": "Ξ ξ",
        "traducao": "Csi",
        "classe": "Consoante dupla • Letra do alfabeto",
        "escolar": {
          "translit": "Csi",
          "som": "ks, como em táxi",
          "fala": "Csi",
          "tts": "Ξ ξ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Csi",
          "som": "ks, como em táxi",
          "fala": "Csi",
          "tts": "Ξ ξ",
          "mp3": ""
        },
        "explicacao": "Uma letra só para dois sons: k mais s."
      },
      {
        "id": "omicron",
        "original": "Ο ο",
        "traducao": "Ômicron",
        "classe": "Vogal curta • Letra do alfabeto",
        "escolar": {
          "translit": "Ômicron",
          "som": "o curto, como em pó cortado",
          "fala": "Ômicron",
          "tts": "Ο ο",
          "mp3": ""
        },
        "moderna": {
          "translit": "Ômicron",
          "som": "o, como em pó",
          "fala": "Ômicron",
          "tts": "Ο ο",
          "mp3": ""
        },
        "explicacao": "Ômicron é sempre curto. O o longo é o ômega ω."
      },
      {
        "id": "pi",
        "original": "Π π",
        "traducao": "Pi",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Pi",
          "som": "p, como em pai",
          "fala": "Pi",
          "tts": "Π π",
          "mp3": ""
        },
        "moderna": {
          "translit": "Pi",
          "som": "p, como em pai",
          "fala": "Pi",
          "tts": "Π π",
          "mp3": ""
        },
        "explicacao": "Não confundir com eta maiúsculo Η nem com rô maiúsculo Ρ."
      },
      {
        "id": "ro",
        "original": "Ρ ρ",
        "traducao": "Rô",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Rô",
          "som": "r vibrado, como em carro no início",
          "fala": "Rô",
          "tts": "Ρ ρ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Rô",
          "som": "r vibrado",
          "fala": "Rô",
          "tts": "Ρ ρ",
          "mp3": ""
        },
        "explicacao": "No início de palavra o rô sempre leva espírito áspero: ῥῆμα, rhêma, palavra dita."
      },
      {
        "id": "sigma",
        "original": "Σ σ / ς",
        "traducao": "Sigma",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Sigma",
          "som": "s, como em sal",
          "fala": "Sigma",
          "tts": "Σ σ / ς",
          "mp3": ""
        },
        "moderna": {
          "translit": "Sigma",
          "som": "s, como em sal",
          "fala": "Sigma",
          "tts": "Σ σ / ς",
          "mp3": ""
        },
        "explicacao": "Sigma tem duas formas minúsculas: σ no início e no meio, ς só no fim da palavra. λόγος tem sigma final; κόσμος tem os dois."
      },
      {
        "id": "tau",
        "original": "Τ τ",
        "traducao": "Tau",
        "classe": "Consoante • Letra do alfabeto",
        "escolar": {
          "translit": "Tau",
          "som": "t, como em terra",
          "fala": "Tau",
          "tts": "Τ τ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Tau",
          "som": "t, como em terra",
          "fala": "Tau",
          "tts": "Τ τ",
          "mp3": ""
        },
        "explicacao": "T seco, sem sopro. Com sopro vira teta θ."
      },
      {
        "id": "ipsilon",
        "original": "Υ υ",
        "traducao": "Ípsilon",
        "classe": "Vogal • Letra do alfabeto",
        "escolar": {
          "translit": "Ípsilon",
          "som": "u com lábios de u e língua de i, como o ü alemão",
          "fala": "Ípsilon",
          "tts": "Υ υ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Ípsilon",
          "som": "i, como em vida",
          "fala": "Ípsilon",
          "tts": "Υ υ",
          "mp3": ""
        },
        "explicacao": "A letra mais difícil para o brasileiro. No início de palavra sempre leva espírito áspero: υἱός, filho."
      },
      {
        "id": "fi",
        "original": "Φ φ",
        "traducao": "Fi",
        "classe": "Consoante aspirada • Letra do alfabeto",
        "escolar": {
          "translit": "Fi",
          "som": "f soprado, como em fé com sopro",
          "fala": "Fi",
          "tts": "Φ φ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Fi",
          "som": "f, como em fé",
          "fala": "Fi",
          "tts": "Φ φ",
          "mp3": ""
        },
        "explicacao": "Nasceu como p aspirado e virou f. φῶς, luz, começa com fi."
      },
      {
        "id": "qui",
        "original": "Χ χ",
        "traducao": "Qui",
        "classe": "Consoante aspirada • Letra do alfabeto",
        "escolar": {
          "translit": "Qui",
          "som": "kh na garganta, como o ch alemão",
          "fala": "Qui",
          "tts": "Χ χ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Qui",
          "som": "h aspirado forte na garganta",
          "fala": "Qui",
          "tts": "Χ χ",
          "mp3": ""
        },
        "explicacao": "Não é x de xícara: é k com sopro na garganta. χάρις, graça, começa com qui."
      },
      {
        "id": "psi",
        "original": "Ψ ψ",
        "traducao": "Psi",
        "classe": "Consoante dupla • Letra do alfabeto",
        "escolar": {
          "translit": "Psi",
          "som": "ps, como em psicologia",
          "fala": "Psi",
          "tts": "Ψ ψ",
          "mp3": ""
        },
        "moderna": {
          "translit": "Psi",
          "som": "ps, como em psicologia",
          "fala": "Psi",
          "tts": "Ψ ψ",
          "mp3": ""
        },
        "explicacao": "Uma letra para p mais s: ψυχή, psychḗ, alma."
      },
      {
        "id": "omega",
        "original": "Ω ω",
        "traducao": "Ômega",
        "classe": "Vogal longa • Letra do alfabeto",
        "escolar": {
          "translit": "Ômega",
          "som": "ô longo, como em avô prolongado",
          "fala": "Ômega",
          "tts": "Ω ω",
          "mp3": ""
        },
        "moderna": {
          "translit": "Ômega",
          "som": "o, como em avô",
          "fala": "Ômega",
          "tts": "Ω ω",
          "mp3": ""
        },
        "explicacao": "Ômega é o o longo; ômicron ο é o curto. A diferença importava na leitura antiga."
      }
    ]
  },
  {
    "id": "mod-ditongos",
    "menuNome": "1.2 Vogais e Ditongos e Iota Subscrito",
    "grupo": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "nivel": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "modulo": "Módulo 1 Fundamentos da Escrita e Fonologia",
    "tag": "Nível 1 Iniciante · Módulo 1 · Lição 1.2",
    "titulo": "Vogais, Ditongos e Iota Subscrito",
    "descricao": "Os oito ditongos próprios e o iota subscrito, que não se pronuncia mas guarda o caso da palavra.",
    "itens": [
      {
        "id": "dit-ai",
        "original": "αι",
        "traducao": "Ditongo αι",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "ai",
          "som": "ai, como em pai",
          "fala": "ai, como em pai",
          "tts": "αι",
          "mp3": ""
        },
        "moderna": {
          "translit": "ai",
          "som": "ai, como em pai",
          "fala": "ai, como em pai",
          "tts": "αι",
          "mp3": ""
        },
        "explicacao": "Exemplo: καί, kaí, e/também, a palavra mais comum do Novo Testamento. No grego moderno αι soa e."
      },
      {
        "id": "dit-ei",
        "original": "ει",
        "traducao": "Ditongo ει",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "ei",
          "som": "ei, como em leite",
          "fala": "ei, como em leite",
          "tts": "ει",
          "mp3": ""
        },
        "moderna": {
          "translit": "ei",
          "som": "ei, como em leite",
          "fala": "ei, como em leite",
          "tts": "ει",
          "mp3": ""
        },
        "explicacao": "Exemplo: εἰρήνη, eirḗnē, paz. Na pronúncia moderna ει soa i."
      },
      {
        "id": "dit-oi",
        "original": "οι",
        "traducao": "Ditongo οι",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "oi",
          "som": "oi, como em noite",
          "fala": "oi, como em noite",
          "tts": "οι",
          "mp3": ""
        },
        "moderna": {
          "translit": "oi",
          "som": "oi, como em noite",
          "fala": "oi, como em noite",
          "tts": "οι",
          "mp3": ""
        },
        "explicacao": "Exemplo: οἶκος, oîkos, casa. No moderno οι soa i."
      },
      {
        "id": "dit-yi",
        "original": "υι",
        "traducao": "Ditongo υι",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "yi",
          "som": "üi, u francês mais i rápido",
          "fala": "üi, u francês mais i rápido",
          "tts": "υι",
          "mp3": ""
        },
        "moderna": {
          "translit": "yi",
          "som": "üi, u francês mais i rápido",
          "fala": "üi, u francês mais i rápido",
          "tts": "υι",
          "mp3": ""
        },
        "explicacao": "Exemplo: υἱός, hyiós, filho, sempre com espírito áspero no início. É o ditongo mais raro."
      },
      {
        "id": "dit-au",
        "original": "αυ",
        "traducao": "Ditongo αυ",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "au",
          "som": "au, como em aula",
          "fala": "au, como em aula",
          "tts": "αυ",
          "mp3": ""
        },
        "moderna": {
          "translit": "au",
          "som": "au, como em aula",
          "fala": "au, como em aula",
          "tts": "αυ",
          "mp3": ""
        },
        "explicacao": "Exemplo: αὐτός, autós, ele mesmo. Antes de consoante surda o υ pode soar f no moderno."
      },
      {
        "id": "dit-eu",
        "original": "ευ",
        "traducao": "Ditongo ευ",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "eu",
          "som": "eu, como em eu",
          "fala": "eu, como em eu",
          "tts": "ευ",
          "mp3": ""
        },
        "moderna": {
          "translit": "eu",
          "som": "eu, como em eu",
          "fala": "eu, como em eu",
          "tts": "ευ",
          "mp3": ""
        },
        "explicacao": "Exemplo: εὐαγγέλιον, euangélion, boa notícia, evangelho. Daí vem a palavra evangelho."
      },
      {
        "id": "dit-ou",
        "original": "ου",
        "traducao": "Ditongo ου",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "ou",
          "som": "u longo, como em lua",
          "fala": "u longo, como em lua",
          "tts": "ου",
          "mp3": ""
        },
        "moderna": {
          "translit": "ou",
          "som": "u longo, como em lua",
          "fala": "u longo, como em lua",
          "tts": "ου",
          "mp3": ""
        },
        "explicacao": "Exemplo: οὐρανός, ouranós, céu. Atenção: ου não soa ou, soa u."
      },
      {
        "id": "dit-eu-longo",
        "original": "ηυ",
        "traducao": "Ditongo ηυ",
        "classe": "Ditongo próprio",
        "escolar": {
          "translit": "ēu",
          "som": "êu, e longo mais u rápido",
          "fala": "êu, e longo mais u rápido",
          "tts": "ηυ",
          "mp3": ""
        },
        "moderna": {
          "translit": "ēu",
          "som": "êu, e longo mais u rápido",
          "fala": "êu, e longo mais u rápido",
          "tts": "ηυ",
          "mp3": ""
        },
        "explicacao": "Ditongo raro, de vogal longa mais υ. Aparece em formas verbais como ηὗρον, achei."
      },
      {
        "id": "iota-subscrito",
        "original": "ᾳ ῃ ῳ",
        "traducao": "Iota subscrito",
        "classe": "Ditongo impróprio",
        "escolar": {
          "translit": "āi, ēi, ōi",
          "som": "a, e, o longos; o iota não se pronuncia",
          "fala": "a, e, o longos; o iota não se pronuncia",
          "tts": "ᾳ ῃ ῳ",
          "mp3": ""
        },
        "moderna": {
          "translit": "āi, ēi, ōi",
          "som": "a, e, o longos; o iota não se pronuncia",
          "fala": "a, e, o longos; o iota não se pronuncia",
          "tts": "ᾳ ῃ ῳ",
          "mp3": ""
        },
        "explicacao": "O iota escrito embaixo da vogal longa não soa, mas guarda informação gramatical. Exemplo: ἀρχῇ, archêi, no princípio (Jo 1.1), dativo. Quem ignora o iota subscrito perde o caso da palavra."
      }
    ]
  },
  {
    "id": "mod-espiritacoes",
    "menuNome": "1.3 Espiritações e Sinais de Pontuação",
    "grupo": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "nivel": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "modulo": "Módulo 1 Fundamentos da Escrita e Fonologia",
    "tag": "Nível 1 Iniciante · Módulo 1 · Lição 1.3",
    "titulo": "Espírito Áspero, Espírito Brando e Pontuação",
    "descricao": "Toda palavra começada por vogal leva espírito. O áspero acrescenta h; o brando indica ausência de h.",
    "itens": [
      {
        "id": "espirito-aspero",
        "original": "ὁ",
        "traducao": "Espírito áspero",
        "classe": "Sinal diacrítico",
        "escolar": {
          "translit": "ho",
          "som": "h aspirado antes da vogal",
          "fala": "h aspirado antes da vogal",
          "tts": "ὁ",
          "mp3": ""
        },
        "moderna": {
          "translit": "ho",
          "som": "h aspirado antes da vogal",
          "fala": "h aspirado antes da vogal",
          "tts": "ὁ",
          "mp3": ""
        },
        "explicacao": "Toda palavra começada por vogal leva espírito. O áspero, uma vírgula virada para a esquerda, acrescenta som de h: ὁ, ho, o artigo masculino."
      },
      {
        "id": "espirito-brando",
        "original": "ἐν",
        "traducao": "Espírito brando",
        "classe": "Sinal diacrítico",
        "escolar": {
          "translit": "en",
          "som": "sem h, vogal pura",
          "fala": "sem h, vogal pura",
          "tts": "ἐν",
          "mp3": ""
        },
        "moderna": {
          "translit": "en",
          "som": "sem h, vogal pura",
          "fala": "sem h, vogal pura",
          "tts": "ἐν",
          "mp3": ""
        },
        "explicacao": "O espírito brando, vírgula para a direita, indica ausência de h: ἐν, en, em. Comparar ὁ e ἐν mostra a diferença dos dois sinais."
      },
      {
        "id": "regra-y-r",
        "original": "υἱός · ῥῆμα",
        "traducao": "Regra do υ e do ρ",
        "classe": "Regra de espiritação",
        "escolar": {
          "translit": "hyiós · rhêma",
          "som": "hi-ÓS · RRÊ-ma",
          "fala": "hi-ÓS · RRÊ-ma",
          "tts": "υἱός · ῥῆμα",
          "mp3": ""
        },
        "moderna": {
          "translit": "hyiós · rhêma",
          "som": "hi-ÓS · RRÊ-ma",
          "fala": "hi-ÓS · RRÊ-ma",
          "tts": "υἱός · ῥῆμα",
          "mp3": ""
        },
        "explicacao": "Ípsilon e rô no início de palavra sempre levam espírito áspero, sem exceção: υἱός, filho, e ῥῆμα, palavra dita."
      },
      {
        "id": "pontuacao",
        "original": ". , · ;",
        "traducao": "Pontuação grega",
        "classe": "Sinais de pontuação",
        "escolar": {
          "translit": ". , · ;",
          "som": "ponto, vírgula, ponto alto, ponto e vírgula",
          "fala": "ponto, vírgula, ponto alto, ponto e vírgula",
          "tts": ". , · ;",
          "mp3": ""
        },
        "moderna": {
          "translit": ". , · ;",
          "som": "ponto, vírgula, ponto alto, ponto e vírgula",
          "fala": "ponto, vírgula, ponto alto, ponto e vírgula",
          "tts": ". , · ;",
          "mp3": ""
        },
        "explicacao": "Ponto final e vírgula são como os nossos. O ponto alto · vale por dois-pontos ou ponto e vírgula. O sinal ; no grego é o ponto de interrogação: τίς ἐστιν; quem é?"
      },
      {
        "id": "exemplo-pergunta",
        "original": "τίς ἐστιν;",
        "traducao": "Quem é?",
        "classe": "Exemplo de leitura",
        "escolar": {
          "translit": "tís estin?",
          "som": "TÍS és-tin",
          "fala": "TÍS és-tin",
          "tts": "τίς ἐστιν;",
          "mp3": ""
        },
        "moderna": {
          "translit": "tís estin?",
          "som": "TÍS és-tin",
          "fala": "TÍS és-tin",
          "tts": "τίς ἐστιν;",
          "mp3": ""
        },
        "explicacao": "Frase de leitura: τίς, quem, com acento agudo, e ἐστιν, é, com espírito brando. O ; final faz a pergunta."
      }
    ]
  },
  {
    "id": "mod-acentuacao",
    "menuNome": "1.4 Divisão Silábica e Acentuação",
    "grupo": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "nivel": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "modulo": "Módulo 1 Fundamentos da Escrita e Fonologia",
    "tag": "Nível 1 Iniciante · Módulo 1 · Lição 1.4",
    "titulo": "Divisão Silábica e Acentuação",
    "descricao": "Objetivo conforme o Manual Pedagógico: Dividir as palavras em sílabas e dominar o sistema de acentuação: acento agudo, grave e circunflexo. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-acentuacao-previsto",
        "original": "—",
        "traducao": "Divisão Silábica e Acentuação",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Dividir as palavras em sílabas e dominar o sistema de acentuação: acento agudo, grave e circunflexo. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-elisao",
    "menuNome": "1.5 Consoantes Duplas, Oclusivas, Elisão e Nu Móvel",
    "grupo": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "nivel": "Nível 1 Iniciante (Alfabetização, Fonética e Leitura Mecânica)",
    "modulo": "Módulo 1 Fundamentos da Escrita e Fonologia",
    "tag": "Nível 1 Iniciante · Módulo 1 · Lição 1.5",
    "titulo": "Consoantes Duplas, Oclusivas, Elisão e Nu Móvel",
    "descricao": "Objetivo conforme o Manual Pedagógico: Reconhecer as consoantes duplas e oclusivas e aplicar as regras de elisão e do nu móvel no encontro das palavras. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-elisao-previsto",
        "original": "—",
        "traducao": "Consoantes Duplas, Oclusivas, Elisão e Nu Móvel",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Reconhecer as consoantes duplas e oclusivas e aplicar as regras de elisão e do nu móvel no encontro das palavras. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-casos",
    "menuNome": "2.1 Introdução ao Sistema de Casos",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 Morfologia Nominal",
    "tag": "Nível 2 Básico · Módulo 2 · Lição 2.1",
    "titulo": "Os Cinco Casos",
    "descricao": "No grego, a terminação mostra a função da palavra na frase. Exemplo com θεός, Deus, nos cinco casos.",
    "itens": [
      {
        "id": "caso-nominativo",
        "original": "θεός",
        "traducao": "Nominativo — sujeito",
        "classe": "Caso • θεός, Deus",
        "escolar": {
          "translit": "theós",
          "som": "te-ÓS (th soprado)",
          "fala": "te-ÓS (th soprado)",
          "tts": "θεός",
          "mp3": ""
        },
        "moderna": {
          "translit": "theós",
          "som": "te-ÓS (th soprado)",
          "fala": "te-ÓS (th soprado)",
          "tts": "θεός",
          "mp3": ""
        },
        "explicacao": "Responde quem ou o quê faz a ação. ὁ θεός, Deus, como sujeito da frase."
      },
      {
        "id": "caso-genitivo",
        "original": "θεοῦ",
        "traducao": "Genitivo — de Deus",
        "classe": "Caso • θεός, Deus",
        "escolar": {
          "translit": "theoû",
          "som": "te-Ú",
          "fala": "te-Ú",
          "tts": "θεοῦ",
          "mp3": ""
        },
        "moderna": {
          "translit": "theoû",
          "som": "te-Ú",
          "fala": "te-Ú",
          "tts": "θεοῦ",
          "mp3": ""
        },
        "explicacao": "Responde de quem. Marca posse, origem e relação: λόγος θεοῦ, palavra de Deus."
      },
      {
        "id": "caso-dativo",
        "original": "θεῷ",
        "traducao": "Dativo — a/para Deus",
        "classe": "Caso • θεός, Deus",
        "escolar": {
          "translit": "theôi",
          "som": "te-Ó",
          "fala": "te-Ó",
          "tts": "θεῷ",
          "mp3": ""
        },
        "moderna": {
          "translit": "theôi",
          "som": "te-Ó",
          "fala": "te-Ó",
          "tts": "θεῷ",
          "mp3": ""
        },
        "explicacao": "Responde a quem ou para quem, e também com que meio. Repare o iota subscrito em θεῷ, que não se pronuncia."
      },
      {
        "id": "caso-acusativo",
        "original": "θεόν",
        "traducao": "Acusativo — objeto direto",
        "classe": "Caso • θεός, Deus",
        "escolar": {
          "translit": "theón",
          "som": "te-ÓN",
          "fala": "te-ÓN",
          "tts": "θεόν",
          "mp3": ""
        },
        "moderna": {
          "translit": "theón",
          "som": "te-ÓN",
          "fala": "te-ÓN",
          "tts": "θεόν",
          "mp3": ""
        },
        "explicacao": "Responde o quê ou quem recebe a ação: βλέπω τὸν θεόν, vejo a Deus, no sentido de objeto do verbo."
      },
      {
        "id": "caso-vocativo",
        "original": "θεέ",
        "traducao": "Vocativo — ó Deus",
        "classe": "Caso • θεός, Deus",
        "escolar": {
          "translit": "theé",
          "som": "te-Ê",
          "fala": "te-Ê",
          "tts": "θεέ",
          "mp3": ""
        },
        "moderna": {
          "translit": "theé",
          "som": "te-Ê",
          "fala": "te-Ê",
          "tts": "θεέ",
          "mp3": ""
        },
        "explicacao": "Caso do chamamento direto: θεέ, ó Deus. É o caso mais raro e muitas vezes igual ao nominativo."
      }
    ]
  },
  {
    "id": "mod-segunda-declinacao",
    "menuNome": "2.2 O Artigo Definido e a Segunda Declinação",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 Morfologia Nominal",
    "tag": "Nível 2 Básico · Módulo 2 · Lição 2.2",
    "titulo": "Artigo Definido e Segunda Declinação",
    "descricao": "Paradigmas de λόγος, masculino, e ἔργον, neutro, com a regra dos neutros.",
    "itens": [
      {
        "id": "artigo-masc",
        "original": "ὁ · τοῦ · τῷ · τόν",
        "traducao": "Artigo masculino singular",
        "classe": "Artigo definido",
        "escolar": {
          "translit": "ho, toû, tôi, tón",
          "som": "ó, tú, tô, tón",
          "fala": "ó, tú, tô, tón",
          "tts": "ὁ · τοῦ · τῷ · τόν",
          "mp3": ""
        },
        "moderna": {
          "translit": "ho, toû, tôi, tón",
          "som": "ó, tú, tô, tón",
          "fala": "ó, tú, tô, tón",
          "tts": "ὁ · τοῦ · τῷ · τόν",
          "mp3": ""
        },
        "explicacao": "O artigo grego muda conforme o caso e concorda com o substantivo. Não existe artigo indefinido: λόγος sozinho pode ser uma palavra; ὁ λόγος é a Palavra."
      },
      {
        "id": "logos-sing",
        "original": "λόγος · λόγου · λόγῳ · λόγον · λόγε",
        "traducao": "λόγος no singular",
        "classe": "2ª declinação masculina • G3056",
        "escolar": {
          "translit": "lógos, lógou, lógōi, lógon, lóge",
          "som": "LÓ-gos, LÓ-gu, LÓ-go, LÓ-gon, LÓ-gue",
          "fala": "LÓ-gos, LÓ-gu, LÓ-go, LÓ-gon, LÓ-gue",
          "tts": "λόγος · λόγου · λόγῳ · λόγον · λόγε",
          "mp3": ""
        },
        "moderna": {
          "translit": "lógos, lógou, lógōi, lógon, lóge",
          "som": "LÓ-gos, LÓ-gu, LÓ-go, LÓ-gon, LÓ-gue",
          "fala": "LÓ-gos, LÓ-gu, LÓ-go, LÓ-gon, LÓ-gue",
          "tts": "λόγος · λόγου · λόγῳ · λόγον · λόγε",
          "mp3": ""
        },
        "explicacao": "Paradigma masculino da segunda declinação: nominativo, genitivo, dativo, acusativo e vocativo. A terminação mostra a função da palavra na frase."
      },
      {
        "id": "logos-plur",
        "original": "λόγοι · λόγων · λόγοις · λόγους",
        "traducao": "λόγος no plural",
        "classe": "2ª declinação masculina • G3056",
        "escolar": {
          "translit": "lógoi, lógōn, lógois, lógous",
          "som": "LÓ-goi, LÓ-gon, LÓ-gois, LÓ-gus",
          "fala": "LÓ-goi, LÓ-gon, LÓ-gois, LÓ-gus",
          "tts": "λόγοι · λόγων · λόγοις · λόγους",
          "mp3": ""
        },
        "moderna": {
          "translit": "lógoi, lógōn, lógois, lógous",
          "som": "LÓ-goi, LÓ-gon, LÓ-gois, LÓ-gus",
          "fala": "LÓ-goi, LÓ-gon, LÓ-gois, LÓ-gus",
          "tts": "λόγοι · λόγων · λόγοις · λόγους",
          "mp3": ""
        },
        "explicacao": "Plural de λόγος: palavras. O vocativo plural é igual ao nominativo, λόγοι."
      },
      {
        "id": "ergon-sing",
        "original": "ἔργον · ἔργου · ἔργῳ · ἔργον",
        "traducao": "ἔργον no singular",
        "classe": "2ª declinação neutra • G2041",
        "escolar": {
          "translit": "érgon, érgou, érgōi, érgon",
          "som": "ÉR-gon, ÉR-gu, ÉR-go, ÉR-gon",
          "fala": "ÉR-gon, ÉR-gu, ÉR-go, ÉR-gon",
          "tts": "ἔργον · ἔργου · ἔργῳ · ἔργον",
          "mp3": ""
        },
        "moderna": {
          "translit": "érgon, érgou, érgōi, érgon",
          "som": "ÉR-gon, ÉR-gu, ÉR-go, ÉR-gon",
          "fala": "ÉR-gon, ÉR-gu, ÉR-go, ÉR-gon",
          "tts": "ἔργον · ἔργου · ἔργῳ · ἔργον",
          "mp3": ""
        },
        "explicacao": "ἔργον, obra, é neutro. Repare: nominativo e acusativo são iguais, ἔργον nos dois."
      },
      {
        "id": "ergon-plur",
        "original": "ἔργα · ἔργων · ἔργοις · ἔργα",
        "traducao": "ἔργον no plural",
        "classe": "2ª declinação neutra • G2041",
        "escolar": {
          "translit": "érga, érgōn, érgois, érga",
          "som": "ÉR-ga, ÉR-gon, ÉR-gois, ÉR-ga",
          "fala": "ÉR-ga, ÉR-gon, ÉR-gois, ÉR-ga",
          "tts": "ἔργα · ἔργων · ἔργοις · ἔργα",
          "mp3": ""
        },
        "moderna": {
          "translit": "érga, érgōn, érgois, érga",
          "som": "ÉR-ga, ÉR-gon, ÉR-gois, ÉR-ga",
          "fala": "ÉR-ga, ÉR-gon, ÉR-gois, ÉR-ga",
          "tts": "ἔργα · ἔργων · ἔργοις · ἔργα",
          "mp3": ""
        },
        "explicacao": "Plural neutro termina em -α: ἔργα, obras. Nominativo e acusativo continuam iguais."
      },
      {
        "id": "regra-neutros",
        "original": "τὰ ἔργα",
        "traducao": "Regra dos neutros",
        "classe": "Regra gramatical",
        "escolar": {
          "translit": "tà érga",
          "som": "tá ÉR-ga",
          "fala": "tá ÉR-ga",
          "tts": "τὰ ἔργα",
          "mp3": ""
        },
        "moderna": {
          "translit": "tà érga",
          "som": "tá ÉR-ga",
          "fala": "tá ÉR-ga",
          "tts": "τὰ ἔργα",
          "mp3": ""
        },
        "explicacao": "Todo substantivo neutro tem nominativo igual ao acusativo, no singular e no plural, e o plural termina em -α. É a regra mais útil da segunda declinação."
      }
    ]
  },
  {
    "id": "mod-primeira-declinacao",
    "menuNome": "2.3 A Primeira Declinação",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 Morfologia Nominal",
    "tag": "Nível 2 Básico · Módulo 2 · Lição 2.3",
    "titulo": "A Primeira Declinação",
    "descricao": "Objetivo conforme o Manual Pedagógico: Declinar os substantivos de temas em alfa e eta e os substantivos mistos da primeira declinação. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-primeira-declinacao-previsto",
        "original": "—",
        "traducao": "A Primeira Declinação",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Declinar os substantivos de temas em alfa e eta e os substantivos mistos da primeira declinação. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-adjetivos",
    "menuNome": "2.4 Adjetivos",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 Morfologia Nominal",
    "tag": "Nível 2 Básico · Módulo 2 · Lição 2.4",
    "titulo": "Adjetivos",
    "descricao": "Objetivo conforme o Manual Pedagógico: Usar os adjetivos em posição atributiva e predicativa e reconhecer o uso substantivado. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-adjetivos-previsto",
        "original": "—",
        "traducao": "Adjetivos",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Usar os adjetivos em posição atributiva e predicativa e reconhecer o uso substantivado. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-preposicoes",
    "menuNome": "2.5 Preposições e Regência dos Casos",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 Morfologia Nominal",
    "tag": "Nível 2 Básico · Módulo 2 · Lição 2.5",
    "titulo": "Preposições e Regência dos Casos",
    "descricao": "Objetivo conforme o Manual Pedagógico: Entender como cada preposição rege os casos e distinguir o sentido espacial do sentido metafórico. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-preposicoes-previsto",
        "original": "—",
        "traducao": "Preposições e Regência dos Casos",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Entender como cada preposição rege os casos e distinguir o sentido espacial do sentido metafórico. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-pronomes",
    "menuNome": "2.6 Pronomes",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 Morfologia Nominal",
    "tag": "Nível 2 Básico · Módulo 2 · Lição 2.6",
    "titulo": "Pronomes",
    "descricao": "Objetivo conforme o Manual Pedagógico: Reconhecer e traduzir os pronomes pessoais, demonstrativos, relativos e interrogativos. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-pronomes-previsto",
        "original": "—",
        "traducao": "Pronomes",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Reconhecer e traduzir os pronomes pessoais, demonstrativos, relativos e interrogativos. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-terceira-declinacao",
    "menuNome": "2.7 A Terceira Declinação",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 Morfologia Nominal",
    "tag": "Nível 2 Básico · Módulo 2 · Lição 2.7",
    "titulo": "A Terceira Declinação",
    "descricao": "Objetivo conforme o Manual Pedagógico: Declinar os temas consonantais e as vogais fracas, aplicando as regras de contração. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-terceira-declinacao-previsto",
        "original": "—",
        "traducao": "A Terceira Declinação",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Declinar os temas consonantais e as vogais fracas, aplicando as regras de contração. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-verbos-indicativo",
    "menuNome": "3.1 Aspecto Verbal vs Tempo",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 O Sistema Verbal no Modo Indicativo",
    "tag": "Nível 2 Básico · Módulo 3 · Lição 3.1",
    "titulo": "Aspecto Verbal vs Tempo",
    "descricao": "Objetivo conforme o Manual Pedagógico: Entender o verbo grego a partir do aspecto verbal, e não só do tempo: voz, modo, tempo, pessoa e número. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-verbos-indicativo-previsto",
        "original": "—",
        "traducao": "Aspecto Verbal vs Tempo",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Entender o verbo grego a partir do aspecto verbal, e não só do tempo: voz, modo, tempo, pessoa e número. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-presente-imperfeito",
    "menuNome": "3.2 Presente e Imperfeito Indicativo",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 O Sistema Verbal no Modo Indicativo",
    "tag": "Nível 2 Básico · Módulo 3 · Lição 3.2",
    "titulo": "Presente e Imperfeito Indicativo",
    "descricao": "Objetivo conforme o Manual Pedagógico: Conjugar e traduzir o presente e o imperfeito do indicativo nas vozes ativa, média e passiva. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-presente-imperfeito-previsto",
        "original": "—",
        "traducao": "Presente e Imperfeito Indicativo",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Conjugar e traduzir o presente e o imperfeito do indicativo nas vozes ativa, média e passiva. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-verbos-contrativos-eimi",
    "menuNome": "3.3 Verbos Contrativos e o Verbo Eimi",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 O Sistema Verbal no Modo Indicativo",
    "tag": "Nível 2 Básico · Módulo 3 · Lição 3.3",
    "titulo": "Verbos Contrativos e o Verbo Eimi",
    "descricao": "Objetivo conforme o Manual Pedagógico: Dominar os verbos contrativos de temas em -αω, -εω e -οω e o verbo εἰμί, ser/estar. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-verbos-contrativos-eimi-previsto",
        "original": "—",
        "traducao": "Verbos Contrativos e o Verbo Eimi",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Dominar os verbos contrativos de temas em -αω, -εω e -οω e o verbo εἰμί, ser/estar. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-futuro-liquidos",
    "menuNome": "3.4 Futuro Indicativo e Verbos Líquidos",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 O Sistema Verbal no Modo Indicativo",
    "tag": "Nível 2 Básico · Módulo 3 · Lição 3.4",
    "titulo": "Futuro Indicativo e Verbos Líquidos",
    "descricao": "Objetivo conforme o Manual Pedagógico: Conjugar o futuro do indicativo nas vozes ativa, média e passiva e os verbos líquidos. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-futuro-liquidos-previsto",
        "original": "—",
        "traducao": "Futuro Indicativo e Verbos Líquidos",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Conjugar o futuro do indicativo nas vozes ativa, média e passiva e os verbos líquidos. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-aoristo",
    "menuNome": "3.5 Aoristo Primeiro e Segundo",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 O Sistema Verbal no Modo Indicativo",
    "tag": "Nível 2 Básico · Módulo 3 · Lição 3.5",
    "titulo": "Aoristo Primeiro e Segundo",
    "descricao": "Objetivo conforme o Manual Pedagógico: Distinguir o aoristo primeiro, sigmatizado, do aoristo segundo, temático, e a importância do aspecto pontiliar. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-aoristo-previsto",
        "original": "—",
        "traducao": "Aoristo Primeiro e Segundo",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Distinguir o aoristo primeiro, sigmatizado, do aoristo segundo, temático, e a importância do aspecto pontiliar. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-perfeito",
    "menuNome": "3.6 Perfeito e Mais-que-Perfeito Indicativo",
    "grupo": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "nivel": "Nível 2 Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 O Sistema Verbal no Modo Indicativo",
    "tag": "Nível 2 Básico · Módulo 3 · Lição 3.6",
    "titulo": "Perfeito e Mais-que-Perfeito Indicativo",
    "descricao": "Objetivo conforme o Manual Pedagógico: Reconhecer o perfeito e o mais-que-perfeito do indicativo: estado resultante e reduplicação. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-perfeito-previsto",
        "original": "—",
        "traducao": "Perfeito e Mais-que-Perfeito Indicativo",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Reconhecer o perfeito e o mais-que-perfeito do indicativo: estado resultante e reduplicação. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-participios",
    "menuNome": "4.1 O Particípio: Morfologia",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 4 Particípios, Infinitivos e Modos Volitivos",
    "tag": "Nível 3 Intermediário · Módulo 4 · Lição 4.1",
    "titulo": "O Particípio: Morfologia",
    "descricao": "Objetivo conforme o Manual Pedagógico: Formar e reconhecer o particípio grego no presente, no aoristo e no perfeito. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-participios-previsto",
        "original": "—",
        "traducao": "O Particípio: Morfologia",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Formar e reconhecer o particípio grego no presente, no aoristo e no perfeito. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-participio-sintaxe",
    "menuNome": "4.2 Sintaxe do Particípio",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 4 Particípios, Infinitivos e Modos Volitivos",
    "tag": "Nível 3 Intermediário · Módulo 4 · Lição 4.2",
    "titulo": "Sintaxe do Particípio",
    "descricao": "Objetivo conforme o Manual Pedagógico: Traduzir o particípio em uso adjetival e adverbial (circunstancial) e o genitivo absoluto. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-participio-sintaxe-previsto",
        "original": "—",
        "traducao": "Sintaxe do Particípio",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Traduzir o particípio em uso adjetival e adverbial (circunstancial) e o genitivo absoluto. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-infinitivo",
    "menuNome": "4.3 O Infinitivo",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 4 Particípios, Infinitivos e Modos Volitivos",
    "tag": "Nível 3 Intermediário · Módulo 4 · Lição 4.3",
    "titulo": "O Infinitivo",
    "descricao": "Objetivo conforme o Manual Pedagógico: Dominar a morfologia do infinitivo e seus usos sintáticos: complementar, final e articular com preposições. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-infinitivo-previsto",
        "original": "—",
        "traducao": "O Infinitivo",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Dominar a morfologia do infinitivo e seus usos sintáticos: complementar, final e articular com preposições. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-subjuntivo",
    "menuNome": "4.4 O Modo Subjuntivo",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 4 Particípios, Infinitivos e Modos Volitivos",
    "tag": "Nível 3 Intermediário · Módulo 4 · Lição 4.4",
    "titulo": "O Modo Subjuntivo",
    "descricao": "Objetivo conforme o Manual Pedagógico: Usar o subjuntivo em orações finais e condicionais e nas proibições. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-subjuntivo-previsto",
        "original": "—",
        "traducao": "O Modo Subjuntivo",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Usar o subjuntivo em orações finais e condicionais e nas proibições. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-imperativo-optativo",
    "menuNome": "4.5 Imperativo e Optativo",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 4 Particípios, Infinitivos e Modos Volitivos",
    "tag": "Nível 3 Intermediário · Módulo 4 · Lição 4.5",
    "titulo": "Imperativo e Optativo",
    "descricao": "Objetivo conforme o Manual Pedagógico: Reconhecer os modos imperativo e optativo: ordens, súplicas e desejos. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-imperativo-optativo-previsto",
        "original": "—",
        "traducao": "Imperativo e Optativo",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Reconhecer os modos imperativo e optativo: ordens, súplicas e desejos. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-verbos-mi",
    "menuNome": "5.1 Verbos em -mi",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 5 Verbos Atemáticos (-mi) e Raízes Irregulares",
    "tag": "Nível 3 Intermediário · Módulo 5 · Lição 5.1",
    "titulo": "Verbos em -mi",
    "descricao": "Objetivo conforme o Manual Pedagógico: Dominar a estrutura dos verbos em -μι, como δίδωμι, τίθημι, ἵστημι e ἀφίημι. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-verbos-mi-previsto",
        "original": "—",
        "traducao": "Verbos em -mi",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Dominar a estrutura dos verbos em -μι, como δίδωμι, τίθημι, ἵστημι e ἀφίημι. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-polimorfismo",
    "menuNome": "5.2 Polimorfismo Verbal",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 5 Verbos Atemáticos (-mi) e Raízes Irregulares",
    "tag": "Nível 3 Intermediário · Módulo 5 · Lição 5.2",
    "titulo": "Polimorfismo Verbal",
    "descricao": "Objetivo conforme o Manual Pedagógico: Reconhecer os verbos com múltiplas raízes, como ἔρχομαι, λέγω, ὁράω e φέρω. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-polimorfismo-previsto",
        "original": "—",
        "traducao": "Polimorfismo Verbal",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Reconhecer os verbos com múltiplas raízes, como ἔρχομαι, λέγω, ὁράω e φέρω. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-comparativos-numerais",
    "menuNome": "5.3 Comparativos, Superlativos e Numerais",
    "grupo": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "nivel": "Nível 3 Intermediário (Modos Não-Indicativos, Particípios e Verbos -mi)",
    "modulo": "Módulo 5 Verbos Atemáticos (-mi) e Raízes Irregulares",
    "tag": "Nível 3 Intermediário · Módulo 5 · Lição 5.3",
    "titulo": "Comparativos, Superlativos e Numerais",
    "descricao": "Objetivo conforme o Manual Pedagógico: Formar e traduzir comparativos e superlativos e ler os numerais gregos. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-comparativos-numerais-previsto",
        "original": "—",
        "traducao": "Comparativos, Superlativos e Numerais",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Formar e traduzir comparativos e superlativos e ler os numerais gregos. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-sintaxe",
    "menuNome": "6.1 Usos Exegéticos dos Casos",
    "grupo": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "nivel": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "modulo": "Módulo 6 Sintaxe Avançada e Análise do Discurso",
    "tag": "Nível 4 Avançado · Módulo 6 · Lição 6.1",
    "titulo": "Usos Exegéticos dos Casos",
    "descricao": "Objetivo conforme o Manual Pedagógico: Aplicar os usos exegéticos avançados dos casos, como o genitivo subjetivo e objetivo e o dativo instrumental. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-sintaxe-previsto",
        "original": "—",
        "traducao": "Usos Exegéticos dos Casos",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Aplicar os usos exegéticos avançados dos casos, como o genitivo subjetivo e objetivo e o dativo instrumental. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-condicionais-conjuncoes",
    "menuNome": "6.2 Orações Condicionais e Conjunções",
    "grupo": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "nivel": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "modulo": "Módulo 6 Sintaxe Avançada e Análise do Discurso",
    "tag": "Nível 4 Avançado · Módulo 6 · Lição 6.2",
    "titulo": "Orações Condicionais e Conjunções",
    "descricao": "Objetivo conforme o Manual Pedagógico: Distinguir as orações condicionais de 1ª, 2ª, 3ª e 4ª classes e as conjunções subordinativas complexas. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-condicionais-conjuncoes-previsto",
        "original": "—",
        "traducao": "Orações Condicionais e Conjunções",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Distinguir as orações condicionais de 1ª, 2ª, 3ª e 4ª classes e as conjunções subordinativas complexas. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-analise-discurso",
    "menuNome": "6.3 Análise do Discurso",
    "grupo": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "nivel": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "modulo": "Módulo 6 Sintaxe Avançada e Análise do Discurso",
    "tag": "Nível 4 Avançado · Módulo 6 · Lição 6.3",
    "titulo": "Análise do Discurso",
    "descricao": "Objetivo conforme o Manual Pedagógico: Ler o texto observando conectivos, prominência e ordem das palavras. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-analise-discurso-previsto",
        "original": "—",
        "traducao": "Análise do Discurso",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Ler o texto observando conectivos, prominência e ordem das palavras. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-critica-textual",
    "menuNome": "7.1 Aparato Crítico do NA28",
    "grupo": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "nivel": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "modulo": "Módulo 7 Crítica Textual, Septuaginta e Leitura Fluente",
    "tag": "Nível 4 Avançado · Módulo 7 · Lição 7.1",
    "titulo": "Aparato Crítico do NA28",
    "descricao": "Objetivo conforme o Manual Pedagógico: Ler o aparato crítico do Nestle-Aland 28: siglas, papiros, unciais e variantes textuais. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-critica-textual-previsto",
        "original": "—",
        "traducao": "Aparato Crítico do NA28",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Ler o aparato crítico do Nestle-Aland 28: siglas, papiros, unciais e variantes textuais. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-septuaginta",
    "menuNome": "7.2 O Grego da Septuaginta (LXX)",
    "grupo": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "nivel": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "modulo": "Módulo 7 Crítica Textual, Septuaginta e Leitura Fluente",
    "tag": "Nível 4 Avançado · Módulo 7 · Lição 7.2",
    "titulo": "O Grego da Septuaginta (LXX)",
    "descricao": "Objetivo conforme o Manual Pedagógico: Conhecer o grego da Septuaginta: hebraísmos sintáticos e vocabulário teológico. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-septuaginta-previsto",
        "original": "—",
        "traducao": "O Grego da Septuaginta (LXX)",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Conhecer o grego da Septuaginta: hebraísmos sintáticos e vocabulário teológico. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-estilistica",
    "menuNome": "7.3 Estilística dos Autores Bíblicos",
    "grupo": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "nivel": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "modulo": "Módulo 7 Crítica Textual, Septuaginta e Leitura Fluente",
    "tag": "Nível 4 Avançado · Módulo 7 · Lição 7.3",
    "titulo": "Estilística dos Autores Bíblicos",
    "descricao": "Objetivo conforme o Manual Pedagógico: Perceber o estilo de cada autor, como o grego semítico de Marcos e o grego literário de Lucas e Hebreus. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-estilistica-previsto",
        "original": "—",
        "traducao": "Estilística dos Autores Bíblicos",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Perceber o estilo de cada autor, como o grego semítico de Marcos e o grego literário de Lucas e Hebreus. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "mod-manuscritos-unciais",
    "menuNome": "7.4 Leitura de Manuscritos Unciais",
    "grupo": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "nivel": "Nível 4 Avançado (Sintaxe Exegética, Crítica Textual e Leitura Uncial)",
    "modulo": "Módulo 7 Crítica Textual, Septuaginta e Leitura Fluente",
    "tag": "Nível 4 Avançado · Módulo 7 · Lição 7.4",
    "titulo": "Leitura de Manuscritos Unciais",
    "descricao": "Objetivo conforme o Manual Pedagógico: Ler manuscritos em scriptio continua: texto maiúsculo, sem espaços e sem acentos. Lição ainda não montada; entra depois, sem data prometida.",
    "futuro": true,
    "itens": [
      {
        "id": "mod-manuscritos-unciais-previsto",
        "original": "—",
        "traducao": "Leitura de Manuscritos Unciais",
        "classe": "Lição prevista no Manual Pedagógico — conteúdo ainda não montado",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Ler manuscritos em scriptio continua: texto maiúsculo, sem espaços e sem acentos. Esta lição entra depois, sem data prometida; o conteúdo ainda não foi montado e nada aqui é aula pronta."
      }
    ]
  },
  {
    "id": "ferramenta-nt-interativo",
    "menuNome": "1 Novo Testamento Grego Interativo (NA28 + LXX)",
    "grupo": "Ferramentas de Apoio (Parte 2 do manual)",
    "nivel": "Ferramentas de Apoio (Parte 2 do manual)",
    "modulo": "",
    "tag": "Ferramentas de Apoio · 1",
    "titulo": "Novo Testamento Grego Interativo (NA28 + LXX)",
    "descricao": "Objetivo conforme o Manual Pedagógico: Leitor do texto crítico com alternância entre texto padrão, texto sem acentos e modo scriptio continua (uncial); análise morfológica (parsing) ao clique; áudio na pronúncia erasmiana ou reuchliniana (moderna); modo Tutor Socrático. Ferramenta ainda não montada; entra depois.",
    "futuro": true,
    "itens": [
      {
        "id": "ferramenta-nt-interativo-previsto",
        "original": "—",
        "traducao": "Novo Testamento Grego Interativo (NA28 + LXX)",
        "classe": "Ferramenta prevista no Manual Pedagógico — ainda não montada",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Leitor do texto crítico com alternância entre texto padrão, texto sem acentos e modo scriptio continua (uncial); análise morfológica (parsing) ao clique; áudio na pronúncia erasmiana ou reuchliniana (moderna); modo Tutor Socrático. Esta ferramenta entra depois; ela ainda não foi montada e nada aqui finge que ela já existe."
      }
    ]
  },
  {
    "id": "ferramenta-lexico-raizes",
    "menuNome": "2 Léxico e Árvore de Raízes (BDAG/Louw-Nida)",
    "grupo": "Ferramentas de Apoio (Parte 2 do manual)",
    "nivel": "Ferramentas de Apoio (Parte 2 do manual)",
    "modulo": "",
    "tag": "Ferramentas de Apoio · 2",
    "titulo": "Léxico e Árvore de Raízes (BDAG/Louw-Nida)",
    "descricao": "Objetivo conforme o Manual Pedagógico: Busca por forma flexionada ou lema (forma de dicionário), com campos semânticos, cognatos derivados da mesma raiz, frequência no Novo Testamento e paralelos na Septuaginta (LXX). Ferramenta ainda não montada; entra depois.",
    "futuro": true,
    "itens": [
      {
        "id": "ferramenta-lexico-raizes-previsto",
        "original": "—",
        "traducao": "Léxico e Árvore de Raízes (BDAG/Louw-Nida)",
        "classe": "Ferramenta prevista no Manual Pedagógico — ainda não montada",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Busca por forma flexionada ou lema (forma de dicionário), com campos semânticos, cognatos derivados da mesma raiz, frequência no Novo Testamento e paralelos na Septuaginta (LXX). Esta ferramenta entra depois; ela ainda não foi montada e nada aqui finge que ela já existe."
      }
    ]
  },
  {
    "id": "mod-vocabulario",
    "menuNome": "3 Treinador de Vocabulário (SRS)",
    "grupo": "Ferramentas de Apoio (Parte 2 do manual)",
    "nivel": "Ferramentas de Apoio (Parte 2 do manual)",
    "modulo": "",
    "tag": "Ferramentas de Apoio · 3",
    "titulo": "Treinador de Vocabulário (SRS)",
    "descricao": "Objetivo no manual: baralhos de repetição espaçada (SRS) por frequência no Novo Testamento e por lição. Nesta etapa, esta ferramenta abre o Vocabulário existente: 16 palavras da fé em ordem alfabética pelo nome em português, com número Strong e explicação própria curta.",
    "itens": [
      {
        "id": "acepcao",
        "original": "προσωπολημψία",
        "traducao": "Acepção de pessoas",
        "classe": "Substantivo Grego • G4382",
        "escolar": {
          "translit": "prosōpolēmpsía",
          "som": "pro-so-po-lemp-SÍ-a",
          "fala": "pro-so-po-lemp-SÍ-a",
          "tts": "προσωπολημψία",
          "mp3": ""
        },
        "moderna": {
          "translit": "prosōpolēmpsía",
          "som": "pro-so-po-lemp-SÍ-a",
          "fala": "pro-so-po-lemp-SÍ-a",
          "tts": "προσωπολημψία",
          "mp3": ""
        },
        "explicacao": "Fazer distinção de pessoas por aparência ou posição. Tiago e Paulo ensinam que Deus não faz acepção de pessoas (Tg 2.1; Rm 2.11)."
      },
      {
        "id": "acesso",
        "original": "προσαγωγή",
        "traducao": "Acesso a Deus",
        "classe": "Substantivo Grego • G4318",
        "escolar": {
          "translit": "prosagōgḗ",
          "som": "pro-sa-go-GUÊ",
          "fala": "pro-sa-go-GUÊ",
          "tts": "προσαγωγή",
          "mp3": ""
        },
        "moderna": {
          "translit": "prosagōgḗ",
          "som": "pro-sa-go-GUÊ",
          "fala": "pro-sa-go-GUÊ",
          "tts": "προσαγωγή",
          "mp3": ""
        },
        "explicacao": "Aproximação, entrada livre à presença de alguém. Por Cristo temos acesso ao Pai (Rm 5.2; Ef 2.18)."
      },
      {
        "id": "advogado",
        "original": "παράκλητος",
        "traducao": "Advogado / Consolador",
        "classe": "Substantivo Grego • G3875",
        "escolar": {
          "translit": "paráklētos",
          "som": "pa-RÁ-cle-tos",
          "fala": "pa-RÁ-cle-tos",
          "tts": "παράκλητος",
          "mp3": ""
        },
        "moderna": {
          "translit": "paráklētos",
          "som": "pa-RÁ-cle-tos",
          "fala": "pa-RÁ-cle-tos",
          "tts": "παράκλητος",
          "mp3": ""
        },
        "explicacao": "Quem é chamado para estar ao lado e ajudar: defensor e consolador. Jesus chama assim o Espírito Santo (Jo 14.16)."
      },
      {
        "id": "agonia",
        "original": "ἀγωνία",
        "traducao": "Agonia",
        "classe": "Substantivo Grego • G74",
        "escolar": {
          "translit": "agōnía",
          "som": "a-go-NÍ-a",
          "fala": "a-go-NÍ-a",
          "tts": "ἀγωνία",
          "mp3": ""
        },
        "moderna": {
          "translit": "agōnía",
          "som": "a-go-NÍ-a",
          "fala": "a-go-NÍ-a",
          "tts": "ἀγωνία",
          "mp3": ""
        },
        "explicacao": "Luta intensa, angústia profunda. Lucas usa a palavra para a oração de Jesus no Getsêmani (Lc 22.44)."
      },
      {
        "id": "alegoria",
        "original": "ἀλληγορέω",
        "traducao": "Alegoria",
        "classe": "Substantivo Grego • G238",
        "escolar": {
          "translit": "allēgoréō",
          "som": "a-le-go-RÊ-o",
          "fala": "a-le-go-RÊ-o",
          "tts": "ἀλληγορέω",
          "mp3": ""
        },
        "moderna": {
          "translit": "allēgoréō",
          "som": "a-le-go-RÊ-o",
          "fala": "a-le-go-RÊ-o",
          "tts": "ἀλληγορέω",
          "mp3": ""
        },
        "explicacao": "Falar uma coisa significando outra. Paulo diz que Agar e Sara são ditas por alegoria (Gl 4.24)."
      },
      {
        "id": "agape",
        "original": "ἀγάπη",
        "traducao": "Amor",
        "classe": "Substantivo Grego • G26",
        "escolar": {
          "translit": "agápē",
          "som": "a-GÁ-pe",
          "fala": "a-GÁ-pe",
          "tts": "ἀγάπη",
          "mp3": ""
        },
        "moderna": {
          "translit": "agápē",
          "som": "a-GÁ-pe",
          "fala": "a-GÁ-pe",
          "tts": "ἀγάπη",
          "mp3": ""
        },
        "explicacao": "Amor que se entrega pelo bem do outro, o amor de Deus e o mandamento maior (1Co 13). É a palavra central do Novo Testamento para amor."
      },
      {
        "id": "theos",
        "original": "θεός",
        "traducao": "Deus",
        "classe": "Substantivo Grego • G2316",
        "escolar": {
          "translit": "theós",
          "som": "te-ÓS (th soprado)",
          "fala": "te-ÓS (th soprado)",
          "tts": "θεός",
          "mp3": ""
        },
        "moderna": {
          "translit": "theós",
          "som": "te-ÓS (th soprado)",
          "fala": "te-ÓS (th soprado)",
          "tts": "θεός",
          "mp3": ""
        },
        "explicacao": "Deus. No princípio era o Verbo, e o Verbo era Deus (Jo 1.1). Começa com teta, th soprado."
      },
      {
        "id": "pistis",
        "original": "πίστις",
        "traducao": "Fé",
        "classe": "Substantivo Grego • G4102",
        "escolar": {
          "translit": "pístis",
          "som": "PÍS-tis",
          "fala": "PÍS-tis",
          "tts": "πίστις",
          "mp3": ""
        },
        "moderna": {
          "translit": "pístis",
          "som": "PÍS-tis",
          "fala": "PÍS-tis",
          "tts": "πίστις",
          "mp3": ""
        },
        "explicacao": "Confiança e fidelidade. A fé é a certeza das coisas que se esperam (Hb 11.1)."
      },
      {
        "id": "charis",
        "original": "χάρις",
        "traducao": "Graça",
        "classe": "Substantivo Grego • G5485",
        "escolar": {
          "translit": "cháris",
          "som": "KHÁ-ris (kh na garganta)",
          "fala": "KHÁ-ris (kh na garganta)",
          "tts": "χάρις",
          "mp3": ""
        },
        "moderna": {
          "translit": "cháris",
          "som": "KHÁ-ris (kh na garganta)",
          "fala": "KHÁ-ris (kh na garganta)",
          "tts": "χάρις",
          "mp3": ""
        },
        "explicacao": "Favor imerecido de Deus. Pela graça sois salvos, mediante a fé (Ef 2.8)."
      },
      {
        "id": "ekklesia",
        "original": "ἐκκλησία",
        "traducao": "Igreja",
        "classe": "Substantivo Grego • G1577",
        "escolar": {
          "translit": "ekklēsía",
          "som": "e-cle-SÍ-a",
          "fala": "e-cle-SÍ-a",
          "tts": "ἐκκλησία",
          "mp3": ""
        },
        "moderna": {
          "translit": "ekklēsía",
          "som": "e-cle-SÍ-a",
          "fala": "e-cle-SÍ-a",
          "tts": "ἐκκλησία",
          "mp3": ""
        },
        "explicacao": "Assembleia dos chamados para fora: o povo reunido de Deus. Jesus disse: edificarei a minha igreja (Mt 16.18)."
      },
      {
        "id": "phos",
        "original": "φῶς",
        "traducao": "Luz",
        "classe": "Substantivo Grego • G5457",
        "escolar": {
          "translit": "phôs",
          "som": "FÔS",
          "fala": "FÔS",
          "tts": "φῶς",
          "mp3": ""
        },
        "moderna": {
          "translit": "phôs",
          "som": "FÔS",
          "fala": "FÔS",
          "tts": "φῶς",
          "mp3": ""
        },
        "explicacao": "Luz. Eu sou a luz do mundo, disse Jesus (Jo 8.12). Começa com fi e tem ômega longo."
      },
      {
        "id": "logos",
        "original": "λόγος",
        "traducao": "Palavra / Verbo",
        "classe": "Substantivo Grego • G3056",
        "escolar": {
          "translit": "lógos",
          "som": "LÓ-gos",
          "fala": "LÓ-gos",
          "tts": "λόγος",
          "mp3": ""
        },
        "moderna": {
          "translit": "lógos",
          "som": "LÓ-gos",
          "fala": "LÓ-gos",
          "tts": "λόγος",
          "mp3": ""
        },
        "explicacao": "Palavra, razão, mensagem. No princípio era o Verbo (Jo 1.1). Observe os dois ômicrons e o sigma final."
      },
      {
        "id": "eirene",
        "original": "εἰρήνη",
        "traducao": "Paz",
        "classe": "Substantivo Grego • G1515",
        "escolar": {
          "translit": "eirḗnē",
          "som": "ei-RÊ-ne",
          "fala": "ei-RÊ-ne",
          "tts": "εἰρήνη",
          "mp3": ""
        },
        "moderna": {
          "translit": "eirḗnē",
          "som": "ei-RÊ-ne",
          "fala": "ei-RÊ-ne",
          "tts": "εἰρήνη",
          "mp3": ""
        },
        "explicacao": "Paz, inteireza e reconciliação. Deixo-vos a paz, a minha paz vos dou (Jo 14.27)."
      },
      {
        "id": "aletheia",
        "original": "ἀλήθεια",
        "traducao": "Verdade",
        "classe": "Substantivo Grego • G225",
        "escolar": {
          "translit": "alḗtheia",
          "som": "a-LÊ-tei-a",
          "fala": "a-LÊ-tei-a",
          "tts": "ἀλήθεια",
          "mp3": ""
        },
        "moderna": {
          "translit": "alḗtheia",
          "som": "a-LÊ-tei-a",
          "fala": "a-LÊ-tei-a",
          "tts": "ἀλήθεια",
          "mp3": ""
        },
        "explicacao": "Verdade, realidade sem véu. Conhecereis a verdade, e a verdade vos libertará (Jo 8.32)."
      },
      {
        "id": "zoe",
        "original": "ζωή",
        "traducao": "Vida",
        "classe": "Substantivo Grego • G2222",
        "escolar": {
          "translit": "zōḗ",
          "som": "dzo-Ê",
          "fala": "dzo-Ê",
          "tts": "ζωή",
          "mp3": ""
        },
        "moderna": {
          "translit": "zōḗ",
          "som": "dzo-Ê",
          "fala": "dzo-Ê",
          "tts": "ζωή",
          "mp3": ""
        },
        "explicacao": "Vida em plenitude, a vida de Deus. Eu sou o caminho, e a verdade, e a vida (Jo 14.6)."
      },
      {
        "id": "agora",
        "original": "ἀγορά",
        "traducao": "Ágora / Praça",
        "classe": "Substantivo Grego • G58",
        "escolar": {
          "translit": "agorá",
          "som": "a-go-RÁ",
          "fala": "a-go-RÁ",
          "tts": "ἀγορά",
          "mp3": ""
        },
        "moderna": {
          "translit": "agorá",
          "som": "a-go-RÁ",
          "fala": "a-go-RÁ",
          "tts": "ἀγορά",
          "mp3": ""
        },
        "explicacao": "Praça pública e mercado da cidade grega, lugar de encontro e discussão. Paulo pregou na ágora de Atenas (At 17.17)."
      }
    ]
  },
  {
    "id": "ferramenta-laboratorio-declinacoes",
    "menuNome": "4 Laboratório de Declinações e Conjugações",
    "grupo": "Ferramentas de Apoio (Parte 2 do manual)",
    "nivel": "Ferramentas de Apoio (Parte 2 do manual)",
    "modulo": "",
    "tag": "Ferramentas de Apoio · 4",
    "titulo": "Laboratório de Declinações e Conjugações",
    "descricao": "Objetivo conforme o Manual Pedagógico: Tabelas interativas das 3 declinações, matriz completa dos tempos e modos verbais, regras visuais de contração vocálica e tabela de preposições com diagramas espaciais. Ferramenta ainda não montada; entra depois.",
    "futuro": true,
    "itens": [
      {
        "id": "ferramenta-laboratorio-declinacoes-previsto",
        "original": "—",
        "traducao": "Laboratório de Declinações e Conjugações",
        "classe": "Ferramenta prevista no Manual Pedagógico — ainda não montada",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Tabelas interativas das 3 declinações, matriz completa dos tempos e modos verbais, regras visuais de contração vocálica e tabela de preposições com diagramas espaciais. Esta ferramenta entra depois; ela ainda não foi montada e nada aqui finge que ela já existe."
      }
    ]
  },
  {
    "id": "ferramenta-laboratorio-livre-ia",
    "menuNome": "5 Laboratório Livre com IA",
    "grupo": "Ferramentas de Apoio (Parte 2 do manual)",
    "nivel": "Ferramentas de Apoio (Parte 2 do manual)",
    "modulo": "",
    "tag": "Ferramentas de Apoio · 5",
    "titulo": "Laboratório Livre com IA",
    "descricao": "Objetivo conforme o Manual Pedagógico: Treinador de leitura em voz alta com reconhecimento de fala, gerador de exercícios de parsing e tradução inversa, do português para o grego koiné. Ferramenta ainda não montada; entra depois.",
    "futuro": true,
    "itens": [
      {
        "id": "ferramenta-laboratorio-livre-ia-previsto",
        "original": "—",
        "traducao": "Laboratório Livre com IA",
        "classe": "Ferramenta prevista no Manual Pedagógico — ainda não montada",
        "escolar": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "moderna": {
          "translit": "—",
          "som": "—",
          "fala": "—",
          "tts": "—",
          "mp3": ""
        },
        "explicacao": "Objetivo conforme o Manual Pedagógico: Treinador de leitura em voz alta com reconhecimento de fala, gerador de exercícios de parsing e tradução inversa, do português para o grego koiné. Esta ferramenta entra depois; ela ainda não foi montada e nada aqui finge que ela já existe."
      }
    ]
  }
];
