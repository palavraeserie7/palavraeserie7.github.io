/* EstudoGrego — dados do curso (Níveis 1 a 4 completos + lição 1.5 Distinção Fonética e Visual, nenhuma lição com selo depois).
   Campos de cada cartão: id, original, traducao, classe,
   erasmiana{translit,som,fala,tts,mp3}, koine{translit,som,fala,tts,mp3}, explicacao.
   erasmiana espelha o campo sefardita do EstudoHebraico; koine espelha o tiberiana. */
const MODULOS_ESTUDO = [
  {
    "id": "licao-1-1",
    "menuNome": "1.1 As 24 Letras do Alfabeto Grego",
    "grupo": "Nível 1 · Iniciante",
    "nivel": "Nível 1 · Iniciante (Alfabetização, Fonologia e Acentuação)",
    "modulo": "Módulo 1 · Alfabetização, Fonologia e Acentuação",
    "tag": "Nível 1 · Módulo 1 · Lição 1.1",
    "titulo": "As 24 Letras do Alfabeto Grego",
    "descricao": "Um cartão para cada letra, com maiúscula e minúscula, a pronúncia Erasmiana da escola comparada com a Koiné Histórica do século I e um exemplo real do Novo Testamento com código Strong. Clique em Ouvir ou abra a linha para estudar.",
    "itens": [
      {
        "id": "alfa",
        "original": "Α α",
        "traducao": "Alfa",
        "classe": "Vogal · 1ª letra",
        "erasmiana": {
          "translit": "Alfa · agápē",
          "som": "a (curto ou longo, conforme a palavra)",
          "fala": "agápi",
          "tts": "ἀγάπη",
          "mp3": ""
        },
        "koine": {
          "translit": "Alfa · agápē",
          "som": "a (a duração já não distingue palavras)",
          "fala": "agápi",
          "tts": "ἀγάπη",
          "mp3": ""
        },
        "explicacao": "Exemplo: ἀγάπη, amor (Strong G26), em 1 João 4.8: ὁ θεὸς ἀγάπη ἐστίν, Deus é amor. Alfa pode ser curto ou longo; a quantidade importa para o acento."
      },
      {
        "id": "beta",
        "original": "Β β",
        "traducao": "Beta",
        "classe": "Consoante · 2ª letra",
        "erasmiana": {
          "translit": "Beta · bíblos / vívlos",
          "som": "b, como em bola",
          "fala": "vívlos",
          "tts": "βίβλος",
          "mp3": ""
        },
        "koine": {
          "translit": "Beta · bíblos / vívlos",
          "som": "v, fricativa [v]",
          "fala": "vívlos",
          "tts": "βίβλος",
          "mp3": ""
        },
        "explicacao": "Exemplo: βίβλος, livro (Strong G976), em Mateus 1.1: βίβλος γενέσεως Ἰησοῦ Χριστοῦ. Na escola lê-se bíblos; na Koiné do século I o β já soava v em amplas regiões: vívlos."
      },
      {
        "id": "gama",
        "original": "Γ γ",
        "traducao": "Gama",
        "classe": "Consoante · 3ª letra",
        "erasmiana": {
          "translit": "Gama · gē / yi",
          "som": "g duro, como em gato",
          "fala": "yi",
          "tts": "γῆ",
          "mp3": ""
        },
        "koine": {
          "translit": "Gama · gē / yi",
          "som": "fricativa [ɣ]; antes de e/i, [ʝ], quase um i consonantal",
          "fala": "yi",
          "tts": "γῆ",
          "mp3": ""
        },
        "explicacao": "Exemplo: γῆ, terra (Strong G1093), em Mateus 5.5: κληρονομήσουσιν τὴν γῆν, herdarão a terra. Antes de γ, κ, χ e ξ, o gama soa nasal, como n: ἄγγελος."
      },
      {
        "id": "delta",
        "original": "Δ δ",
        "traducao": "Delta",
        "classe": "Consoante · 4ª letra",
        "erasmiana": {
          "translit": "Delta · dóxa",
          "som": "d, como em Deus",
          "fala": "dókssa",
          "tts": "δόξα",
          "mp3": ""
        },
        "koine": {
          "translit": "Delta · dóxa",
          "som": "fricativa [ð], como o th inglês de the",
          "fala": "dókssa",
          "tts": "δόξα",
          "mp3": ""
        },
        "explicacao": "Exemplo: δόξα, glória (Strong G1391), em João 1.14: εἴδομεν τὴν δόξαν αὐτοῦ, vimos a sua glória. Não confundir o Δ maiúsculo com o lambda λ minúsculo."
      },
      {
        "id": "epsilon",
        "original": "Ε ε",
        "traducao": "Épsilon",
        "classe": "Vogal breve · 5ª letra",
        "erasmiana": {
          "translit": "Épsilon · elpís",
          "som": "e breve, como em fé",
          "fala": "elpís",
          "tts": "ἐλπίς",
          "mp3": ""
        },
        "koine": {
          "translit": "Épsilon · elpís",
          "som": "e breve, como em fé",
          "fala": "elpís",
          "tts": "ἐλπίς",
          "mp3": ""
        },
        "explicacao": "Exemplo: ἐλπίς, esperança (Strong G1680), em Romanos 8.24 na forma ἐλπίδι: τῇ γὰρ ἐλπίδι ἐσώθημεν, pela esperança fomos salvos. Épsilon é sempre breve; o e longo é o eta η."
      },
      {
        "id": "zeta",
        "original": "Ζ ζ",
        "traducao": "Zeta",
        "classe": "Consoante dupla · 6ª letra",
        "erasmiana": {
          "translit": "Zeta · dzōḗ / zoí",
          "som": "dz",
          "fala": "zoí",
          "tts": "ζωή",
          "mp3": ""
        },
        "koine": {
          "translit": "Zeta · dzōḗ / zoí",
          "som": "z, como em zebra",
          "fala": "zoí",
          "tts": "ζωή",
          "mp3": ""
        },
        "explicacao": "Exemplo: ζωή, vida (Strong G2222), em João 1.4: ἐν αὐτῷ ζωὴ ἦν, nele estava a vida. A escola lê dz; na Koiné o som já era z simples."
      },
      {
        "id": "eta",
        "original": "Η η",
        "traducao": "Eta",
        "classe": "Vogal longa · 7ª letra",
        "erasmiana": {
          "translit": "Eta · hēméra / iméra",
          "som": "ē longo, ê prolongado",
          "fala": "iméra",
          "tts": "ἡμέρα",
          "mp3": ""
        },
        "koine": {
          "translit": "Eta · hēméra / iméra",
          "som": "i, como em vida (itacismo em curso)",
          "fala": "iméra",
          "tts": "ἡμέρα",
          "mp3": ""
        },
        "explicacao": "Exemplo: ἡμέρα, dia (Strong G2250), em Mateus 24.36 na forma ἡμέρας. A escola lê ē longo; na Koiné o eta caminhava para i, processo chamado itacismo, com ritmo diferente por região."
      },
      {
        "id": "teta",
        "original": "Θ θ",
        "traducao": "Teta",
        "classe": "Consoante aspirada · 8ª letra",
        "erasmiana": {
          "translit": "Teta · theós",
          "som": "t aspirado [tʰ], como o th inglês de think na leitura escolar",
          "fala": "teós",
          "tts": "θεός",
          "mp3": ""
        },
        "koine": {
          "translit": "Teta · theós",
          "som": "fricativa [θ], como o th inglês de think",
          "fala": "teós",
          "tts": "θεός",
          "mp3": ""
        },
        "explicacao": "Exemplo: θεός, Deus (Strong G2316), em João 1.1: θεὸς ἦν ὁ λόγος, o Verbo era Deus. Não é t comum nem f: é o som soprado entre os dentes."
      },
      {
        "id": "iota",
        "original": "Ι ι",
        "traducao": "Iota",
        "classe": "Vogal · 9ª letra",
        "erasmiana": {
          "translit": "Iota · Iēsoûs / Iisoús",
          "som": "i, como em vida",
          "fala": "iisús",
          "tts": "Ἰησοῦς",
          "mp3": ""
        },
        "koine": {
          "translit": "Iota · Iēsoûs / Iisoús",
          "som": "i, como em vida",
          "fala": "iisús",
          "tts": "Ἰησοῦς",
          "mp3": ""
        },
        "explicacao": "Exemplo: Ἰησοῦς, Jesus (Strong G2424), em João 1.17 na forma Ἰησοῦ Χριστοῦ. Iota pode ser curto ou longo e também aparece subscrito: ᾳ, ῃ, ῳ."
      },
      {
        "id": "kapa",
        "original": "Κ κ",
        "traducao": "Kapa",
        "classe": "Consoante · 10ª letra",
        "erasmiana": {
          "translit": "Kapa · kardía",
          "som": "k, como em casa",
          "fala": "kardía",
          "tts": "καρδία",
          "mp3": ""
        },
        "koine": {
          "translit": "Kapa · kardía",
          "som": "k, como em casa",
          "fala": "kardía",
          "tts": "καρδία",
          "mp3": ""
        },
        "explicacao": "Exemplo: καρδία, coração (Strong G2588), em Mateus 5.8 na forma καρδίᾳ: μακάριοι οἱ καθαροὶ τῇ καρδίᾳ, bem-aventurados os limpos de coração."
      },
      {
        "id": "lambda",
        "original": "Λ λ",
        "traducao": "Lambda",
        "classe": "Consoante líquida · 11ª letra",
        "erasmiana": {
          "translit": "Lambda · lógos",
          "som": "l, como em lua",
          "fala": "lógos",
          "tts": "λόγος",
          "mp3": ""
        },
        "koine": {
          "translit": "Lambda · lógos",
          "som": "l, como em lua",
          "fala": "lógos",
          "tts": "λόγος",
          "mp3": ""
        },
        "explicacao": "Exemplo: λόγος, palavra, Verbo (Strong G3056), em João 1.1: ἐν ἀρχῇ ἦν ὁ λόγος, no princípio era o Verbo."
      },
      {
        "id": "mi",
        "original": "Μ μ",
        "traducao": "Mi",
        "classe": "Consoante nasal · 12ª letra",
        "erasmiana": {
          "translit": "Mi · mḗtēr / mítir",
          "som": "m, como em mãe",
          "fala": "mítir",
          "tts": "μήτηρ",
          "mp3": ""
        },
        "koine": {
          "translit": "Mi · mḗtēr / mítir",
          "som": "m, como em mãe",
          "fala": "mítir",
          "tts": "μήτηρ",
          "mp3": ""
        },
        "explicacao": "Exemplo: μήτηρ, mãe (Strong G3384), em João 2.1: ἡ μήτηρ τοῦ Ἰησοῦ, a mãe de Jesus. Repare: o eta de μήτηρ soa i na Koiné."
      },
      {
        "id": "ni",
        "original": "Ν ν",
        "traducao": "Ni",
        "classe": "Consoante nasal · 13ª letra",
        "erasmiana": {
          "translit": "Ni · nómos",
          "som": "n, como em navio",
          "fala": "nómos",
          "tts": "νόμος",
          "mp3": ""
        },
        "koine": {
          "translit": "Ni · nómos",
          "som": "n, como em navio",
          "fala": "nómos",
          "tts": "νόμος",
          "mp3": ""
        },
        "explicacao": "Exemplo: νόμος, lei (Strong G3551), em Romanos 7.12: ὁ νόμος ἅγιος, a lei é santa. O ni final pode ser móvel: εἶπεν, ele disse."
      },
      {
        "id": "csi",
        "original": "Ξ ξ",
        "traducao": "Csi",
        "classe": "Consoante dupla · 14ª letra",
        "erasmiana": {
          "translit": "Csi · xénos",
          "som": "ks, como em táxi",
          "fala": "ksénos",
          "tts": "ξένος",
          "mp3": ""
        },
        "koine": {
          "translit": "Csi · xénos",
          "som": "ks, como em táxi",
          "fala": "ksénos",
          "tts": "ξένος",
          "mp3": ""
        },
        "explicacao": "Exemplo: ξένος, estrangeiro, hóspede (Strong G3581), em Mateus 25.35: ξένος ἤμην, eu era estrangeiro. Uma só letra para dois sons: k + s."
      },
      {
        "id": "omicron",
        "original": "Ο ο",
        "traducao": "Ômicron",
        "classe": "Vogal breve · 15ª letra",
        "erasmiana": {
          "translit": "Ômicron · ouranós",
          "som": "o breve, como em pó",
          "fala": "uranós",
          "tts": "οὐρανός",
          "mp3": ""
        },
        "koine": {
          "translit": "Ômicron · ouranós",
          "som": "o, como em pó",
          "fala": "uranós",
          "tts": "οὐρανός",
          "mp3": ""
        },
        "explicacao": "Exemplo: οὐρανός, céu (Strong G3772), em Mateus 5.3 na forma οὐρανῶν: ἡ βασιλεία τῶν οὐρανῶν, o reino dos céus. Ômicron é o o breve; o o longo é o ômega ω."
      },
      {
        "id": "pi",
        "original": "Π π",
        "traducao": "Pi",
        "classe": "Consoante · 16ª letra",
        "erasmiana": {
          "translit": "Pi · pístis",
          "som": "p, como em pai",
          "fala": "pístis",
          "tts": "πίστις",
          "mp3": ""
        },
        "koine": {
          "translit": "Pi · pístis",
          "som": "p, como em pai",
          "fala": "pístis",
          "tts": "πίστις",
          "mp3": ""
        },
        "explicacao": "Exemplo: πίστις, fé (Strong G4102), em Hebreus 11.1: ἔστιν δὲ πίστις, ora, a fé é. Pi é o p sem sopro; o p aspirado antigo é o fi φ."
      },
      {
        "id": "ro",
        "original": "Ρ ρ",
        "traducao": "Rô",
        "classe": "Consoante líquida · 17ª letra",
        "erasmiana": {
          "translit": "Rô · rhêma",
          "som": "r vibrante",
          "fala": "ríma",
          "tts": "ῥῆμα",
          "mp3": ""
        },
        "koine": {
          "translit": "Rô · rhêma",
          "som": "r vibrante; no início da palavra, com espírito áspero: ῥ",
          "fala": "ríma",
          "tts": "ῥῆμα",
          "mp3": ""
        },
        "explicacao": "Exemplo: ῥῆμα, palavra, dito (Strong G4487), em Lucas 1.37: πᾶν ῥῆμα, nenhuma palavra. Rô inicial leva sempre espírito áspero: ῥῆμα."
      },
      {
        "id": "sigma",
        "original": "Σ σ / ς",
        "traducao": "Sigma",
        "classe": "Consoante sibilante · 18ª letra",
        "erasmiana": {
          "translit": "Sigma · sōtēría / sotiría",
          "som": "s, como em sal",
          "fala": "sotiría",
          "tts": "σωτηρία",
          "mp3": ""
        },
        "koine": {
          "translit": "Sigma · sōtēría / sotiría",
          "som": "s, como em sal",
          "fala": "sotiría",
          "tts": "σωτηρία",
          "mp3": ""
        },
        "explicacao": "Exemplo: σωτηρία, salvação (Strong G4991), em Lucas 19.9: σήμερον σωτηρία τῷ οἴκῳ τούτῳ ἐγένετο, hoje houve salvação nesta casa. No fim da palavra o sigma muda de forma: λόγος, com ς final."
      },
      {
        "id": "tau",
        "original": "Τ τ",
        "traducao": "Tau",
        "classe": "Consoante · 19ª letra",
        "erasmiana": {
          "translit": "Tau · téknon",
          "som": "t, como em tela",
          "fala": "téknon",
          "tts": "τέκνον",
          "mp3": ""
        },
        "koine": {
          "translit": "Tau · téknon",
          "som": "t, como em tela",
          "fala": "téknon",
          "tts": "τέκνον",
          "mp3": ""
        },
        "explicacao": "Exemplo: τέκνον, filho, criança (Strong G5043), em João 1.12 na forma τέκνα: τέκνα θεοῦ γενέσθαι, tornarem-se filhos de Deus."
      },
      {
        "id": "ipsilon",
        "original": "Υ υ",
        "traducao": "Ípsilon",
        "classe": "Vogal · 20ª letra",
        "erasmiana": {
          "translit": "Ípsilon · huiós",
          "som": "ü [y], como o u francês; muitos seminários leem i",
          "fala": "iiós",
          "tts": "υἱός",
          "mp3": ""
        },
        "koine": {
          "translit": "Ípsilon · huiós",
          "som": "ü [y], ainda arredondado no século I; depois vira i",
          "fala": "iiós",
          "tts": "υἱός",
          "mp3": ""
        },
        "explicacao": "Exemplo: υἱός, filho (Strong G5207), em Mateus 1.1 na forma υἱοῦ: υἱοῦ Δαυίδ, filho de Davi. O som [y] é o i com os lábios arredondados, como o u francês."
      },
      {
        "id": "fi",
        "original": "Φ φ",
        "traducao": "Fi",
        "classe": "Consoante aspirada · 21ª letra",
        "erasmiana": {
          "translit": "Fi · phôs / fos",
          "som": "p aspirado [pʰ]; a leitura escolar comum é f",
          "fala": "fos",
          "tts": "φῶς",
          "mp3": ""
        },
        "koine": {
          "translit": "Fi · phôs / fos",
          "som": "f, como em fé",
          "fala": "fos",
          "tts": "φῶς",
          "mp3": ""
        },
        "explicacao": "Exemplo: φῶς, luz (Strong G5457), em João 1.4: τὸ φῶς τῶν ἀνθρώπων, a luz dos homens. Na Koiné o fi já era f fricativo."
      },
      {
        "id": "qui",
        "original": "Χ χ",
        "traducao": "Qui",
        "classe": "Consoante aspirada · 22ª letra",
        "erasmiana": {
          "translit": "Qui · Christós",
          "som": "k aspirado [kʰ]; a leitura escolar comum é o ch alemão de Bach",
          "fala": "kristós",
          "tts": "Χριστός",
          "mp3": ""
        },
        "koine": {
          "translit": "Qui · Christós",
          "som": "fricativa [x], como o ch alemão de Bach; antes de e/i, [ç]",
          "fala": "kristós",
          "tts": "Χριστός",
          "mp3": ""
        },
        "explicacao": "Exemplo: Χριστός, Cristo, Ungido (Strong G5547), em João 1.17 na forma Ἰησοῦ Χριστοῦ. Não é o x português nem k simples: é sopro no fundo da garganta."
      },
      {
        "id": "psi",
        "original": "Ψ ψ",
        "traducao": "Psi",
        "classe": "Consoante dupla · 23ª letra",
        "erasmiana": {
          "translit": "Psi · psychḗ / psikhí",
          "som": "ps, como em psicologia",
          "fala": "psikí",
          "tts": "ψυχή",
          "mp3": ""
        },
        "koine": {
          "translit": "Psi · psychḗ / psikhí",
          "som": "ps, como em psicologia",
          "fala": "psikí",
          "tts": "ψυχή",
          "mp3": ""
        },
        "explicacao": "Exemplo: ψυχή, alma, vida (Strong G5590), em Mateus 22.37 na forma ψυχῇ: ἐν ὅλῃ τῇ ψυχῇ σου, de toda a tua alma. Uma só letra para p + s."
      },
      {
        "id": "omega",
        "original": "Ω ω",
        "traducao": "Ômega",
        "classe": "Vogal longa · 24ª letra",
        "erasmiana": {
          "translit": "Ômega · hṓra / óra",
          "som": "ō longo, ô prolongado",
          "fala": "óra",
          "tts": "ὥρα",
          "mp3": ""
        },
        "koine": {
          "translit": "Ômega · hṓra / óra",
          "som": "o, sem distinção de duração do ômicron",
          "fala": "óra",
          "tts": "ὥρα",
          "mp3": ""
        },
        "explicacao": "Exemplo: ὥρα, hora (Strong G5610), em João 2.4: οὔπω ἥκει ἡ ὥρα μου, ainda não chegou a minha hora. Na Koiné, ômega e ômicron já soavam iguais; a diferença ficou só na escrita."
      }
    ]
  },
  {
    "id": "licao-1-2",
    "menuNome": "1.2 Vogais, Ditongos Próprios e Impróprios (Iota Subscrito)",
    "grupo": "Nível 1 · Iniciante",
    "nivel": "Nível 1 · Iniciante (Alfabetização, Fonologia e Acentuação)",
    "modulo": "Módulo 1 · Alfabetização, Fonologia e Acentuação",
    "tag": "Nível 1 · Módulo 1 · Lição 1.2",
    "titulo": "Vogais, Ditongos Próprios e Impróprios",
    "descricao": "As 7 vogais e os ditongos, onde a leitura da escola e a pronúncia histórica mais se separam: αι, ει, οι, αυ, ευ, ου, υι e o iota subscrito que marca o dativo sem soar.",
    "itens": [
      {
        "id": "vogais",
        "original": "α ε η ι ο υ ω",
        "traducao": "As 7 Vogais",
        "classe": "Fonologia · Vogais",
        "erasmiana": {
          "translit": "a, e, ē, i, o, y, ō",
          "som": "breves ε e ο; longas η e ω; α, ι e υ curtas ou longas",
          "fala": "iméra",
          "tts": "ἡμέρα",
          "mp3": ""
        },
        "koine": {
          "translit": "a, e, i, i, o, y, o",
          "som": "η já soa i e ω já soa o; a duração vocálica se perdeu",
          "fala": "iméra",
          "tts": "ἡμέρα",
          "mp3": ""
        },
        "explicacao": "O grego tem 7 vogais escritas. Na leitura escolar, ε e ο são breves, η e ω longas, e α, ι e υ podem ser curtas ou longas. Na Koiné do século I, a duração já não distinguia palavras: η soava i, como em ἡμέρα (Strong G2250), e ω soava o, como em ὥρα (Strong G5610). Por isso a escrita guarda diferenças que o ouvido já não ouvia."
      },
      {
        "id": "ditongo-ai",
        "original": "αι",
        "traducao": "Ditongo αι",
        "classe": "Fonologia · Ditongo próprio",
        "erasmiana": {
          "translit": "kai",
          "som": "ai, como em pai",
          "fala": "ké",
          "tts": "καί",
          "mp3": ""
        },
        "koine": {
          "translit": "ke",
          "som": "é aberto [e]",
          "fala": "ké",
          "tts": "καί",
          "mp3": ""
        },
        "explicacao": "Exemplo: καί, e, também (Strong G2532), em João 1.1: καὶ θεὸς ἦν ὁ λόγος. A escola lê kai, com ditongo audível; na Koiné, αι já soava como e aberto: ke. É uma das marcas mais claras da pronúncia histórica."
      },
      {
        "id": "ditongo-ei",
        "original": "ει",
        "traducao": "Ditongo ει",
        "classe": "Fonologia · Ditongo próprio",
        "erasmiana": {
          "translit": "eirḗnē",
          "som": "ei, como em lei",
          "fala": "irínin",
          "tts": "εἰρήνην",
          "mp3": ""
        },
        "koine": {
          "translit": "irínin",
          "som": "i longo",
          "fala": "irínin",
          "tts": "εἰρήνην",
          "mp3": ""
        },
        "explicacao": "Exemplo: εἰρήνη, paz (Strong G1515), em João 14.27 na forma εἰρήνην: εἰρήνην ἀφίημι ὑμῖν, deixo-vos a paz. A escola lê ei; na Koiné, ει já soava i: irínin."
      },
      {
        "id": "ditongo-oi",
        "original": "οι",
        "traducao": "Ditongo οι",
        "classe": "Fonologia · Ditongo próprio",
        "erasmiana": {
          "translit": "oîkos",
          "som": "oi, como em boi",
          "fala": "íkos",
          "tts": "οἶκος",
          "mp3": ""
        },
        "koine": {
          "translit": "íkos",
          "som": "ü [y], caminhando para i",
          "fala": "íkos",
          "tts": "οἶκος",
          "mp3": ""
        },
        "explicacao": "Exemplo: οἶκος, casa (Strong G3624), em Lucas 19.9 na forma οἴκῳ: σωτηρία τῷ οἴκῳ τούτῳ, salvação a esta casa. A escola lê oi; na Koiné, οι soava como o ü francês e depois virou i."
      },
      {
        "id": "ditongo-au",
        "original": "αυ",
        "traducao": "Ditongo αυ",
        "classe": "Fonologia · Ditongo próprio",
        "erasmiana": {
          "translit": "autós",
          "som": "au, como em auto",
          "fala": "aftós",
          "tts": "αὐτός",
          "mp3": ""
        },
        "koine": {
          "translit": "aftós",
          "som": "av antes de vogal e consoante sonora; af antes de consoante surda",
          "fala": "aftós",
          "tts": "αὐτός",
          "mp3": ""
        },
        "explicacao": "Exemplo: αὐτός, ele, mesmo (Strong G846), em Mateus 1.21: αὐτὸς γὰρ σώσει, pois ele salvará. Na Koiné, o υ de αυ virou fricativa: aftós, porque segue consoante surda. Antes de vogal, soa av."
      },
      {
        "id": "ditongo-eu",
        "original": "ευ / ηυ",
        "traducao": "Ditongos ευ e ηυ",
        "classe": "Fonologia · Ditongo próprio",
        "erasmiana": {
          "translit": "euangelíou",
          "som": "eu, como em eu",
          "fala": "evangélion",
          "tts": "εὐαγγέλιον",
          "mp3": ""
        },
        "koine": {
          "translit": "evangelíu",
          "som": "ev antes de vogal e consoante sonora; ef antes de consoante surda",
          "fala": "evangélion",
          "tts": "εὐαγγέλιον",
          "mp3": ""
        },
        "explicacao": "Exemplo: εὐαγγέλιον, evangelho, boa notícia (Strong G2098), em Marcos 1.1 na forma εὐαγγελίου: ἀρχὴ τοῦ εὐαγγελίου, princípio do evangelho. Na Koiné lê-se evangelíu, com v. O mesmo vale para ηυ, mais raro."
      },
      {
        "id": "ditongo-ou-ui",
        "original": "ου / υι",
        "traducao": "Ditongos ου e υι",
        "classe": "Fonologia · Ditongo próprio",
        "erasmiana": {
          "translit": "ouranôn · huioû",
          "som": "ου como u longo; υι como ui",
          "fala": "uranós",
          "tts": "οὐρανός",
          "mp3": ""
        },
        "koine": {
          "translit": "uranón · iú",
          "som": "ου como u; υι com ü [y] caminhando para i",
          "fala": "uranós",
          "tts": "οὐρανός",
          "mp3": ""
        },
        "explicacao": "Dois ditongos de uma vez. ου soa u nas duas tradições: οὐρανός, céu (Strong G3772), em Mateus 5.3 na forma οὐρανῶν. υι aparece em υἱός, filho (Strong G5207), em Mateus 1.1 na forma υἱοῦ: a escola lê ui; na Koiné, o som era o ü arredondado, depois i."
      },
      {
        "id": "iota-subscrito",
        "original": "ᾳ ῃ ῳ",
        "traducao": "Ditongos Impróprios e Iota Subscrito",
        "classe": "Fonologia · Iota subscrito",
        "erasmiana": {
          "translit": "en tē̂i archē̂i",
          "som": "o iota subscrito não se pronuncia na leitura escolar",
          "fala": "en ti arkí",
          "tts": "ἐν τῇ ἀρχῇ",
          "mp3": ""
        },
        "koine": {
          "translit": "en ti arkhí",
          "som": "o iota subscrito não se pronuncia",
          "fala": "en ti arkí",
          "tts": "ἐν τῇ ἀρχῇ",
          "mp3": ""
        },
        "explicacao": "Nas vogais longas α, η e ω, o iota antigo deixou de soar e passou a ser escrito pequeno, abaixo da letra: ᾳ, ῃ, ῳ. Com maiúscula, escreve-se ao lado: ᾼ, ῌ, ῼ, o iota adscrito. Não altera a pronúncia, mas marca gramática, sobretudo o caso dativo: ἐν τῇ ἀρχῇ, no princípio (João 1.1), com iota subscrito em τῇ e em ἀρχῇ."
      }
    ]
  },
  {
    "id": "licao-1-3",
    "menuNome": "1.3 Espiritações (Áspera e Branda), Apóstrofo, Crase e Nu Móvel",
    "grupo": "Nível 1 · Iniciante",
    "nivel": "Nível 1 · Iniciante (Alfabetização, Fonologia e Acentuação)",
    "modulo": "Módulo 1 · Alfabetização, Fonologia e Acentuação",
    "tag": "Nível 1 · Módulo 1 · Lição 1.3",
    "titulo": "Espiritações, Apóstrofo, Crase e Nu Móvel",
    "descricao": "Os sinais que acompanham as vogais iniciais e o encontro de palavras: espírito brando e áspero, gama nasal, elisão, crase, nu móvel e trema, com exemplos do Novo Testamento.",
    "itens": [
      {
        "id": "espirito-brando",
        "original": "ἀ",
        "traducao": "Espírito Brando (Psile)",
        "classe": "Sinais · Espíritos",
        "erasmiana": {
          "translit": "apóstolos",
          "som": "sem aspiração inicial",
          "fala": "apóstolos",
          "tts": "ἀπόστολος",
          "mp3": ""
        },
        "koine": {
          "translit": "apóstolos",
          "som": "sem aspiração inicial",
          "fala": "apóstolos",
          "tts": "ἀπόστολος",
          "mp3": ""
        },
        "explicacao": "Toda palavra que começa por vogal ou ditongo leva um espírito sobre a primeira vogal. O brando, ᾿, não altera o som. Exemplo: ἀπόστολος, apóstolo (Strong G652), em Romanos 1.1: κλητὸς ἀπόστολος, chamado apóstolo. Em ditongo, o espírito vai sobre a segunda vogal: αὐτός."
      },
      {
        "id": "espirito-aspero",
        "original": "ἁ / ῥ",
        "traducao": "Espírito Áspero (Daseia)",
        "classe": "Sinais · Espíritos",
        "erasmiana": {
          "translit": "hamartían · rhêma",
          "som": "h aspirado inicial, como o h inglês de house",
          "fala": "amartía",
          "tts": "ἁμαρτία",
          "mp3": ""
        },
        "koine": {
          "translit": "amartían · ríma",
          "som": "a aspiração inicial já caía em amplas regiões da Koiné",
          "fala": "amartía",
          "tts": "ἁμαρτία",
          "mp3": ""
        },
        "explicacao": "O espírito áspero, ῾, marca aspiração inicial na leitura escolar. Exemplo: ἁμαρτία, pecado (Strong G266), em João 1.29 na forma ἁμαρτίαν: ὁ αἴρων τὴν ἁμαρτίαν τοῦ κόσμου, o que tira o pecado do mundo. O rô inicial leva sempre espírito áspero: ῥῆμα, palavra (Strong G4487, Lucas 1.37). Depois de palavra terminada em consoante muda, a aspiração a transforma: κατ᾿ ὅλον vira καθόλου."
      },
      {
        "id": "nasais",
        "original": "γγ γκ γξ γχ",
        "traducao": "Gama Nasal",
        "classe": "Fonologia · Consoantes nasais",
        "erasmiana": {
          "translit": "ángelos",
          "som": "o primeiro γ soa n, como em manga",
          "fala": "ánguelos",
          "tts": "ἄγγελος",
          "mp3": ""
        },
        "koine": {
          "translit": "ánguelos",
          "som": "o primeiro γ soa n; o segundo é fricativa [ɣ]",
          "fala": "ánguelos",
          "tts": "ἄγγελος",
          "mp3": ""
        },
        "explicacao": "Antes de γ, κ, ξ e χ, o gama assume som nasal, como o n de manga. Exemplo: ἄγγελος, anjo, mensageiro (Strong G32), em Mateus 1.20: ἄγγελος κυρίου, anjo do Senhor. Lê-se ánguelos, nunca ag-guelos com g duro duplo."
      },
      {
        "id": "elisao",
        "original": "δι᾿ αὐτοῦ",
        "traducao": "Elisão e Apóstrofo",
        "classe": "Sinais · Elisão",
        "erasmiana": {
          "translit": "di᾿ autoû",
          "som": "queda da vogal breve final antes de vogal",
          "fala": "di aftú",
          "tts": "δι᾿ αὐτοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "di aftú",
          "som": "queda da vogal breve final antes de vogal",
          "fala": "di aftú",
          "tts": "δι᾿ αὐτοῦ",
          "mp3": ""
        },
        "explicacao": "Quando uma palavra termina em vogal breve e a seguinte começa por vogal, a vogal final pode cair; o apóstrofo marca a queda. Exemplo: δι᾿ αὐτοῦ, por meio dele (João 1.3: πάντα δι᾿ αὐτοῦ ἐγένετο, tudo foi feito por meio dele), de διά (Strong G1223) mais αὐτοῦ. O mesmo ocorre em ἀπ᾿, ἐπ᾿, κατ᾿ e μετ᾿."
      },
      {
        "id": "crase",
        "original": "κἀγώ",
        "traducao": "Crase (Corônis)",
        "classe": "Sinais · Crase",
        "erasmiana": {
          "translit": "kagṓ",
          "som": "fusão de καί mais ἐγώ numa palavra só",
          "fala": "kagó",
          "tts": "κἀγώ",
          "mp3": ""
        },
        "koine": {
          "translit": "kagó",
          "som": "fusão de καί mais ἐγώ numa palavra só",
          "fala": "kagó",
          "tts": "κἀγώ",
          "mp3": ""
        },
        "explicacao": "Na crase, duas palavras se fundem numa forma única, marcada pela corônis, sinal igual ao espírito brando. Exemplo: κἀγώ, e eu, eu também (João 1.31: κἀγὼ οὐκ ᾔδειν αὐτόν, e eu não o conhecia), de καί (Strong G2532) mais ἐγώ (Strong G1473). Outras formas comuns: τοὔνομα, de τὸ ὄνομα, e κἀκεῖνος, de καὶ ἐκεῖνος."
      },
      {
        "id": "nu-movel-trema",
        "original": "εἶπεν · Μωϋσῆς",
        "traducao": "Nu Móvel e Trema",
        "classe": "Sinais · Nu móvel e trema",
        "erasmiana": {
          "translit": "eîpen · Mōÿsês",
          "som": "ν final acrescentado antes de vogal ou no fim da frase",
          "fala": "ípen",
          "tts": "εἶπεν",
          "mp3": ""
        },
        "koine": {
          "translit": "ípen · Moïsís",
          "som": "ν final acrescentado antes de vogal ou no fim da frase",
          "fala": "ípen",
          "tts": "εἶπεν",
          "mp3": ""
        },
        "explicacao": "O nu móvel é um ν final que aparece antes de palavra começada por vogal ou no fim da frase, para evitar o hiato: εἶπεν αὐτοῖς, disse-lhes (João 2.19). Aparece em verbos na 3ª pessoa do singular, no dativo plural em -σιν e em ἐστίν. Já o trema, ¨, separa vogais que não formam ditongo: Μωϋσῆς, Moisés (Strong G3475), em João 1.17 na forma Μωϋσέως; o υ soa separado do ω."
      }
    ]
  },
  {
    "id": "licao-1-4",
    "menuNome": "1.4 Sistema de Acentuação Politônica, Sílabas e Ênclise",
    "grupo": "Nível 1 · Iniciante",
    "nivel": "Nível 1 · Iniciante (Alfabetização, Fonologia e Acentuação)",
    "modulo": "Módulo 1 · Alfabetização, Fonologia e Acentuação",
    "tag": "Nível 1 · Módulo 1 · Lição 1.4",
    "titulo": "Acentuação Politônica, Sílabas e Ênclise",
    "descricao": "Como o acento grego funciona: divisão silábica, os três acentos, as leis de restrição, pares mínimos e as palavras proclíticas e enclíticas que se apoiam nas vizinhas.",
    "itens": [
      {
        "id": "silabas",
        "original": "ἄν-θρω-πος",
        "traducao": "Divisão Silábica",
        "classe": "Acentuação · Sílabas",
        "erasmiana": {
          "translit": "ánthrōpos",
          "som": "última, penúltima e antepenúltima",
          "fala": "ántropos",
          "tts": "ἄνθρωπος",
          "mp3": ""
        },
        "koine": {
          "translit": "ánthropos",
          "som": "última, penúltima e antepenúltima",
          "fala": "ántropos",
          "tts": "ἄνθρωπος",
          "mp3": ""
        },
        "explicacao": "Exemplo: ἄνθρωπος, homem, ser humano (Strong G444), em João 1.6: ἐγένετο ἄνθρωπος, houve um homem. A sílaba se divide em ἄν-θρω-πος. As três últimas sílabas têm nome: última (πος), penúltima (θρω) e antepenúltima (ἄν). O acento grego só pode cair numa dessas três. Ditongos contam como uma sílaba só."
      },
      {
        "id": "tres-acentos",
        "original": "θεὸς ἦν",
        "traducao": "Os 3 Acentos: Agudo, Grave e Circunflexo",
        "classe": "Acentuação · Acentos",
        "erasmiana": {
          "translit": "theòs ên",
          "som": "agudo ´, grave ` e circunflexo ῀",
          "fala": "teós in",
          "tts": "θεὸς ἦν",
          "mp3": ""
        },
        "koine": {
          "translit": "theós in",
          "som": "agudo ´, grave ` e circunflexo ῀",
          "fala": "teós in",
          "tts": "θεὸς ἦν",
          "mp3": ""
        },
        "explicacao": "O grego escrito tem três acentos: agudo (´), grave (`) e circunflexo (῀), nascidos de um sistema de tom musical. Quando o agudo está na última sílaba e outra palavra segue sem pausa, ele vira grave: θεός, Deus (Strong G2316), aparece como θεὸς em João 1.1: καὶ θεὸς ἦν ὁ λόγος. O circunflexo só cai sobre vogal longa ou ditongo."
      },
      {
        "id": "leis-acento",
        "original": "λόγος · δῶρον",
        "traducao": "Leis de Restrição do Acento",
        "classe": "Acentuação · Leis do acento",
        "erasmiana": {
          "translit": "lógos · dôron",
          "som": "o acento recua até onde a última sílaba permite",
          "fala": "dóron",
          "tts": "δῶρον",
          "mp3": ""
        },
        "koine": {
          "translit": "lógos · dóron",
          "som": "o acento recua até onde a última sílaba permite",
          "fala": "dóron",
          "tts": "δῶρον",
          "mp3": ""
        },
        "explicacao": "Duas leis governam a posição do acento. Primeira: o agudo só recua até a antepenúltima se a última sílaba for breve; se a última for longa, recua no máximo até a penúltima. Segunda, a lei sotera: vogal longa ou ditongo acentuado na penúltima leva circunflexo quando a última é breve, como em δῶρον, dom, presente (Strong G1435, Efésios 2.8: θεοῦ τὸ δῶρον, dom de Deus). Comparar λόγος, palavra (Strong G3056, João 1.1)."
      },
      {
        "id": "pares-minimos",
        "original": "εἰμί / εἶμι · ἥ / ἤ",
        "traducao": "Pares Mínimos pelo Acento e Espírito",
        "classe": "Acentuação · Pares mínimos",
        "erasmiana": {
          "translit": "eimí / eîmi · hḗ / ḗ",
          "som": "o acento e o espírito distinguem palavras iguais nas letras",
          "fala": "egó ími",
          "tts": "ἐγώ εἰμι",
          "mp3": ""
        },
        "koine": {
          "translit": "imí / ími · i / i",
          "som": "na Koiné os pares já soavam iguais; a escrita os distingue",
          "fala": "egó ími",
          "tts": "ἐγώ εἰμι",
          "mp3": ""
        },
        "explicacao": "Acento e espírito mudam o sentido. εἰμί, eu sou, em João 6.35: ἐγώ εἰμι ὁ ἄρτος τῆς ζωῆς, eu sou o pão da vida; εἶμι, eu vou, é forma do grego clássico e não ocorre no Novo Testamento, fica aqui só como contraste. ἥ, a qual, pronome relativo feminino, em Lucas 2.37: ἥ οὐκ ἀφίστατο τοῦ ἱεροῦ; ἤ, ou, em Mateus 5.17: ἢ τοὺς προφήτας, ou os profetas (Strong G2228). Na pronúncia da Koiné, os pares já se confundiam no ouvido; é a escrita que os separa."
      },
      {
        "id": "procliticas",
        "original": "ἐν ἀρχῇ",
        "traducao": "Palavras Proclíticas",
        "classe": "Acentuação · Proclíticas",
        "erasmiana": {
          "translit": "en archē̂i",
          "som": "sem acento próprio; apoiam-se na palavra seguinte",
          "fala": "en arkí",
          "tts": "ἐν ἀρχῇ",
          "mp3": ""
        },
        "koine": {
          "translit": "en arkhí",
          "som": "sem acento próprio; apoiam-se na palavra seguinte",
          "fala": "en arkí",
          "tts": "ἐν ἀρχῇ",
          "mp3": ""
        },
        "explicacao": "Proclíticas são palavras sem acento próprio, que se apoiam na seguinte: os artigos ὁ, ἡ, οἱ, αἱ; as preposições ἐν, εἰς, ἐκ; a conjunção εἰ, se; ὡς, como; e a negação οὐ, οὐκ, οὐχ. Exemplo: ἐν ἀρχῇ, no princípio (João 1.1), em que ἐν (Strong G1722) não leva acento e forma uma unidade de leitura com ἀρχῇ."
      },
      {
        "id": "encliticas",
        "original": "οὗτός ἐστιν",
        "traducao": "Palavras Enclíticas",
        "classe": "Acentuação · Enclíticas",
        "erasmiana": {
          "translit": "hoûtós estin",
          "som": "lançam o acento na palavra anterior",
          "fala": "útos estín",
          "tts": "οὗτός ἐστιν",
          "mp3": ""
        },
        "koine": {
          "translit": "útos estín",
          "som": "lançam o acento na palavra anterior",
          "fala": "útos estín",
          "tts": "οὗτός ἐστιν",
          "mp3": ""
        },
        "explicacao": "Enclíticas são palavras que lançam o seu acento sobre a palavra anterior: formas de εἰμί no presente, como ἐστίν, é; pronomes indefinidos, como τις, alguém; e partículas, como τε e γε. Exemplo: οὗτός ἐστιν, este é (João 1.30: οὗτός ἐστιν ὑπὲρ οὗ ἐγὼ εἶπον), em que οὗτος recebe um segundo acento por causa do ἐστιν enclítico que segue."
      }
    ]
  },
  {
    "id": "licao-1-5",
    "menuNome": "1.5 Distinção Fonética e Visual (Pares de Sons e Letras)",
    "grupo": "Nível 1 · Iniciante",
    "nivel": "Nível 1 · Iniciante (Alfabetização, Fonologia e Acentuação)",
    "modulo": "Módulo 1 · Alfabetização, Fonologia e Acentuação",
    "tag": "Nível 1 · Módulo 1 · Lição 1.5",
    "titulo": "Distinção Fonética e Visual (Pares de Sons e Letras)",
    "descricao": "Contrastes que o ouvido e o olho precisam separar: vogais longas e breves, ditongos, consoantes aspiradas e simples e letras minúsculas parecidas, com pares reais do Novo Testamento e códigos Strong.",
    "itens": [
      {
        "id": "epsilon-eta",
        "original": "ἐν · ἦν",
        "traducao": "Épsilon × Eta: ἐν (em) · ἦν (era)",
        "classe": "1.5 · Par Vocálico E",
        "erasmiana": {
          "translit": "en · ên",
          "som": "ε: é aberto breve [ɛ] · η: ê fechado longo [eː]",
          "fala": "en · in",
          "tts": "ἐν ἀρχῇ ἦν",
          "mp3": ""
        },
        "koine": {
          "translit": "en · in",
          "som": "ε: é breve [ɛ] · η: em fechamento para [i], ritmo variável por região",
          "fala": "en · in",
          "tts": "ἐν ἀρχῇ ἦν",
          "mp3": ""
        },
        "explicacao": "Uma letra muda a classe gramatical e o sentido: ἐν é a preposição em (Strong G1722) e ἦν é o Imperfeito de εἰμί, era (Strong G1510). Os dois aparecem juntos em João 1.1: Ἐν ἀρχῇ ἦν ὁ λόγος, no princípio era o Verbo. Na escola, ε soa é breve e η soa ê longo. Na Koiné do século I o η estava em curso de fechamento em direção a i, em ritmo diferente por região; é reconstrução, sem afirmar distinção plena em toda parte."
      },
      {
        "id": "omicron-omega",
        "original": "ἔχομεν · ἔχωμεν",
        "traducao": "Ômicron × Ômega: ἔχομεν (temos) · ἔχωμεν (tenhamos)",
        "classe": "1.5 · Par Vocálico O",
        "erasmiana": {
          "translit": "échomen · échōmen",
          "som": "ο: ó aberto breve [ɔ] · ω: ô fechado longo [oː]",
          "fala": "ékomen · ékomen",
          "tts": "ἔχομεν",
          "mp3": ""
        },
        "koine": {
          "translit": "echomen · echomen",
          "som": "ο: ó breve · ω: ô longo, com a duração já enfraquecendo",
          "fala": "ékomen · ékomen",
          "tts": "ἔχομεν",
          "mp3": ""
        },
        "explicacao": "O alongamento de ο para ω é a marca visual do Subjuntivo: no paradigma declarado de λύω, λύομεν, desatamos, Indicativo, contra λύωμεν, desatemos, Subjuntivo. Exemplo real com variante textual declarada: Romanos 5.1 traz ἔχομεν, temos paz, Indicativo, no texto SBL; parte da tradição manuscrita lê ἔχωμεν, tenhamos paz, Subjuntivo hortatório. Uma letra, dois modos. A duração vocálica já enfraquecia na Koiné, e é por isso que a confusão entre ο e ω aparece nos manuscritos."
      },
      {
        "id": "tau-theta",
        "original": "τόπος · θεός",
        "traducao": "Tau × Theta: τόπος (lugar) · θεός (Deus)",
        "classe": "1.5 · Par Dental",
        "erasmiana": {
          "translit": "tópos · theós",
          "som": "τ: t seco [t] · θ: t aspirado [tʰ], th surdo de think",
          "fala": "tópos · teós",
          "tts": "τόπος θεός",
          "mp3": ""
        },
        "koine": {
          "translit": "topos · theos",
          "som": "τ: t seco [t] · θ: fricativa interdental surda [θ]",
          "fala": "tópos · teós",
          "tts": "τόπος θεός",
          "mp3": ""
        },
        "explicacao": "O Tau é consoante muda e seca; o Theta exige passagem de ar. τόπος, lugar (Strong G5117), em Lucas 2.7: οὐκ ἦν αὐτοῖς τόπος, não havia lugar para eles. θεός, Deus (Strong G2316), em João 1.1: καὶ θεὸς ἦν ὁ λόγος. Na escola o θ lê-se aspirado; na Koiné do século I já era a fricativa do th inglês surdo."
      },
      {
        "id": "pi-phi",
        "original": "πῶς · φῶς",
        "traducao": "Pi × Phi: πῶς (como?) · φῶς (luz)",
        "classe": "1.5 · Par Labial",
        "erasmiana": {
          "translit": "pôs · phôs",
          "som": "π: p seco [p] · φ: f [f], de p aspirado [pʰ]",
          "fala": "pós · fós",
          "tts": "πῶς φῶς",
          "mp3": ""
        },
        "koine": {
          "translit": "pos · phos",
          "som": "π: p seco [p] · φ: fricativa labial surda, f soprado",
          "fala": "pós · fós",
          "tts": "πῶς φῶς",
          "mp3": ""
        },
        "explicacao": "Par mínimo célebre: uma consoante muda a pergunta em substantivo teológico. πῶς, como? (Strong G4459), em João 3.4: Πῶς δύναται ἄνθρωπος γεννηθῆναι γέρων ὤν; como pode um homem nascer sendo velho? φῶς, luz (Strong G5457), em João 1.4: ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων, a vida era a luz dos homens. Na Koiné o φ já soava f fricativo."
      },
      {
        "id": "kappa-chi",
        "original": "καρπός · χάρις",
        "traducao": "Kappa × Chi: καρπός (fruto) · χάρις (graça)",
        "classe": "1.5 · Par Velar",
        "erasmiana": {
          "translit": "karpós · cháris",
          "som": "κ: k seco [k] · χ: kh raspado [x], como rr forte",
          "fala": "karpós · rráris",
          "tts": "καρπός χάρις",
          "mp3": ""
        },
        "koine": {
          "translit": "karpos · charis",
          "som": "κ: k seco [k] · χ: fricativa velar surda [x], raspado no véu palatino",
          "fala": "karpós · rráris",
          "tts": "καρπός χάρις",
          "mp3": ""
        },
        "explicacao": "O Kappa é limpo, como o c de casa; o Chi é raspado na garganta. καρπός, fruto (Strong G2590), em Gálatas 5.22: ὁ δὲ καρπὸς τοῦ πνεύματός ἐστιν ἀγάπη, o fruto do Espírito é amor. χάρις, graça (Strong G5485), em Efésios 2.8 na forma do Dativo: τῇ γὰρ χάριτί ἐστε σεσῳσμένοι, pela graça sois salvos."
      },
      {
        "id": "iota-upsilon-ditongos",
        "original": "εἰς · υἱός",
        "traducao": "Iota, Upsilon, ει e οι: εἰς (para) · υἱός (filho)",
        "classe": "1.5 · Contraste Vocálico",
        "erasmiana": {
          "translit": "eis · hyiós",
          "som": "ι: i · υ: u francês [y] · ει: ei · οι: oi",
          "fala": "is · iiós",
          "tts": "εἰς υἱός",
          "mp3": ""
        },
        "koine": {
          "translit": "eis · hyios",
          "som": "ι e ει: i longo [iː] · υ e οι: u francês arredondado [y], em ritmos regionais",
          "fala": "is · iiós",
          "tts": "εἰς υἱός",
          "mp3": ""
        },
        "explicacao": "Este cartão evita o itacismo tardio, quando ι, ει, οι, υ e η acabaram todos em i. No século I ainda se distinguiam, em ritmos diferentes por região, o som de i, de ι e ει, do som arredondado de u francês, de υ e οι. εἰς, para, em direção a (Strong G1519), em João 1.12: τοῖς πιστεύουσιν εἰς τὸ ὄνομα αὐτοῦ, aos que creem no seu nome. υἱός, filho (Strong G5207), em Mateus 1.1 na forma do Genitivo: υἱοῦ Δαυίδ, filho de Davi."
      },
      {
        "id": "nu-upsilon-zeta-xi",
        "original": "νῦν · ὑπέρ · ζωή · δόξα",
        "traducao": "Nu × Upsilon e Zeta × Xi: νῦν (agora) · ζωή (vida) · δόξα (glória)",
        "classe": "1.5 · Par Visual Minúsculo",
        "erasmiana": {
          "translit": "nŷn · hypér · zōḗ · dóxa",
          "som": "ν: n · υ: y, u francês · ζ: zd/z · ξ: ks",
          "fala": "nin · ipér · zoí · dókssa",
          "tts": "νῦν ζωή δόξα",
          "mp3": ""
        },
        "koine": {
          "translit": "nyn · hyper · zoe · doxa",
          "som": "ν: n · υ: y arredondado · ζ: z · ξ: ks",
          "fala": "nin · ipér · zoí · dókssa",
          "tts": "νῦν ζωή δόξα",
          "mp3": ""
        },
        "explicacao": "No minúsculo impresso, o Nu, ν, tem base pontiaguda em V, e o Upsilon, υ, base arredondada em U; os dois se encontram em νῦν, agora (Strong G3568), em Romanos 3.26: ἐν τῷ νῦν καιρῷ, no tempo presente. Romanos 3.21 traz a forma reforçada Νυνὶ δέ. ὑπέρ, em favor de (Strong G5228), em Romanos 8.31: εἰ ὁ θεὸς ὑπὲρ ἡμῶν, se Deus é por nós. O Zeta, ζ, tem curva superior simples, como em ζωή, vida (Strong G2222), João 1.4; o Xi, ξ, tem três voltas horizontais, como em δόξα, glória (Strong G1391), João 1.14 na forma τὴν δόξαν αὐτοῦ."
      }
    ]
  },
  {
    "id": "licao-2-1",
    "menuNome": "2.1 O Sistema de Casos e o Artigo Definido (ὁ, ἡ, τό)",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 · Sistema Nominal",
    "tag": "Nível 2 · Módulo 2 · Lição 2.1",
    "titulo": "O Sistema de Casos e o Artigo Definido (ὁ, ἡ, τό)",
    "descricao": "Os cinco casos, o artigo definido nos três gêneros e o que acontece quando o artigo falta: a base para ler a frase do Novo Testamento.",
    "itens": [
      {
        "id": "cinco-casos",
        "original": "ὁ λόγος · τοῦ λόγου · τῷ λόγῳ · τὸν λόγον · (ὦ) λόγε",
        "traducao": "Os 5 Casos e suas Funções",
        "classe": "Sistema nominal · Casos · G3056",
        "erasmiana": {
          "translit": "ho lógos · toû lógou · tô̧ lógō̧ · tòn lógon · lôge",
          "som": "a terminação marca a função; ō longo e iota subscrito em λόγῳ",
          "fala": "o lógos",
          "tts": "ὁ λόγος",
          "mp3": ""
        },
        "koine": {
          "translit": "o lógos · tu lógou · to lógō · ton lógon · lóge",
          "som": "ω já soa o e o iota subscrito não soa: lógō vira lógo",
          "fala": "o lógos",
          "tts": "ὁ λόγος",
          "mp3": ""
        },
        "explicacao": "A terminação da palavra define a função na frase, não a ordem: Nominativo é o sujeito (ὁ λόγος, a palavra, Strong G3056, em João 1.1); Genitivo marca posse e relação (τοῦ λόγου, da palavra); Dativo, objeto indireto e interesse (τῷ λόγῳ, à palavra); Acusativo, objeto direto (τὸν λόγον, a palavra como objeto); Vocativo, chamamento (λόγε). Por isso o grego pode mover as palavras para dar ênfase sem perder quem faz o quê."
      },
      {
        "id": "artigo-masculino",
        "original": "ὁ · τοῦ · τῷ · τόν | οἱ · τῶν · τοῖς · τούς",
        "traducao": "Artigo Definido Masculino",
        "classe": "Artigo · Masculino · G3056",
        "erasmiana": {
          "translit": "ho, toû, tô̧, tón | hoi, tôn, toîs, toús",
          "som": "oi como em boi; ō longo em τῶν",
          "fala": "o lógos",
          "tts": "ὁ λόγος",
          "mp3": ""
        },
        "koine": {
          "translit": "o, tu, to, ton | i, ton, tis, tus",
          "som": "οι já soa ü a caminho de i; ω soa o; ου soa u",
          "fala": "o lógos",
          "tts": "ὁ λόγος",
          "mp3": ""
        },
        "explicacao": "Declinação completa do artigo masculino: singular ὁ, τοῦ, τῷ, τόν; plural οἱ, τῶν, τοῖς, τούς. Exemplo: João 1.1, ἐν ἀρχῇ ἦν ὁ λόγος, no princípio era o Verbo (λόγος, Strong G3056). O artigo concorda com o substantivo em gênero, número e caso, e é a pista mais rápida para identificar a função da palavra seguinte."
      },
      {
        "id": "artigo-feminino",
        "original": "ἡ · τῆς · τῇ · τήν | αἱ · τῶν · ταῖς · τάς",
        "traducao": "Artigo Definido Feminino",
        "classe": "Artigo · Feminino · G26",
        "erasmiana": {
          "translit": "hē, tês, tȩ̂, tḗn | hai, tôn, taîs, tás",
          "som": "η como ê longo; αι como em pai",
          "fala": "i agápi tu theú",
          "tts": "ἡ ἀγάπη τοῦ θεοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "i, tis, ti, tin | e, ton, tes, tas",
          "som": "η já soa i; αι já soa e aberto; o iota subscrito não soa",
          "fala": "i agápi tu theú",
          "tts": "ἡ ἀγάπη τοῦ θεοῦ",
          "mp3": ""
        },
        "explicacao": "Declinação completa do artigo feminino: singular ἡ, τῆς, τῇ, τήν; plural αἱ, τῶν, ταῖς, τάς. Exemplo com artigo: Romanos 5.5, ἡ ἀγάπη τοῦ θεοῦ ἐκκέχυται ἐν ταῖς καρδίαις ἡμῶν, o amor de Deus foi derramado em nossos corações (ἀγάπη, Strong G26). Atenção: em 1 João 4.8, ὁ θεὸς ἀγάπη ἐστίν, a palavra ἀγάπη vem sem artigo, como predicado; não é exemplo de ἡ ἀγάπη."
      },
      {
        "id": "artigo-neutro",
        "original": "τό · τοῦ · τῷ · τό | τά · τῶν · τοῖς · τά",
        "traducao": "Artigo Definido Neutro",
        "classe": "Artigo · Neutro · G5457",
        "erasmiana": {
          "translit": "tó, toû, tô̧, tó | tá, tôn, toîs, tá",
          "som": "ō longo em τῶν; οι como em boi",
          "fala": "to fós",
          "tts": "τὸ φῶς",
          "mp3": ""
        },
        "koine": {
          "translit": "to, tu, to, to | ta, ton, tis, ta",
          "som": "ω soa o; οι soa ü a caminho de i",
          "fala": "to fós",
          "tts": "τὸ φῶς",
          "mp3": ""
        },
        "explicacao": "Declinação completa do artigo neutro: singular τό, τοῦ, τῷ, τό; plural τά, τῶν, τοῖς, τά. Regra fixa: no neutro, Nominativo e Acusativo são sempre idênticos, no singular e no plural. Exemplo: João 1.5, καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει, e a luz resplandece nas trevas (φῶς, Strong G5457)."
      },
      {
        "id": "anartro-colwell",
        "original": "καὶ θεὸς ἦν ὁ λόγος",
        "traducao": "Sem Artigo: Qualidade, não Indefinição",
        "classe": "Artigo · Anartro · João 1.1",
        "erasmiana": {
          "translit": "kaì theòs ên ho lógos",
          "som": "αι como em pai; η como ê longo",
          "fala": "ke theós in o lógos",
          "tts": "καὶ θεὸς ἦν ὁ λόγος",
          "mp3": ""
        },
        "koine": {
          "translit": "ke theòs in o lógos",
          "som": "αι como e aberto; η como i; θ como fricativa [θ]",
          "fala": "ke theós in o lógos",
          "tts": "καὶ θεὸς ἦν ὁ λόγος",
          "mp3": ""
        },
        "explicacao": "O grego não tem artigo indefinido (um, uma): substantivo sem artigo não é automaticamente indefinido. Em João 1.1, καὶ θεὸς ἦν ὁ λόγος, e o Verbo era Deus, θεός vem sem artigo e antes do verbo. A chamada regra de Colwell observa que predicados definidos nessa posição costumam vir sem artigo, mas ela não prova sozinha que θεός é definido; a leitura mais comum entre os gramáticos é qualitativa: o Verbo era Deus em natureza, sem ser o mesmo que o Pai da frase anterior. É ponto debatido, e o cartão o declara como debate, não como prova fechada."
      },
      {
        "id": "artigo-substantivador",
        "original": "πᾶς ὁ πιστεύων",
        "traducao": "O Artigo como Substantivador",
        "classe": "Artigo · Particípio substantivado · G4100",
        "erasmiana": {
          "translit": "pâs ho pisteúōn",
          "som": "ευ como eu; ω longo no fim",
          "fala": "pas o pistévon",
          "tts": "πᾶς ὁ πιστεύων",
          "mp3": ""
        },
        "koine": {
          "translit": "pas o pistévon",
          "som": "ευ como ev antes de vogal; ω soa o",
          "fala": "pas o pistévon",
          "tts": "πᾶς ὁ πιστεύων",
          "mp3": ""
        },
        "explicacao": "O artigo transforma adjetivo, particípio, advérbio e até frase inteira em substantivo. Exemplo: João 3.16, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται, para que todo o que crê nele não pereça. Aqui ὁ πιστεύων, literalmente o crente, o que está crendo, funciona como substantivo, sujeito da oração. πιστεύω é o Strong G4100."
      }
    ]
  },
  {
    "id": "licao-2-2",
    "menuNome": "2.2 Segunda Declinação (Masculinos em -ος e Neutros em -ον)",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 · Sistema Nominal",
    "tag": "Nível 2 · Módulo 2 · Lição 2.2",
    "titulo": "Segunda Declinação (Masculinos em -ος e Neutros em -ον)",
    "descricao": "A declinação de λόγος e de ἔργον, o sujeito neutro plural e os femininos em -ος que só o artigo denuncia.",
    "itens": [
      {
        "id": "segunda-visao",
        "original": "λόγος · τέκνον · ὁδός",
        "traducao": "Visão Geral da Segunda Declinação",
        "classe": "2ª declinação · Temas em -ο",
        "erasmiana": {
          "translit": "lógos · téknon · hodós",
          "som": "o breve e ō longo se distinguem na escrita",
          "fala": "lógos téknon odós",
          "tts": "λόγος τέκνον ὁδός",
          "mp3": ""
        },
        "koine": {
          "translit": "lógos · téknon · odós",
          "som": "o e ω soam o; a duração se perdeu",
          "fala": "lógos téknon odós",
          "tts": "λόγος τέκνον ὁδός",
          "mp3": ""
        },
        "explicacao": "A segunda declinação, de temas em -ο, é a mais regular da Koiné: masculinos em -ος (λόγος), neutros em -ον (τέκνον, filho) e alguns femininos em -ος (ἡ ὁδός, o caminho), que se reconhecem pelo artigo. Quem domina λόγος e τέκνον lê uma parte enorme do vocabulário do Novo Testamento."
      },
      {
        "id": "masc-singular",
        "original": "λόγος · λόγου · λόγῳ · λόγον · λόγε",
        "traducao": "Masculino Singular: λόγος",
        "classe": "2ª declinação · Masculino · G5207",
        "erasmiana": {
          "translit": "lógos, lógou, lógō̧, lógon, lóge",
          "som": "ou como u; iota subscrito mudo em λόγῳ",
          "fala": "o iós tu theú",
          "tts": "ὁ υἱὸς τοῦ θεοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "lógos, lógou, lógo, lógon, lóge",
          "som": "ου soa u; ω e ο soam o",
          "fala": "o iós tu theú",
          "tts": "ὁ υἱὸς τοῦ θεοῦ",
          "mp3": ""
        },
        "explicacao": "Paradigma do masculino singular: λόγος, λόγου, λόγῳ, λόγον, λόγε. Exemplo real: João 1.34, οὗτός ἐστιν ὁ υἱὸς τοῦ θεοῦ, este é o Filho de Deus. υἱός, filho, é Strong G5207, e τοῦ θεοῦ mostra o Genitivo de posse com artigo. Em Marcos 1.1 a forma é υἱοῦ θεοῦ, no Genitivo, sem artigo em θεοῦ no texto crítico."
      },
      {
        "id": "masc-plural",
        "original": "λόγοι · λόγων · λόγοις · λόγους",
        "traducao": "Masculino Plural: λόγοι",
        "classe": "2ª declinação · Masculino plural · G652",
        "erasmiana": {
          "translit": "lógoi, lógōn, lógois, lógous",
          "som": "οι como em boi; ō longo em λόγων",
          "fala": "i apóstoli",
          "tts": "οἱ ἀπόστολοι",
          "mp3": ""
        },
        "koine": {
          "translit": "lógi, lógon, lógis, lógus",
          "som": "οι soa ü a caminho de i; ω soa o; ου soa u",
          "fala": "i apóstoli",
          "tts": "οἱ ἀπόστολοι",
          "mp3": ""
        },
        "explicacao": "Paradigma do masculino plural: λόγοι, λόγων, λόγοις, λόγους. Exemplo: Lucas 17.5, καὶ εἶπαν οἱ ἀπόστολοι τῷ κυρίῳ, e disseram os apóstolos ao Senhor (ἀπόστολος, Strong G652). Repare no Dativo τῷ κυρίῳ: objeto indireto marcado pela terminação e pelo artigo."
      },
      {
        "id": "neutro-paradigma",
        "original": "ἔργον · ἔργου · ἔργῳ · ἔργον | ἔργα · ἔργων · ἔργοις · ἔργα",
        "traducao": "Neutro: ἔργον e ἔργα",
        "classe": "2ª declinação · Neutro · G2041",
        "erasmiana": {
          "translit": "érgon, érgou, érgō̧, érgon | érga, érgōn, érgois, érga",
          "som": "γ como g duro; ō longo em ἔργων",
          "fala": "ta érga tu theú",
          "tts": "τὰ ἔργα τοῦ θεοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "érgon, érgou, érgo, érgon | érga, érgon, érgis, érga",
          "som": "γ como fricativa [ɣ]; ω soa o; οι soa i",
          "fala": "ta érga tu theú",
          "tts": "τὰ ἔργα τοῦ θεοῦ",
          "mp3": ""
        },
        "explicacao": "Paradigma do neutro: singular ἔργον, ἔργου, ἔργῳ, ἔργον; plural ἔργα, ἔργων, ἔργοις, ἔργα. O Nominativo e o Acusativo plural terminam em -α, marca clássica do neutro. Exemplo: João 6.28, τί ποιῶμεν ἵνα ἐργαζώμεθα τὰ ἔργα τοῦ θεοῦ, que faremos para realizarmos as obras de Deus (ἔργον, Strong G2041)."
      },
      {
        "id": "neutro-plural-verbo",
        "original": "τὰ πρόβατα … ἀκούει",
        "traducao": "Sujeito Neutro Plural, Verbo no Singular",
        "classe": "Sintaxe · Neutro plural · G4263",
        "erasmiana": {
          "translit": "tà próbata tês phōnês autoû akoúei",
          "som": "β como b; η como ê longo; ου como u",
          "fala": "ta próvata akúi",
          "tts": "τὰ πρόβατα ἀκούει",
          "mp3": ""
        },
        "koine": {
          "translit": "ta próvata tis fonís aftú akúi",
          "som": "β como v; η como i; αυ como af antes de consoante surda",
          "fala": "ta próvata akúi",
          "tts": "τὰ πρόβατα ἀκούει",
          "mp3": ""
        },
        "explicacao": "Regra clássica frequente, mas não absoluta na Koiné: sujeito no neutro plural costuma levar o verbo no singular, porque o conjunto é visto como uma unidade. Exemplo: João 10.3, τὰ πρόβατα τῆς φωνῆς αὐτοῦ ἀκούει, as ovelhas ouvem a voz dele, com ἀκούει no singular (πρόβατον, Strong G4263). Mas o próprio João 10.27 traz τὰ πρόβατα τὰ ἐμὰ τῆς φωνῆς μου ἀκούουσιν, com verbo no plural. As duas construções existem; não transforme a tendência em lei sem exceção."
      },
      {
        "id": "femininos-os",
        "original": "ἡ ὁδός · ἡ ἔρημος",
        "traducao": "Femininos em -ος da Segunda Declinação",
        "classe": "2ª declinação · Feminino · G3598",
        "erasmiana": {
          "translit": "hē hodós · hē érēmos",
          "som": "η como ê longo; espírito áspero como h",
          "fala": "i odós",
          "tts": "ἡ ὁδός",
          "mp3": ""
        },
        "koine": {
          "translit": "i odós · i érimos",
          "som": "η como i; a aspiração inicial já se perdia",
          "fala": "i odós",
          "tts": "ἡ ὁδός",
          "mp3": ""
        },
        "explicacao": "Alguns substantivos em -ος são femininos e só o artigo denuncia: ἡ ὁδός, o caminho (Strong G3598), em João 14.6, ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή, eu sou o caminho, a verdade e a vida. E ἡ ἔρημος, o deserto (Strong G2048), em Marcos 1.3 na forma ἐν τῇ ἐρήμῳ: φωνὴ βοῶντος ἐν τῇ ἐρήμῳ, voz do que clama no deserto."
      }
    ]
  },
  {
    "id": "licao-2-3",
    "menuNome": "2.3 Primeira Declinação (Femininos em -α/-η e Masculinos em -ας/-ης)",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 · Sistema Nominal",
    "tag": "Nível 2 · Módulo 2 · Lição 2.3",
    "titulo": "Primeira Declinação (Femininos em -α/-η e Masculinos em -ας/-ης)",
    "descricao": "Femininos em eta, alfa puro e alfa impuro, o plural comum e os masculinos em -ας e -ης.",
    "itens": [
      {
        "id": "primeira-visao",
        "original": "γραφή · καρδία · δόξα",
        "traducao": "Visão Geral da Primeira Declinação",
        "classe": "1ª declinação · Temas em -α/-η",
        "erasmiana": {
          "translit": "graphḗ · kardía · dóxa",
          "som": "η como ê longo; φ como p aspirado ou f",
          "fala": "grafí kardía dókssa",
          "tts": "γραφή καρδία δόξα",
          "mp3": ""
        },
        "koine": {
          "translit": "grafí · kardía · dóxa",
          "som": "η como i; φ como f; δ como fricativa [ð]",
          "fala": "grafí kardía dókssa",
          "tts": "γραφή καρδία δόξα",
          "mp3": ""
        },
        "explicacao": "A primeira declinação, de temas em -α e -η, é majoritariamente feminina e tem três padrões no singular: eta puro (γραφή, γραφῆς), alfa puro após ε, ι e ρ (καρδία, καρδίας) e alfa impuro ou misto (δόξα, δόξης), em que Nominativo e Acusativo têm -α, mas Genitivo e Dativo passam a -ης e -ῃ. O plural é o mesmo para todos os tipos."
      },
      {
        "id": "eta-puro",
        "original": "γραφή · γραφῆς · γραφῇ · γραφήν",
        "traducao": "Feminino em Eta: γραφή",
        "classe": "1ª declinação · Eta puro · G1124",
        "erasmiana": {
          "translit": "graphḗ, graphês, graphȩ̂, graphḗn",
          "som": "η como ê longo em todas as formas",
          "fala": "i grafí",
          "tts": "ἡ γραφή",
          "mp3": ""
        },
        "koine": {
          "translit": "grafí, grafís, grafí, grafín",
          "som": "η como i; o iota subscrito não soa",
          "fala": "i grafí",
          "tts": "ἡ γραφή",
          "mp3": ""
        },
        "explicacao": "Paradigma em eta: γραφή, γραφῆς, γραφῇ, γραφήν. Exemplo: João 19.24, ἵνα ἡ γραφὴ πληρωθῇ ἡ λέγουσα, para se cumprir a Escritura que diz (γραφή, Strong G1124). Outro eta puro: ἀγάπη, em Romanos 13.10, ἡ ἀγάπη τῷ πλησίον κακὸν οὐκ ἐργάζεται, o amor não faz mal ao próximo."
      },
      {
        "id": "alfa-puro",
        "original": "καρδία · καρδίας · καρδίᾳ · καρδίαν",
        "traducao": "Feminino em Alfa Puro: καρδία",
        "classe": "1ª declinação · Alfa puro · G932",
        "erasmiana": {
          "translit": "kardía, kardías, kardía̧, kardían",
          "som": "α permanece em todos os casos do singular",
          "fala": "i vasilía",
          "tts": "ἡ βασιλεία",
          "mp3": ""
        },
        "koine": {
          "translit": "kardía, kardías, kardía, kardían",
          "som": "δ como fricativa [ð]; iota subscrito mudo",
          "fala": "i vasilía",
          "tts": "ἡ βασιλεία",
          "mp3": ""
        },
        "explicacao": "Após ε, ι e ρ, o alfa permanece em todos os casos do singular: καρδία, καρδίας, καρδίᾳ, καρδίαν. Exemplos: Mateus 3.2, ἤγγικεν γὰρ ἡ βασιλεία τῶν οὐρανῶν, porque está próximo o reino dos céus (βασιλεία, Strong G932); e Atos 2.1, na forma τὴν ἡμέραν τῆς πεντηκοστῆς, o dia de Pentecostes no Acusativo (ἡμέρα, Strong G2250)."
      },
      {
        "id": "alfa-impuro",
        "original": "δόξα · δόξης · δόξῃ · δόξαν",
        "traducao": "Feminino em Alfa Impuro: δόξα",
        "classe": "1ª declinação · Alfa misto · G1391",
        "erasmiana": {
          "translit": "dóxa, dóksēs, dóksȩ̄, dóksan",
          "som": "α no Nominativo e Acusativo; η no Genitivo e Dativo",
          "fala": "tin dókssan",
          "tts": "τὴν δόξαν",
          "mp3": ""
        },
        "koine": {
          "translit": "dókssa, dóksis, dóksi, dókssan",
          "som": "η como i; δ como fricativa [ð]",
          "fala": "tin dókssan",
          "tts": "τὴν δόξαν",
          "mp3": ""
        },
        "explicacao": "Paradigma misto: δόξα, δόξης, δόξῃ, δόξαν. Exemplo: João 1.14, εἴδομεν τὴν δόξαν αὐτοῦ, vimos a sua glória, com δόξαν no Acusativo (δόξα, Strong G1391). Outro: θάλασσα, mar (Strong G2281), em Mateus 4.18, περιπατῶν δὲ παρὰ τὴν θάλασσαν τῆς Γαλιλαίας, andando junto ao mar da Galileia."
      },
      {
        "id": "primeira-plural",
        "original": "-αι · -ῶν · -αις · -ας",
        "traducao": "Plural da Primeira Declinação",
        "classe": "1ª declinação · Plural · G1577",
        "erasmiana": {
          "translit": "-ai, -ôn, -ais, -as",
          "som": "αι como em pai; genitivo plural sempre com circunflexo -ῶν",
          "fala": "e ekklisíes",
          "tts": "αἱ ἐκκλησίαι",
          "mp3": ""
        },
        "koine": {
          "translit": "-e, -on, -es, -as",
          "som": "αι como e aberto; ω soa o",
          "fala": "e ekklisíes",
          "tts": "αἱ ἐκκλησίαι",
          "mp3": ""
        },
        "explicacao": "O plural é idêntico nos três tipos: -αι, -ῶν, -αις, -ας. O Genitivo plural leva sempre acento circunflexo na terminação -ῶν, pista visual útil. Exemplo: Atos 16.5, αἱ μὲν οὖν ἐκκλησίαι ἐστερεοῦντο τῇ πίστει, as igrejas eram fortalecidas na fé (ἐκκλησία, Strong G1577)."
      },
      {
        "id": "masculinos-primeira",
        "original": "ὁ προφήτης · ὁ μαθητής",
        "traducao": "Masculinos em -ας e -ης",
        "classe": "1ª declinação · Masculino · G4396",
        "erasmiana": {
          "translit": "ho prophḗtēs · ho mathētḗs",
          "som": "η como ê longo; φ e θ aspirados na escola",
          "fala": "o profítis",
          "tts": "ὁ προφήτης",
          "mp3": ""
        },
        "koine": {
          "translit": "o profítis · o mathitís",
          "som": "η como i; φ como f; θ como fricativa [θ]",
          "fala": "o profítis",
          "tts": "ὁ προφήτης",
          "mp3": ""
        },
        "explicacao": "Masculinos da primeira declinação terminam em -ας e -ης, com Genitivo singular em -ου, emprestado da segunda: προφήτης, προφήτου. Exemplo: Mateus 1.22, τὸ ῥηθὲν ὑπὸ κυρίου διὰ τοῦ προφήτου, o que foi dito pelo Senhor por meio do profeta (προφήτης, Strong G4396). E μαθητής, discípulo (Strong G3101), em João 18.15: ὁ δὲ μαθητὴς ἐκεῖνος ἦν γνωστὸς τῷ ἀρχιερεῖ, aquele discípulo era conhecido do sumo sacerdote."
      }
    ]
  },
  {
    "id": "licao-2-4",
    "menuNome": "2.4 Adjetivos, Preposições e Pronomes Pessoais/Demonstrativos",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 · Sistema Nominal",
    "tag": "Nível 2 · Módulo 2 · Lição 2.4",
    "titulo": "Adjetivos, Preposições e Pronomes Pessoais/Demonstrativos",
    "descricao": "Concordância e posição do adjetivo, preposições que mudam com o caso e os pronomes pessoais, demonstrativos e relativo.",
    "itens": [
      {
        "id": "concordancia-adjetivo",
        "original": "ἀγαθός · ἀγαθή · ἀγαθόν",
        "traducao": "Concordância do Adjetivo",
        "classe": "Adjetivo · Concordância · G18",
        "erasmiana": {
          "translit": "agathós, agathḗ, agathón",
          "som": "θ aspirado; η como ê longo no feminino",
          "fala": "agathós",
          "tts": "ἀγαθός",
          "mp3": ""
        },
        "koine": {
          "translit": "agathós, agathí, agathón",
          "som": "θ como fricativa [θ]; η como i",
          "fala": "agathós",
          "tts": "ἀγαθός",
          "mp3": ""
        },
        "explicacao": "O adjetivo concorda com o substantivo em caso, gênero e número: ἀγαθός, ἀγαθή, ἀγαθόν, bom (Strong G18). Exemplo: Mateus 19.16, διδάσκαλε ἀγαθέ, τί ἀγαθὸν ποιήσω, Mestre, que bem farei. Repare: ἀγαθέ está no Vocativo, acompanhando διδάσκαλε, e ἀγαθόν no Acusativo neutro, objeto de ποιήσω."
      },
      {
        "id": "atributiva-predicativa",
        "original": "ὁ ἀγαθὸς ἄνθρωπος · ὁ νόμος ἅγιος",
        "traducao": "Posição Atributiva e Predicativa",
        "classe": "Adjetivo · Posição · G18",
        "erasmiana": {
          "translit": "ho agathòs ánthrōpos · ho nómos hágios",
          "som": "ω longo em ἄνθρωπος; espírito áspero como h",
          "fala": "o agathós ánthropos",
          "tts": "ὁ ἀγαθὸς ἄνθρωπος",
          "mp3": ""
        },
        "koine": {
          "translit": "o agathòs ánthropos · o nómos ágios",
          "som": "ω soa o; θ como fricativa [θ]",
          "fala": "o agathós ánthropos",
          "tts": "ὁ ἀγαθὸς ἄνθρωπος",
          "mp3": ""
        },
        "explicacao": "Com artigo antes do adjetivo, a posição é atributiva: ὁ ἀγαθὸς ἄνθρωπος, o homem bom, em Mateus 12.35. Sem artigo no adjetivo, a posição é predicativa e o verbo ser fica subentendido: Romanos 7.12, ὁ νόμος ἅγιος καὶ ἡ ἐντολὴ ἁγία καὶ δικαία καὶ ἀγαθή, a lei é santa, e o mandamento é santo, justo e bom. Atenção: em Romanos 7.16 o adjetivo é καλός, não ἀγαθός: σύμφημι τῷ νόμῳ ὅτι καλός, concordo com a lei que ela é boa."
      },
      {
        "id": "preposicoes-caso",
        "original": "διὰ τοῦ προφήτου · διὰ τὸν ὄχλον",
        "traducao": "Preposições Mudam com o Caso",
        "classe": "Preposição · διά · G1223",
        "erasmiana": {
          "translit": "dià toû prophḗtou · dià tòn óchlon",
          "som": "η como ê longo; χ aspirado na escola",
          "fala": "diá tu profítu",
          "tts": "διὰ τοῦ προφήτου",
          "mp3": ""
        },
        "koine": {
          "translit": "dià tu profítu · dià ton óchlon",
          "som": "η como i; χ como fricativa [x]",
          "fala": "diá tu profítu",
          "tts": "διὰ τοῦ προφήτου",
          "mp3": ""
        },
        "explicacao": "Várias preposições mudam de sentido conforme o caso que regem. διά (Strong G1223) com Genitivo é por meio de: Mateus 1.22, διὰ τοῦ προφήτου, por meio do profeta. Com Acusativo é por causa de: Marcos 2.4, μὴ δυνάμενοι προσενεγκεῖν αὐτῷ διὰ τὸν ὄχλον, não podendo apresentá-lo por causa da multidão. O mesmo vale, com nuances próprias, para κατά, μετά, περί e ὑπό: o caso faz parte do significado."
      },
      {
        "id": "pronomes-pessoais",
        "original": "ἐγώ · σύ · ἡμεῖς · ὑμεῖς",
        "traducao": "Pronomes Pessoais de 1ª e 2ª Pessoa",
        "classe": "Pronome pessoal · G1473",
        "erasmiana": {
          "translit": "egṓ, sý, hēmeîs, hymeîs",
          "som": "ω e η longos; υ como ü; ει como em lei",
          "fala": "egó imi to fós",
          "tts": "ἐγώ εἰμι τὸ φῶς",
          "mp3": ""
        },
        "koine": {
          "translit": "egó, si, imís, imís",
          "som": "ω soa o; η e ει soam i; υ a caminho de i",
          "fala": "egó imi to fós",
          "tts": "ἐγώ εἰμι τὸ φῶς",
          "mp3": ""
        },
        "explicacao": "Paradigmas: ἐγώ, ἐμοῦ (μου), ἐμοί (μοι), ἐμέ (με); σύ, σοῦ, σοί, σέ; ἡμεῖς, ἡμῶν, ἡμῖν, ἡμᾶς; ὑμεῖς, ὑμῶν, ὑμῖν, ὑμᾶς. As formas curtas entre parênteses são enclíticas, sem ênfase. O Nominativo só aparece quando há ênfase ou contraste, porque a desinência do verbo já diz a pessoa: João 8.12, ἐγώ εἰμι τὸ φῶς τοῦ κόσμου, eu sou a luz do mundo (ἐγώ, Strong G1473)."
      },
      {
        "id": "autos-tres-funcoes",
        "original": "αὐτός · αὐτὸς ὁ κύριος · τὸ αὐτὸ πνεῦμα",
        "traducao": "αὐτός em Três Funções",
        "classe": "Pronome · αὐτός · G846",
        "erasmiana": {
          "translit": "autós · autòs ho kýrios · tò autò pneûma",
          "som": "αυ como au; υ como ü",
          "fala": "aftós o kíríos",
          "tts": "αὐτὸς ὁ κύριος",
          "mp3": ""
        },
        "koine": {
          "translit": "aftós · aftòs o kíríos · to aftò pnévma",
          "som": "αυ como af antes de consoante surda; ευ como ev",
          "fala": "aftós o kíríos",
          "tts": "αὐτὸς ὁ κύριος",
          "mp3": ""
        },
        "explicacao": "αὐτός, αὐτή, αὐτό (Strong G846) tem três funções: pronome pessoal de 3ª pessoa, ele, ela, sem artigo; intensivo, o próprio, em posição predicativa: 1 Tessalonicenses 4.16, αὐτὸς ὁ κύριος ἐν κελεύσματι καταβήσεται, o próprio Senhor descerá; e identidade, o mesmo, em posição atributiva: 1 Coríntios 12.4, τὸ δὲ αὐτὸ πνεῦμα, mas o mesmo Espírito. A posição em relação ao artigo decide a leitura."
      },
      {
        "id": "demonstrativos",
        "original": "οὗτος ὁ ἄνθρωπος · ἐκεῖνος",
        "traducao": "Demonstrativos οὗτος e ἐκεῖνος",
        "classe": "Pronome demonstrativo · G3778",
        "erasmiana": {
          "translit": "hoûtos ho ánthrōpos · ekeînos",
          "som": "ου como u; ει como em lei",
          "fala": "útos o ánthropos",
          "tts": "οὗτος ὁ ἄνθρωπος",
          "mp3": ""
        },
        "koine": {
          "translit": "útos o ánthropos · ekínos",
          "som": "ου soa u; ει soa i; ω soa o",
          "fala": "útos o ánthropos",
          "tts": "οὗτος ὁ ἄνθρωπος",
          "mp3": ""
        },
        "explicacao": "οὗτος, este (Strong G3778), e ἐκεῖνος, aquele, aparecem em posição predicativa, fora do conjunto artigo mais substantivo: οὗτος ὁ ἄνθρωπος ou ὁ ἄνθρωπος οὗτος, este homem. Exemplo: Lucas 23.47, ὄντως ὁ ἄνθρωπος οὗτος δίκαιος ἦν, verdadeiramente este homem era justo. Se o demonstrativo estivesse entre artigo e substantivo, a construção seria outra."
      },
      {
        "id": "pronome-relativo",
        "original": "ὃς ἔχει ὦτα ἀκούειν",
        "traducao": "Pronome Relativo ὅς, ἥ, ὅ",
        "classe": "Pronome relativo · G3739",
        "erasmiana": {
          "translit": "hòs échei ôta akoúein",
          "som": "ει como em lei; ω longo em ὦτα",
          "fala": "ós échi óta",
          "tts": "ὃς ἔχει ὦτα",
          "mp3": ""
        },
        "koine": {
          "translit": "òs échi óta akúin",
          "som": "ει soa i; χ como fricativa [ç] antes de e; ω soa o",
          "fala": "ós échi óta",
          "tts": "ὃς ἔχει ὦτα",
          "mp3": ""
        },
        "explicacao": "O relativo ὅς, ἥ, ὅ, que, o qual, quem (Strong G3739), concorda em gênero e número com o antecedente, mas o caso vem da função dele dentro da própria oração. Declina como o artigo com espírito áspero: ὅς, οὗ, ᾧ, ὅν. Exemplo: Marcos 4.9, ὃς ἔχει ὦτα ἀκούειν ἀκουέτω, quem tem ouvidos para ouvir, ouça. Aqui ὃς é Nominativo porque é sujeito de ἔχει."
      }
    ]
  },
  {
    "id": "licao-2-5",
    "menuNome": "2.5 Terceira Declinação (Temas Consonantais, Vocálicos e Irregulares)",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 2 · Sistema Nominal",
    "tag": "Nível 2 · Módulo 2 · Lição 2.5",
    "titulo": "Terceira Declinação (Temas Consonantais, Vocálicos e Irregulares)",
    "descricao": "A declinação que se identifica pelo Genitivo: oclusivas, parentesco, neutros em -μα, temas em -ις e irregulares frequentes.",
    "itens": [
      {
        "id": "terceira-conceito",
        "original": "σάρξ, σαρκός",
        "traducao": "Identificar pelo Genitivo em -ος",
        "classe": "3ª declinação · Conceito · G4561",
        "erasmiana": {
          "translit": "sárx, sarkós",
          "som": "ξ como ks; o Genitivo revela o radical σαρκ-",
          "fala": "sárks sarkós",
          "tts": "σάρξ σαρκός",
          "mp3": ""
        },
        "koine": {
          "translit": "sárks, sarkós",
          "som": "ξ como ks; κ antes de s funde no som",
          "fala": "sárks sarkós",
          "tts": "σάρξ σαρκός",
          "mp3": ""
        },
        "explicacao": "Na terceira declinação o Nominativo sofre alterações fonéticas e esconde o radical; o Genitivo singular em -ος revela a forma verdadeira. Por isso o dicionário cita σάρξ, σαρκός, carne (Strong G4561): o radical é σαρκ-. Exemplo: João 1.14, ὁ λόγος σὰρξ ἐγένετο, o Verbo se fez carne. Aprenda cada substantivo da terceira declinação com o Genitivo ao lado."
      },
      {
        "id": "temas-oclusiva",
        "original": "χάρις, χάριτος · ἐλπίς, ἐλπίδος",
        "traducao": "Temas em Oclusiva",
        "classe": "3ª declinação · Oclusivas · G5485",
        "erasmiana": {
          "translit": "cháris, cháritos · elpís, elpídos",
          "som": "χ aspirado na escola; δ como d",
          "fala": "cháris cháritos",
          "tts": "χάρις χάριτος",
          "mp3": ""
        },
        "koine": {
          "translit": "cháris, cháritos · elpís, elpídos",
          "som": "χ como fricativa [ç] antes de i; δ como fricativa [ð]",
          "fala": "cháris cháritos",
          "tts": "χάρις χάριτος",
          "mp3": ""
        },
        "explicacao": "Temas em oclusiva labial (π, β, φ), velar (κ, γ, χ) e dental (τ, δ, θ): o Nominativo funde a oclusiva com o -ς final. χάρις, χάριτος, graça (Strong G5485), em João 1.17: ἡ χάρις καὶ ἡ ἀλήθεια διὰ Ἰησοῦ Χριστοῦ ἐγένετο, a graça e a verdade vieram por Jesus Cristo. E ἐλπίς, ἐλπίδος, esperança (Strong G1680), em Romanos 5.5: ἡ δὲ ἐλπὶς οὐ καταισχύνει, a esperança não decepciona."
      },
      {
        "id": "temas-nasal-liquida",
        "original": "πατήρ, πατρός · ἀνήρ, ἀνδρός",
        "traducao": "Temas em Nasal e Líquida: Parentesco",
        "classe": "3ª declinação · ρ e ν · G3962",
        "erasmiana": {
          "translit": "patḗr, patrós · anḗr, andrós",
          "som": "η como ê longo; δ como d",
          "fala": "patír patrós",
          "tts": "πατήρ πατρός",
          "mp3": ""
        },
        "koine": {
          "translit": "patír, patrós · anír, andrós",
          "som": "η como i; δ como fricativa [ð]",
          "fala": "patír patrós",
          "tts": "πατήρ πατρός",
          "mp3": ""
        },
        "explicacao": "Temas em ρ e ν incluem a família do parentesco, com alternância de vogal: πατήρ, πατρός, pai (Strong G3962), em João 14.6: οὐδεὶς ἔρχεται πρὸς τὸν πατέρα εἰ μὴ δι᾽ ἐμοῦ, ninguém vem ao Pai senão por mim. E ἀνήρ, ἀνδρός, homem, marido (Strong G435), em Atos 1.11: ἄνδρες Γαλιλαῖοι, τί ἑστήκατε, homens galileus, por que estais parados. O δ de ἀνδρός é inserido entre ν e ρ."
      },
      {
        "id": "neutros-ma",
        "original": "πνεῦμα, πνεύματος · ὄνομα, ὀνόματος",
        "traducao": "Neutros em -μα, -ματος",
        "classe": "3ª declinação · Neutro · G4151",
        "erasmiana": {
          "translit": "pneûma, pneúmatos · ónoma, onómatos",
          "som": "ευ como eu; υ como ü",
          "fala": "pnévma pnévmatos",
          "tts": "πνεῦμα πνεύματος",
          "mp3": ""
        },
        "koine": {
          "translit": "pnévma, pnévmatos · ónoma, onómatos",
          "som": "ευ como ev antes de vogal e consoante sonora",
          "fala": "pnévma pnévmatos",
          "tts": "πνεῦμα πνεύματος",
          "mp3": ""
        },
        "explicacao": "Neutros em -μα, com Genitivo em -ματος, são frequentíssimos: πνεῦμα, πνεύματος, espírito, vento (Strong G4151), em João 3.8: τὸ πνεῦμα ὅπου θέλει πνεῖ, o vento sopra onde quer. E ὄνομα, ὀνόματος, nome (Strong G3686), em Mateus 1.21: καλέσεις τὸ ὄνομα αὐτοῦ Ἰησοῦν, chamarás o nome dele Jesus. Nominativo e Acusativo iguais, como todo neutro."
      },
      {
        "id": "temas-vogal-ditongo",
        "original": "πίστις, πίστεως · πόλις, πόλεως · βασιλεύς, βασιλέως",
        "traducao": "Temas em -ις/-εως e -εύς/-έως",
        "classe": "3ª declinação · Vogal e ditongo · G4102",
        "erasmiana": {
          "translit": "pístis, písteōs · pólis, póleōs · basileús, basiléōs",
          "som": "ω longo no Genitivo; ευ como eu",
          "fala": "pístis písteos",
          "tts": "πίστις πίστεως",
          "mp3": ""
        },
        "koine": {
          "translit": "pístis, písteos · pólis, póleos · vasiléfs, vasiléos",
          "som": "β como v; ευ como ef antes de consoante surda; ω soa o",
          "fala": "pístis písteos",
          "tts": "πίστις πίστεως",
          "mp3": ""
        },
        "explicacao": "Temas em vogal e ditongo: πίστις, πίστεως, fé (Strong G4102), em Romanos 1.17: ἐκ πίστεως εἰς πίστιν, de fé em fé. πόλις, πόλεως, cidade (Strong G4172), em Mateus 5.14: οὐ δύναται πόλις κρυβῆναι, não pode uma cidade esconder-se. E βασιλεύς, βασιλέως, rei (Strong G935), em João 18.37: σὺ λέγεις ὅτι βασιλεύς εἰμι, tu dizes que sou rei. O Genitivo em -εως, com acento recuado, é a assinatura do grupo."
      },
      {
        "id": "irregulares-frequentes",
        "original": "Ἰησοῦς, Ἰησοῦ · γυνή, γυναικός · ὕδωρ, ὕδατος",
        "traducao": "Irregulares de Alta Frequência",
        "classe": "3ª declinação · Irregulares · G2424",
        "erasmiana": {
          "translit": "Iēsoûs, Iēsoû · gynḗ, gynaikós · hýdōr, hýdatos",
          "som": "η como ê longo; υ como ü; αι como em pai",
          "fala": "Iisús Iisú",
          "tts": "Ἰησοῦς Ἰησοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "Iisús, Iisú · giní, ginekós · ídor, ídatos",
          "som": "η e αι soam i e e; υ a caminho de i",
          "fala": "Iisús Iisú",
          "tts": "Ἰησοῦς Ἰησοῦ",
          "mp3": ""
        },
        "explicacao": "Ἰησοῦς (Strong G2424) declina assim: Nominativo Ἰησοῦς, Genitivo e Dativo Ἰησοῦ, Acusativo Ἰησοῦν, Vocativo Ἰησοῦ. γυνή, γυναικός, mulher (Strong G1135), troca o radical: em João 2.4 aparece o Vocativo γύναι, τί ἐμοὶ καὶ σοί, γύναι, que tenho eu contigo, mulher. E ὕδωρ, ὕδατος, água, com radical ὑδατ- fora do Nominativo. São irregulares que a frequência obriga a decorar."
      }
    ]
  },
  {
    "id": "licao-3-1",
    "menuNome": "3.1 Introdução ao Verbo Grego e Presente Ativo Indicativo",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 · Verbo no Indicativo",
    "tag": "Nível 2 · Módulo 3 · Lição 3.1",
    "titulo": "Introdução ao Verbo Grego e Presente Ativo Indicativo",
    "descricao": "A anatomia do verbo, o Presente ativo de λύω, o aspecto imperfectivo, os contratos, os deponentes e εἰμί.",
    "itens": [
      {
        "id": "anatomia-verbo",
        "original": "λύ-ο-μεν · λύ-ε-τε",
        "traducao": "Anatomia do Verbo Grego",
        "classe": "Verbo · Morfologia · G3089",
        "erasmiana": {
          "translit": "lýomen · lýete",
          "som": "υ como ü; a vogal temática ο/ε liga radical e desinência",
          "fala": "líomen líete",
          "tts": "λύομεν λύετε",
          "mp3": ""
        },
        "koine": {
          "translit": "líomen · líete",
          "som": "υ a caminho de i; ο e ε curtos",
          "fala": "líomen líete",
          "tts": "λύομεν λύετε",
          "mp3": ""
        },
        "explicacao": "O verbo grego codifica pessoa, número, tempo e aspecto, voz e modo numa palavra só. No Presente de λύω, desatar (Strong G3089): radical λυ-, vogal temática ο ou ε, desinência pessoal -μεν, -τε. Assim, λύομεν já diz nós desatamos, sem pronome. Ler o verbo é desmontar essas peças da direita para a esquerda: desinência, vogal temática, radical, e prefixos como o aumento do passado."
      },
      {
        "id": "presente-ativo-paradigma",
        "original": "λύω · λύεις · λύει | λύομεν · λύετε · λύουσι(ν)",
        "traducao": "Presente Ativo Indicativo: λύω",
        "classe": "Verbo · Presente ativo · G3089",
        "erasmiana": {
          "translit": "lýō, lýeis, lýei | lýomen, lýete, lýousi",
          "som": "ει como em lei; ω longo; ου como u",
          "fala": "lío líis líi",
          "tts": "λύω λύεις λύει",
          "mp3": ""
        },
        "koine": {
          "translit": "lío, líis, líi | líomen, líete, líusi",
          "som": "ει soa i; ω soa o; ου soa u",
          "fala": "lío líis líi",
          "tts": "λύω λύεις λύει",
          "mp3": ""
        },
        "explicacao": "Paradigma completo: λύω, λύεις, λύει; λύομεν, λύετε, λύουσι(ν), com nu móvel na 3ª do plural. Exemplo de Presente real: João 14.10, τὰ ῥήματα ἃ ἐγὼ λέγω ὑμῖν, as palavras que eu vos digo, com λέγω no Presente. Atenção: λύσατε, em João 2.19, λύσατε τὸν ναὸν τοῦτον, destruí este santuário, é Imperativo do Aoristo, não Presente; serve de contraste, não de exemplo desta lição."
      },
      {
        "id": "aspecto-presente",
        "original": "πιστεύω · βλέπει … καὶ λέγει",
        "traducao": "Aspecto Imperfectivo e Presente Histórico",
        "classe": "Verbo · Aspecto · G4100",
        "erasmiana": {
          "translit": "pisteúō · blépei kaì légei",
          "som": "ευ como eu; ει como em lei; αι como em pai",
          "fala": "pistévo",
          "tts": "πιστεύω",
          "mp3": ""
        },
        "koine": {
          "translit": "pistévo · vlépi ke légi",
          "som": "ευ como ev; β como v; γ como fricativa [ʝ] antes de e",
          "fala": "pistévo",
          "tts": "πιστεύω",
          "mp3": ""
        },
        "explicacao": "O Presente Indicativo apresenta a ação em andamento, repetida ou habitual: aspecto imperfectivo. Exemplo: Marcos 9.24, πιστεύω· βοήθει μου τῇ ἀπιστίᾳ, eu creio; ajuda a minha incredulidade (πιστεύω, Strong G4100). Na narrativa, o Presente Histórico traz o passado para diante dos olhos: João 1.29, βλέπει τὸν Ἰησοῦν ἐρχόμενον πρὸς αὐτὸν καὶ λέγει, vê Jesus vindo para ele e diz. O tempo é passado pelo contexto; o aspecto continua imperfectivo."
      },
      {
        "id": "verbos-contratos",
        "original": "ἀγαπάω → ἀγαπῶ · ποιέω → ποιῶ",
        "traducao": "Verbos Contratos em -έω, -άω, -όω",
        "classe": "Verbo · Contração · G25",
        "erasmiana": {
          "translit": "agapáō → agapô · poiéō → poiô",
          "som": "a vogal do radical contrai com a temática: α+ω vira ω",
          "fala": "agapás me",
          "tts": "ἀγαπᾷς με",
          "mp3": ""
        },
        "koine": {
          "translit": "agapáo → agapó · pió → pió",
          "som": "οι soa ü a caminho de i; ω soa o",
          "fala": "agapás me",
          "tts": "ἀγαπᾷς με",
          "mp3": ""
        },
        "explicacao": "Quando o radical termina em vogal, ela contrai com a vogal temática: ἀγαπάω vira ἀγαπῶ, amo (Strong G25); ποιέω vira ποιῶ, faço (Strong G4160); δηλόω vira δηλῶ. Exemplo: João 21.15, ἀγαπᾷς με πλέον τούτων, amas-me mais do que estes, com a contração ἀγαπᾷς. E João 5.19: ἃ γὰρ ἂν ἐκεῖνος ποιῇ, ταῦτα καὶ ὁ υἱὸς ὁμοίως ποιεῖ, o que ele faz, o Filho também faz semelhantemente."
      },
      {
        "id": "deponentes",
        "original": "ἔρχομαι · ἀποκρίνομαι",
        "traducao": "Verbos Deponentes",
        "classe": "Verbo · Deponente · G2064",
        "erasmiana": {
          "translit": "érchomai · apokrínomai",
          "som": "χ aspirado na escola; αι como em pai",
          "fala": "érchete",
          "tts": "ἔρχεται",
          "mp3": ""
        },
        "koine": {
          "translit": "érchome · apokrínome",
          "som": "χ como fricativa [x]; αι como e aberto",
          "fala": "érchete",
          "tts": "ἔρχεται",
          "mp3": ""
        },
        "explicacao": "Deponentes têm forma média ou passiva com sentido ativo, sem forma ativa no uso comum: ἔρχομαι, venho, vou (Strong G2064), em João 14.6: οὐδεὶς ἔρχεται πρὸς τὸν πατέρα, ninguém vem ao Pai, com ἔρχεται em forma média e sentido ativo. E ἀποκρίνομαι, respondo (Strong G611), em João 1.26 na forma ἀπεκρίθη, Aoristo de forma passiva: ἀπεκρίθη αὐτοῖς ὁ Ἰωάννης, respondeu-lhes João. A forma engana; o léxico decide."
      },
      {
        "id": "eimi-presente",
        "original": "εἰμί · εἶ · ἐστίν | ἐσμέν · ἐστέ · εἰσίν",
        "traducao": "O Verbo εἰμί no Presente",
        "classe": "Verbo · εἰμί · G1510",
        "erasmiana": {
          "translit": "eimí, eî, estín | esmén, esté, eisín",
          "som": "ει como em lei; acento próprio só em εἰμί e εἶ",
          "fala": "egó imi i odós",
          "tts": "ἐγώ εἰμι ἡ ὁδός",
          "mp3": ""
        },
        "koine": {
          "translit": "imí, i, istín | ismén, isté, isín",
          "som": "ει soa i; as formas enclíticas apoiam-se na palavra anterior",
          "fala": "egó imi i odós",
          "tts": "ἐγώ εἰμι ἡ ὁδός",
          "mp3": ""
        },
        "explicacao": "Conjugação de εἰμί, ser, estar (Strong G1510): εἰμί, εἶ, ἐστίν; ἐσμέν, ἐστέ, εἰσίν. As formas de 3ª pessoa são enclíticas e perdem o acento após palavra acentuada. Exemplo: João 14.6, ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή, eu sou o caminho, a verdade e a vida. É o verbo mais frequente do Novo Testamento e a base de todas as frases nominais com ligação."
      }
    ]
  },
  {
    "id": "licao-3-2",
    "menuNome": "3.2 Voz Média e Passiva (Presente e Imperfeito)",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 · Verbo no Indicativo",
    "tag": "Nível 2 · Módulo 3 · Lição 3.2",
    "titulo": "Voz Média e Passiva (Presente e Imperfeito)",
    "descricao": "As três vozes, Presente e Imperfeito médio e passivo, o agente com ὑπό e os usos da voz média.",
    "itens": [
      {
        "id": "tres-vozes",
        "original": "σῴζει · σῴζεται · ἵνα σωθῇ",
        "traducao": "Ativa, Média e Passiva",
        "classe": "Verbo · Vozes · G4982",
        "erasmiana": {
          "translit": "sṓzei · sṓzetai · hína sōthȩ̂",
          "som": "ῳ com iota subscrito; αι como em pai",
          "fala": "sózete",
          "tts": "σῴζεται",
          "mp3": ""
        },
        "koine": {
          "translit": "sózi · sózete · ína sothí",
          "som": "ῳ soa o; αι como e aberto; θ como fricativa [θ]",
          "fala": "sózete",
          "tts": "σῴζεται",
          "mp3": ""
        },
        "explicacao": "Na voz ativa o sujeito age; na passiva, sofre a ação; na média, o sujeito age com envolvimento próprio, participando do resultado ou agindo no seu interesse. σῴζω, salvar (Strong G4982), ilustra o contraste: ativa, ele salva; média e passiva no Presente têm a mesma forma, σῴζεται, ele se salva ou é salvo, e o contexto decide. O Aoristo separa as formas: João 3.17, ἵνα σωθῇ ὁ κόσμος δι᾽ αὐτοῦ, para que o mundo seja salvo por meio dele, com σωθῇ passivo."
      },
      {
        "id": "presente-medio-passivo",
        "original": "λύομαι · λύῃ · λύεται | λυόμεθα · λύεσθε · λύονται",
        "traducao": "Presente Médio/Passivo Indicativo",
        "classe": "Verbo · Presente médio/passivo · G71",
        "erasmiana": {
          "translit": "lýomai, lýȩ̄, lýetai | lyómetha, lýesthe, lýontai",
          "som": "αι como em pai; θ aspirado na escola",
          "fala": "ágonte",
          "tts": "ἄγονται",
          "mp3": ""
        },
        "koine": {
          "translit": "líome, líi, líete | liómetha, líesthe, líonte",
          "som": "αι como e aberto; θ como fricativa [θ]",
          "fala": "ágonte",
          "tts": "ἄγονται",
          "mp3": ""
        },
        "explicacao": "Desinências primárias médias e passivas: -ομαι, -ῃ, -εται; -όμεθα, -εσθε, -ονται. Exemplo real: Romanos 8.14, ὅσοι γὰρ πνεύματι θεοῦ ἄγονται, οὗτοι υἱοὶ θεοῦ εἰσιν, todos os que são guiados pelo Espírito de Deus são filhos de Deus, com ἄγονται, Presente médio/passivo de ἄγω (Strong G71). Correção importante: Efésios 2.8 não tem σῴζεσθε; o texto é τῇ γὰρ χάριτί ἐστε σεσῳσμένοι, pela graça sois salvos, Perfeito perifrástico, assunto da lição 3.4."
      },
      {
        "id": "imperfeito-ativo",
        "original": "ἔλυον · ἔλυες · ἔλυεν | ἐλύομεν · ἐλύετε · ἔλυον",
        "traducao": "Imperfeito Ativo: Aumento e Desinências Secundárias",
        "classe": "Verbo · Imperfeito ativo · G3004",
        "erasmiana": {
          "translit": "élyon, élyes, élyen | elýomen, elýete, élyon",
          "som": "aumento ἐ- marca o passado; υ como ü",
          "fala": "élegen",
          "tts": "ἔλεγεν",
          "mp3": ""
        },
        "koine": {
          "translit": "élion, élies, élien | elíomen, elíete, élion",
          "som": "υ a caminho de i; ο e ε curtos",
          "fala": "élegen",
          "tts": "ἔλεγεν",
          "mp3": ""
        },
        "explicacao": "O Imperfeito junta aumento silábico ἐ- ao radical do Presente e desinências secundárias: ἔλυον, ἔλυες, ἔλυεν; ἐλύομεν, ἐλύετε, ἔλυον. Expressa ação contínua, repetida ou em curso no passado. Exemplos: Marcos 4.2, καὶ ἐδίδασκεν αὐτοὺς ἐν παραβολαῖς πολλά, καὶ ἔλεγεν αὐτοῖς, ensinava-lhes muitas coisas em parábolas e dizia-lhes (λέγω, Strong G3004). O mesmo ἐδίδασκεν aparece em Mateus 5.2: ἐδίδασκεν αὐτοὺς λέγων, ensinava-os, dizendo."
      },
      {
        "id": "imperfeito-medio-passivo",
        "original": "ἐλυόμην · ἐλύου · ἐλύετο | ἐλυόμεθα · ἐλύεσθε · ἐλύοντο",
        "traducao": "Imperfeito Médio/Passivo",
        "classe": "Verbo · Imperfeito médio/passivo · G907",
        "erasmiana": {
          "translit": "elyómēn, elýou, elýeto | elyómetha, elýesthe, elýonto",
          "som": "η como ê longo; ου como u",
          "fala": "evaptízonte",
          "tts": "ἐβαπτίζοντο",
          "mp3": ""
        },
        "koine": {
          "translit": "eliómin, elíou, elíeto | eliómetha, elíesthe, elíonto",
          "som": "η como i; θ como fricativa [θ]",
          "fala": "evaptízonte",
          "tts": "ἐβαπτίζοντο",
          "mp3": ""
        },
        "explicacao": "O Imperfeito médio e passivo usa o aumento ἐ- com as desinências secundárias médias: ἐλυόμην, ἐλύου, ἐλύετο; ἐλυόμεθα, ἐλύεσθε, ἐλύοντο. Exemplo: Marcos 1.5, καὶ ἐβαπτίζοντο ὑπ᾽ αὐτοῦ ἐν τῷ Ἰορδάνῃ ποταμῷ, e eram batizados por ele no rio Jordão (βαπτίζω, Strong G907). O processo repetido e em curso é exatamente o aspecto imperfectivo no passado."
      },
      {
        "id": "agente-passiva",
        "original": "τὸ ῥηθὲν ὑπὸ κυρίου διὰ τοῦ προφήτου",
        "traducao": "O Agente da Passiva: ὑπό com Genitivo",
        "classe": "Sintaxe · Passiva · G5259",
        "erasmiana": {
          "translit": "tò rhēthèn hypò kyríou dià toû prophḗtou",
          "som": "η como ê longo; υ como ü",
          "fala": "ipó kiríu",
          "tts": "ὑπὸ κυρίου",
          "mp3": ""
        },
        "koine": {
          "translit": "to rithèn ipò kiríou dià tu profítu",
          "som": "η como i; υ a caminho de i; θ como fricativa [θ]",
          "fala": "ipó kiríu",
          "tts": "ὑπὸ κυρίου",
          "mp3": ""
        },
        "explicacao": "O agente pessoal da passiva vem com ὑπό e Genitivo (Strong G5259); o intermediário, com διά e Genitivo; o instrumento, muitas vezes no Dativo simples. Mateus 1.22 junta os dois primeiros: τὸ ῥηθὲν ὑπὸ κυρίου διὰ τοῦ προφήτου, o que foi dito pelo Senhor, agente, por meio do profeta, intermediário. Distinguir agente de instrumento muda a leitura de muitas frases teológicas."
      },
      {
        "id": "media-tipos",
        "original": "ἀπήγξατο · ἐξελέξατο · ἔρχομαι",
        "traducao": "Média Direta, Indireta e Deponente",
        "classe": "Verbo · Voz média · G1586",
        "erasmiana": {
          "translit": "apḗnxato · exeléxato · érchomai",
          "som": "η como ê longo; ξ como ks; αι como em pai",
          "fala": "ekseléksato",
          "tts": "ἐξελέξατο",
          "mp3": ""
        },
        "koine": {
          "translit": "apínksato · ekseléksato · érchome",
          "som": "η como i; αι como e aberto",
          "fala": "ekseléksato",
          "tts": "ἐξελέξατο",
          "mp3": ""
        },
        "explicacao": "Três usos da média: direta ou reflexiva, o sujeito age sobre si: Mateus 27.5, ἀπελθὼν ἀπήγξατο, retirando-se, enforcou-se. Indireta, age no próprio interesse ou para si: Efésios 1.4, ἐξελέξατο ἡμᾶς ἐν αὐτῷ, escolheu-nos nele, de ἐκλέγομαι (Strong G1586). E a média deponente, forma média com sentido ativo comum, como ἔρχομαι, venho. No Presente e no Imperfeito, média e passiva têm a mesma forma; só o contexto e o léxico separam."
      }
    ]
  },
  {
    "id": "licao-3-3",
    "menuNome": "3.3 Futuro e Aoristo Primeiro (Sigmatismo e Aumento)",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 · Verbo no Indicativo",
    "tag": "Nível 2 · Módulo 3 · Lição 3.3",
    "titulo": "Futuro e Aoristo Primeiro (Sigmatismo e Aumento)",
    "descricao": "Futuro com sigma e futuro líquido, Aoristo Primeiro ativo, médio e passivo e o aspecto perfectivo.",
    "itens": [
      {
        "id": "futuro-sigmatismo",
        "original": "λύσω · λύσεις · λύσει | λύσομεν · λύσετε · λύσουσι(ν)",
        "traducao": "Futuro com Sigma",
        "classe": "Verbo · Futuro ativo · G4982",
        "erasmiana": {
          "translit": "lýsō, lýseis, lýsei | lýsomen, lýsete, lýsousi",
          "som": "o sigma entre radical e desinência marca o Futuro",
          "fala": "sósi",
          "tts": "σώσει",
          "mp3": ""
        },
        "koine": {
          "translit": "líso, lísis, lísi | lísomen, lísete, lísusi",
          "som": "ει soa i; ω soa o",
          "fala": "sósi",
          "tts": "σώσει",
          "mp3": ""
        },
        "explicacao": "O Futuro ativo e médio junta sigma ao radical e usa as desinências do Presente: λύσω, λύσεις, λύσει; λύσομεν, λύσετε, λύσουσι(ν). Exemplo: Mateus 1.21, αὐτὸς γὰρ σώσει τὸν λαὸν αὐτοῦ ἀπὸ τῶν ἁμαρτιῶν αὐτῶν, ele salvará o seu povo dos pecados deles, com σώσει, Futuro de σῴζω (Strong G4982). Antes de oclusiva, o sigma funde: γράφω faz γράψω."
      },
      {
        "id": "futuro-liquido",
        "original": "μένω → μενῶ · ἀποστέλλω → ἀποστελῶ",
        "traducao": "Futuro Líquido, sem Sigma Visível",
        "classe": "Verbo · Futuro líquido · G649",
        "erasmiana": {
          "translit": "ménō → menô · apostéllō → apostelô",
          "som": "radicais em λ, μ, ν, ρ contraem e o sigma some",
          "fala": "apostelí",
          "tts": "ἀποστελεῖ",
          "mp3": ""
        },
        "koine": {
          "translit": "méno → menó · apostélo → aposteló",
          "som": "ω soa o; a contração dá acento circunflexo",
          "fala": "apostelí",
          "tts": "ἀποστελεῖ",
          "mp3": ""
        },
        "explicacao": "Radicais terminados em líquida ou nasal (λ, μ, ν, ρ) perdem o sigma do Futuro e contraem, com acento circunflexo: μένω faz μενῶ, permanecerei; ἀποστέλλω faz ἀποστελῶ. Exemplo: Mateus 13.41, ἀποστελεῖ ὁ υἱὸς τοῦ ἀνθρώπου τοὺς ἀγγέλους αὐτοῦ, o Filho do homem enviará os seus anjos (ἀποστέλλω, Strong G649). Sem conhecer a regra, ἀποστελεῖ parece Presente; é Futuro."
      },
      {
        "id": "aoristo-primeiro-ativo",
        "original": "ἔλυσα · ἔλυσας · ἔλυσεν | ἐλύσαμεν · ἐλύσατε · ἔλυσαν",
        "traducao": "Aoristo Primeiro Ativo",
        "classe": "Verbo · Aoristo 1 ativo · G4637",
        "erasmiana": {
          "translit": "élysa, élysas, élysen | elýsamen, elýsate, élysan",
          "som": "aumento ἐ- e sigma -σα- são as marcas",
          "fala": "eskínosen",
          "tts": "ἐσκήνωσεν",
          "mp3": ""
        },
        "koine": {
          "translit": "élisa, élisas, élisen | elísamen, elísate, élisan",
          "som": "υ a caminho de i",
          "fala": "eskínosen",
          "tts": "ἐσκήνωσεν",
          "mp3": ""
        },
        "explicacao": "O Aoristo Primeiro ativo junta aumento, sigma e desinências secundárias: ἔλυσα, ἔλυσας, ἔλυσεν; ἐλύσαμεν, ἐλύσατε, ἔλυσαν. Exemplo: João 1.14, καὶ ὁ λόγος σὰρξ ἐγένετο καὶ ἐσκήνωσεν ἐν ἡμῖν, o Verbo se fez carne e habitou entre nós, com ἐσκήνωσεν, Aoristo de σκηνόω (Strong G4637). No Indicativo, o Aoristo situa a ação no passado e a apresenta como um todo."
      },
      {
        "id": "aoristo-primeiro-medio",
        "original": "ἐλυσάμην · ἐλύσω · ἐλύσατο | ἐλυσάμεθα · ἐλύσασθε · ἐλύσαντο",
        "traducao": "Aoristo Primeiro Médio",
        "classe": "Verbo · Aoristo 1 médio · G782",
        "erasmiana": {
          "translit": "elysámēn, elýsō, elýsato | elysámetha, elýsasthe, elýsanto",
          "som": "η como ê longo; ω longo em ἐλύσω",
          "fala": "ispásato",
          "tts": "ἠσπάσατο",
          "mp3": ""
        },
        "koine": {
          "translit": "elisámin, elíso, elísato | elisámetha, elísasthe, elísanto",
          "som": "η como i; ω soa o; θ como fricativa [θ]",
          "fala": "ispásato",
          "tts": "ἠσπάσατο",
          "mp3": ""
        },
        "explicacao": "O Aoristo Primeiro médio usa aumento, sigma e desinências médias secundárias: ἐλυσάμην, ἐλύσω, ἐλύσατο; ἐλυσάμεθα, ἐλύσασθε, ἐλύσαντο. Exemplo: Lucas 1.40, εἰσῆλθεν εἰς τὸν οἶκον Ζαχαρίου καὶ ἠσπάσατο τὴν Ἐλισάβετ, entrou na casa de Zacarias e saudou Isabel, com ἠσπάσατο, Aoristo médio de ἀσπάζομαι (Strong G782), verbo deponente. O aumento aqui é η-, porque o radical começa com vogal α."
      },
      {
        "id": "aoristo-passivo",
        "original": "ἐλύθην · ἐλύθης · ἐλύθη | ἐλύθημεν · ἐλύθητε · ἐλύθησαν",
        "traducao": "Aoristo Passivo em -θη-",
        "classe": "Verbo · Aoristo passivo · G907",
        "erasmiana": {
          "translit": "elýthēn, elýthēs, elýthē | elýthēmen, elýthēte, elýthēsan",
          "som": "o -θη- separa a passiva da média no Aoristo",
          "fala": "evaptísthi",
          "tts": "ἐβαπτίσθη",
          "mp3": ""
        },
        "koine": {
          "translit": "elíthin, elíthis, elíthi | elíthimen, elíthite, elíthisan",
          "som": "η como i; θ como fricativa [θ]",
          "fala": "evaptísthi",
          "tts": "ἐβαπτίσθη",
          "mp3": ""
        },
        "explicacao": "O Aoristo passivo tem marca própria, -θη-, com desinências ativas secundárias: ἐλύθην, ἐλύθης, ἐλύθη; ἐλύθημεν, ἐλύθητε, ἐλύθησαν. Exemplo: Marcos 1.9, ἐβαπτίσθη εἰς τὸν Ἰορδάνην ὑπὸ Ἰωάννου, foi batizado no Jordão por João (βαπτίζω, Strong G907), com o agente ὑπὸ Ἰωάννου. É no Aoristo e no Futuro que média e passiva ganham formas distintas."
      },
      {
        "id": "aspecto-perfectivo",
        "original": "ἐποίησεν ὁ θεός",
        "traducao": "Aspecto Perfectivo do Aoristo",
        "classe": "Verbo · Aspecto · G4160",
        "erasmiana": {
          "translit": "epoíēsen ho theós",
          "som": "η como ê longo; οι como em boi",
          "fala": "epíisen o theós",
          "tts": "ἐποίησεν ὁ θεός",
          "mp3": ""
        },
        "koine": {
          "translit": "epíisen o theós",
          "som": "η e οι soam i e ü a caminho de i",
          "fala": "epíisen o theós",
          "tts": "ἐποίησεν ὁ θεός",
          "mp3": ""
        },
        "explicacao": "O Aoristo apresenta a ação como um todo fechado, vista de fora: aspecto perfectivo. Não significa ação instantânea nem pontual por si só; o contexto é que diz a duração. Exemplo: Atos 2.36, καὶ κύριον αὐτὸν καὶ χριστὸν ἐποίησεν ὁ θεός, Deus o fez Senhor e Cristo, resumo inteiro num verbo (ποιέω, Strong G4160). Contraste com o Imperfeito, que mostra a ação por dentro, em curso. Fora do Indicativo, o Aoristo marca sobretudo aspecto, não passado."
      }
    ]
  },
  {
    "id": "licao-3-4",
    "menuNome": "3.4 Aoristo Segundo (Mudança de Radical) e Perfeito / Mais-que-Perfeito",
    "grupo": "Nível 2 · Básico",
    "nivel": "Nível 2 · Básico (Sistema Nominal e Verbo Indicativo)",
    "modulo": "Módulo 3 · Verbo no Indicativo",
    "tag": "Nível 2 · Módulo 3 · Lição 3.4",
    "titulo": "Aoristo Segundo (Mudança de Radical) e Perfeito / Mais-que-Perfeito",
    "descricao": "Aoristo Segundo de radical mudado, Perfeito de estado resultante, Perfeitos com valor de presente e Mais-que-Perfeito.",
    "itens": [
      {
        "id": "aoristo-segundo",
        "original": "ἔλαβον · ἔλαβες · ἔλαβεν | ἐλάβομεν · ἐλάβετε · ἔλαβον",
        "traducao": "Aoristo Segundo: Mudança de Radical",
        "classe": "Verbo · Aoristo 2 · G2983",
        "erasmiana": {
          "translit": "élabon, élabes, élaben | elábomen, elábete, élabon",
          "som": "sem sigma; desinências iguais às do Imperfeito",
          "fala": "élavon aftón",
          "tts": "ἔλαβον αὐτόν",
          "mp3": ""
        },
        "koine": {
          "translit": "élavon, élaves, élaven | elávomen, elávete, élavon",
          "som": "β como v",
          "fala": "élavon aftón",
          "tts": "ἔλαβον αὐτόν",
          "mp3": ""
        },
        "explicacao": "O Aoristo Segundo troca o radical e usa as desinências do Imperfeito, sem sigma: λαμβάνω faz ἔλαβον, ἔλαβες, ἔλαβεν; ἐλάβομεν, ἐλάβετε, ἔλαβον. Exemplo: João 1.12, ὅσοι δὲ ἔλαβον αὐτόν, ἔδωκεν αὐτοῖς ἐξουσίαν τέκνα θεοῦ γενέσθαι, a todos quantos o receberam, deu-lhes poder de se tornarem filhos de Deus (λαμβάνω, Strong G2983). A diferença entre Aoristo Primeiro e Segundo é de forma, não de significado."
      },
      {
        "id": "aoristo-segundo-frequentes",
        "original": "εἶδον · ἦλθον · εἶπον · ἔφαγον · ἔπιον",
        "traducao": "Aoristos Segundos mais Frequentes",
        "classe": "Verbo · Aoristo 2 · G3708",
        "erasmiana": {
          "translit": "eîdon, êlthon, eîpon, éphagon, épion",
          "som": "ει como em lei; φ e θ aspirados na escola",
          "fala": "ídomem tin dókssan",
          "tts": "εἴδομεν τὴν δόξαν",
          "mp3": ""
        },
        "koine": {
          "translit": "ídon, ílthon, ípon, éragon, épion",
          "som": "ει e η soam i; φ como f; γ como fricativa [ɣ]",
          "fala": "ídomem tin dókssan",
          "tts": "εἴδομεν τὴν δόξαν",
          "mp3": ""
        },
        "explicacao": "Os Aoristos Segundos que mais aparecem: εἶδον, vi, de ὁράω; ἦλθον, vim, de ἔρχομαι; εἶπον, disse, de λέγω; ἔφαγον, comi, de ἐσθίω; ἔπιον, bebi, de πίνω. Exemplos: João 1.14, εἴδομεν τὴν δόξαν αὐτοῦ, vimos a sua glória (ὁράω, Strong G3708); e João 1.11, εἰς τὰ ἴδια ἦλθεν, veio para o que era seu. São formas para reconhecer de imediato, porque o radical muda muito."
      },
      {
        "id": "perfeito-reduplicacao",
        "original": "λέλυκα · λέλυμαι · γέγραπται",
        "traducao": "Perfeito: Reduplicação e Estado Resultante",
        "classe": "Verbo · Perfeito · G1125",
        "erasmiana": {
          "translit": "lélyka, lélymai, gégraptai",
          "som": "a reduplicação repete a consoante inicial com ε",
          "fala": "gégrapte",
          "tts": "γέγραπται",
          "mp3": ""
        },
        "koine": {
          "translit": "lélika, lélime, gégrapte",
          "som": "υ a caminho de i; αι como e aberto; γ como fricativa [ɣ]",
          "fala": "gégrapte",
          "tts": "γέγραπται",
          "mp3": ""
        },
        "explicacao": "O Perfeito marca-se pela reduplicação, a consoante inicial repetida com ε: λύω faz λέλυκα, tenho desatado, e na média e passiva λέλυμαι. Exemplo clássico: Mateus 4.4, γέγραπται· οὐκ ἐπ᾽ ἄρτῳ μόνῳ ζήσεται ὁ ἄνθρωπος, está escrito: não só de pão viverá o homem (γράφω, Strong G1125). γέγραπται diz que a escrita foi feita e o texto permanece válido: ação passada com estado presente resultante."
      },
      {
        "id": "perfeito-valor-presente",
        "original": "οἶδα · πέποιθα",
        "traducao": "Perfeitos com Valor de Presente",
        "classe": "Verbo · Perfeito · G1492",
        "erasmiana": {
          "translit": "oîda · pépoitha",
          "som": "οι como em boi; θ aspirado na escola",
          "fala": "pánta si ídas",
          "tts": "πάντα σὺ οἶδας",
          "mp3": ""
        },
        "koine": {
          "translit": "ída · pépitha",
          "som": "οι soa ü a caminho de i; θ como fricativa [θ]",
          "fala": "pánta si ídas",
          "tts": "πάντα σὺ οἶδας",
          "mp3": ""
        },
        "explicacao": "Alguns Perfeitos funcionam como Presente, porque o estado resultante é o sentido principal: οἶδα, sei, literalmente tenho visto (Strong G1492), em João 21.17: κύριε, πάντα σὺ οἶδας, Senhor, tu sabes tudo. E πέποιθα, confio, estou persuadido, em Filipenses 2.24: πέποιθα δὲ ἐν κυρίῳ ὅτι καὶ αὐτὸς ταχέως ἐλεύσομαι, confio no Senhor que também eu irei em breve. Traduzir esses Perfeitos como passado simples erra o sentido."
      },
      {
        "id": "mais-que-perfeito",
        "original": "ἐλελύκειν · ᾔδειν · ἐβέβλητο",
        "traducao": "Mais-que-Perfeito: Estado no Passado",
        "classe": "Verbo · Mais-que-perfeito · G906",
        "erasmiana": {
          "translit": "elelýkein, ḗdein, ebéblēto",
          "som": "aumento sobre a reduplicação; η como ê longo",
          "fala": "evévlito",
          "tts": "ἐβέβλητο",
          "mp3": ""
        },
        "koine": {
          "translit": "elelíkin, ídin, evévlito",
          "som": "ει e η soam i; β como v",
          "fala": "evévlito",
          "tts": "ἐβέβλητο",
          "mp3": ""
        },
        "explicacao": "O Mais-que-Perfeito é o Perfeito deslocado para o passado: aumento mais reduplicação, ἐλελύκειν, eu tinha desatado e o resultado valia então; ᾔδειν, eu sabia. Exemplo: Lucas 16.20, πτωχὸς δέ τις ὀνόματι Λάζαρος ἐβέβλητο πρὸς τὸν πυλῶνα αὐτοῦ, um mendigo chamado Lázaro jazia lançado junto ao portão dele (βάλλω, Strong G906). ἐβέβλητο descreve o estado em que ele se encontrava, não o ato de lançar. É tempo raro no Novo Testamento."
      },
      {
        "id": "aspecto-estativo",
        "original": "τετέλεσται · ἐστε σεσῳσμένοι",
        "traducao": "Aspecto Estativo e o Debate",
        "classe": "Verbo · Aspecto · G5055",
        "erasmiana": {
          "translit": "tetélestai · esté sesō̧sménoi",
          "som": "αι como em pai; ῳ com iota subscrito",
          "fala": "tetéleste",
          "tts": "τετέλεσται",
          "mp3": ""
        },
        "koine": {
          "translit": "tetéleste · isté sesosmíni",
          "som": "αι como e aberto; ῳ soa o; οι soa i",
          "fala": "tetéleste",
          "tts": "τετέλεσται",
          "mp3": ""
        },
        "explicacao": "O Perfeito apresenta um estado resultante, aspecto estativo: João 19.30, τετέλεσται, está consumado, obra feita e resultado permanente (τελέω, Strong G5055). E Efésios 2.8, τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως, pela graça sois salvos, mediante a fé, Perfeito perifrástico com ἐστε. Quanto peso dar ao resultado e quanto à ação passada é debatido entre os gramáticos; o cartão declara o debate em vez de fechar a questão por decreto."
      }
    ]
  },
  {
    "id": "licao-4-1",
    "menuNome": "4.1 Particípio Presente e Aoristo (Ativo, Médio e Passivo)",
    "grupo": "Nível 3 · Intermediário",
    "nivel": "Nível 3 · Intermediário (Particípios, Modos Não-Indicativos e Verbos -μι)",
    "modulo": "Módulo 4 · Particípios e Modos Não-Indicativos",
    "tag": "Nível 3 · Módulo 4 · Lição 4.1",
    "titulo": "Particípio Presente e Aoristo (Ativo, Médio e Passivo)",
    "descricao": "A natureza dupla do particípio e as formas do Presente e do Aoristo, ativo, médio e passivo, com exemplos reais.",
    "itens": [
      {
        "id": "participio-natureza",
        "original": "πιστεύων · ἀκούσας · βαπτισθείς",
        "traducao": "A Natureza Dupla do Particípio",
        "classe": "Particípio · adjetivo verbal · G4100",
        "erasmiana": {
          "translit": "pisteúōn · akoúsas · baptistheís",
          "som": "leitura da escola, com vogais distintas",
          "fala": "pistéuon",
          "tts": "πιστεύων",
          "mp3": ""
        },
        "koine": {
          "translit": "pistéuon · akúsas · vaftisthís",
          "som": "leitura reconstruída do século I",
          "fala": "pistéuon",
          "tts": "πιστεύων",
          "mp3": ""
        },
        "explicacao": "O particípio é um adjetivo verbal: como verbo, tem tempo/aspecto, voz e pode reger complementos; como adjetivo, concorda em caso, gênero e número com o substantivo a que se refere. O tempo do particípio é relativo ao verbo principal: o Presente costuma indicar simultaneidade e o Aoristo, anterioridade, mas o contexto decide. Exemplo: João 3.16, πᾶς ὁ πιστεύων εἰς αὐτόν, todo aquele que nele crê (πιστεύω, Strong G4100)."
      },
      {
        "id": "participio-presente-ativo",
        "original": "-ων · -ουσα · -ον (radical -οντ-)",
        "traducao": "Particípio Presente Ativo",
        "classe": "Particípio · presente ativo · G4100",
        "erasmiana": {
          "translit": "-ōn · -ousa · -on",
          "som": "ου como u fechado; ω longo",
          "fala": "pistéuon",
          "tts": "πιστεύων",
          "mp3": ""
        },
        "koine": {
          "translit": "-on · -usa · -on",
          "som": "ου soa u; ω soa o",
          "fala": "pistéuon",
          "tts": "πιστεύων",
          "mp3": ""
        },
        "explicacao": "Forma-se com o formativo -οντ-: masculino -ων, feminino -ουσα, neutro -ον; genitivo -οντος, -ούσης, -οντος. Expressa ação em curso, simultânea à do verbo principal. Exemplo: João 3.16, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται, para que todo aquele que nele crê não pereça. Com artigo, ὁ πιστεύων vira substantivo: o que crê, o crente (πιστεύω, Strong G4100)."
      },
      {
        "id": "participio-presente-medio-passivo",
        "original": "-όμενος · -ομένη · -όμενον",
        "traducao": "Particípio Presente Médio e Passivo",
        "classe": "Particípio · presente médio/passivo · G622",
        "erasmiana": {
          "translit": "-ómenos · -oménē · -ómenon",
          "som": "η como ê longo",
          "fala": "apoliménis",
          "tts": "ἀπολλυμένοις",
          "mp3": ""
        },
        "koine": {
          "translit": "-ómenos · -oméni · -ómenon",
          "som": "η como i",
          "fala": "apoliménis",
          "tts": "ἀπολλυμένοις",
          "mp3": ""
        },
        "explicacao": "Declina-se como adjetivo da primeira e segunda declinações. No Presente, média e passiva têm a mesma forma; o contexto separa. Exemplo: 1 Coríntios 1.18, ὁ λόγος γὰρ ὁ τοῦ σταυροῦ τοῖς μὲν ἀπολλυμένοις μωρία ἐστίν, a palavra da cruz é loucura para os que perecem, com ἀπολλυμένοις no Dativo plural (ἀπόλλυμι, Strong G622). Outro: Mateus 11.3, σὺ εἶ ὁ ἐρχόμενος, és tu o que vem, particípio deponente substantivado (ἔρχομαι, G2064)."
      },
      {
        "id": "participio-aoristo-primeiro-ativo",
        "original": "-σας · -σασα · -σαν",
        "traducao": "Particípio Aoristo Primeiro Ativo",
        "classe": "Particípio · aoristo 1 ativo · G191",
        "erasmiana": {
          "translit": "-sas · -sasa · -san",
          "som": "leitura da escola, com vogais distintas",
          "fala": "akúsas",
          "tts": "ἀκούσας",
          "mp3": ""
        },
        "koine": {
          "translit": "-sas · -sasa · -san",
          "som": "leitura reconstruída do século I",
          "fala": "akúsas",
          "tts": "ἀκούσας",
          "mp3": ""
        },
        "explicacao": "O sigma é a assinatura do Aoristo Primeiro: ἀκούσας, ἀκούσασα, ἀκοῦσαν. Costuma indicar ação anterior à principal e é muito comum nas narrativas: tendo feito isto, fez aquilo. Exemplo: Mateus 2.3, ἀκούσας δὲ ὁ βασιλεὺς Ἡρῴδης ἐταράχθη, tendo ouvido isto, o rei Herodes perturbou-se (ἀκούω, Strong G191). Sem artigo, o particípio é circunstancial: temporal, causal ou modal conforme o contexto."
      },
      {
        "id": "participio-aoristo-segundo-ativo",
        "original": "-ών · -οῦσα · -όν (radical alterado)",
        "traducao": "Particípio Aoristo Segundo Ativo",
        "classe": "Particípio · aoristo 2 ativo · G3708",
        "erasmiana": {
          "translit": "-ṓn · -oûsa · -ón",
          "som": "ου como u fechado; ω longo",
          "fala": "idón",
          "tts": "ἰδών",
          "mp3": ""
        },
        "koine": {
          "translit": "-ón · -úsa · -ón",
          "som": "ου soa u; ω soa o",
          "fala": "idón",
          "tts": "ἰδών",
          "mp3": ""
        },
        "explicacao": "Usa o radical alterado do Aoristo Segundo com as terminações do Presente e acento no sufixo: ἰδών, ἰδοῦσα, ἰδόν, de ὁράω. Exemplo: Mateus 5.1, ἰδὼν δὲ τοὺς ὄχλους ἀνέβη εἰς τὸ ὄρος, vendo as multidões, subiu ao monte (ὁράω, Strong G3708). Atenção à forma εἰπών, tendo dito, de λέγω (G3004): aparece, por exemplo, em Lucas 19.28, εἰπὼν ταῦτα ἐπορεύετο, tendo dito isto, seguia adiante. Em Lucas 7.40 o texto não tem εἰπών, tem εἶπεν."
      },
      {
        "id": "participio-aoristo-passivo",
        "original": "-θείς · -θεῖσα · -θέν",
        "traducao": "Particípio Aoristo Passivo",
        "classe": "Particípio · aoristo passivo · G907",
        "erasmiana": {
          "translit": "-theís · -theîsa · -thén",
          "som": "θ aspirado; ει como ei",
          "fala": "vaftisthís",
          "tts": "βαπτισθείς",
          "mp3": ""
        },
        "koine": {
          "translit": "-thís · -thísa · -thén",
          "som": "θ fricativa [θ]; ει soa i",
          "fala": "vaftisthís",
          "tts": "βαπτισθείς",
          "mp3": ""
        },
        "explicacao": "O formativo -θε- é a marca do Aoristo Passivo: βαπτισθείς, βαπτισθεῖσα, βαπτισθέν. Exemplo: Mateus 3.16, βαπτισθεὶς δὲ ὁ Ἰησοῦς εὐθὺς ἀνέβη ἀπὸ τοῦ ὕδατος, tendo sido batizado, Jesus subiu logo da água (βαπτίζω, Strong G907). Cuidado: em 1 Coríntios 1.23, Χριστὸν ἐσταυρωμένον, Cristo crucificado, o particípio é Perfeito passivo, não Aoristo; o Aoristo passivo de σταυρόω aparece no infinitivo σταυρωθῆναι, Mateus 26.2 (G4717)."
      }
    ]
  },
  {
    "id": "licao-4-2",
    "menuNome": "4.2 Particípio Perfeito e o Genitivo Absoluto",
    "grupo": "Nível 3 · Intermediário",
    "nivel": "Nível 3 · Intermediário (Particípios, Modos Não-Indicativos e Verbos -μι)",
    "modulo": "Módulo 4 · Particípios e Modos Não-Indicativos",
    "tag": "Nível 3 · Módulo 4 · Lição 4.2",
    "titulo": "Particípio Perfeito e o Genitivo Absoluto",
    "descricao": "O particípio Perfeito, os usos adjetival e adverbial, o genitivo absoluto e as construções perifrásticas.",
    "itens": [
      {
        "id": "participio-perfeito-ativo",
        "original": "-κώς · -κυῖα · -κός (com reduplicação)",
        "traducao": "Particípio Perfeito Ativo",
        "classe": "Particípio · perfeito ativo · G1492",
        "erasmiana": {
          "translit": "-kṓs · -kyîa · -kós",
          "som": "υ como ü arredondado; ω longo",
          "fala": "idótes",
          "tts": "εἰδότες",
          "mp3": ""
        },
        "koine": {
          "translit": "-kós · -kía · -kós",
          "som": "υ a caminho de i; ω soa o",
          "fala": "idótes",
          "tts": "εἰδότες",
          "mp3": ""
        },
        "explicacao": "Reduplicação mais -κώς: λελυκώς, tendo desatado e permanecido no resultado. Expressa estado resultante de ação concluída. Exemplo: Romanos 5.3, εἰδότες ὅτι ἡ θλῖψις ὑπομονὴν κατεργάζεται, sabendo que a tribulação produz perseverança, com εἰδότες, Nominativo plural de εἰδώς, particípio de οἶδα (Strong G1492). οἶδα é Perfeito com valor de Presente: sei, por ter visto."
      },
      {
        "id": "participio-perfeito-medio-passivo",
        "original": "-μένος · -μένη · -μένον (com reduplicação)",
        "traducao": "Particípio Perfeito Médio e Passivo",
        "classe": "Particípio · perfeito médio/passivo · G1125",
        "erasmiana": {
          "translit": "-ménos · -ménē · -ménon",
          "som": "η como ê longo",
          "fala": "guegraménon",
          "tts": "γεγραμμένον",
          "mp3": ""
        },
        "koine": {
          "translit": "-ménos · -méni · -ménon",
          "som": "η como i; ῳ soa o",
          "fala": "guegraménon",
          "tts": "γεγραμμένον",
          "mp3": ""
        },
        "explicacao": "Reduplicação mais -μένος, sem vogal temática; declina-se como adjetivo comum. Muito frequente no Novo Testamento. Exemplo: João 19.19, ἦν δὲ γεγραμμένον· Ἰησοῦς ὁ Ναζωραῖος, estava escrito: Jesus, o Nazareno, com γεγραμμένον neutro (γράφω, Strong G1125). Outro: Efésios 2.8, τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως, pela graça sois salvos, mediante a fé: salvos e permanecendo salvos (σῴζω, G4982)."
      },
      {
        "id": "participio-usos",
        "original": "ὁ πιστεύων × πιστεύων",
        "traducao": "Uso Adjetival e Uso Adverbial",
        "classe": "Particípio · sintaxe · G4100",
        "erasmiana": {
          "translit": "ho pisteúōn × pisteúōn",
          "som": "leitura da escola, com vogais distintas",
          "fala": "pistéuon",
          "tts": "πιστεύων",
          "mp3": ""
        },
        "koine": {
          "translit": "o pistéuon × pistéuon",
          "som": "leitura reconstruída do século I",
          "fala": "pistéuon",
          "tts": "πιστεύων",
          "mp3": ""
        },
        "explicacao": "Com artigo, o particípio é adjetival ou substantivado: ὁ πιστεύων, o que crê (João 3.16). Sem artigo e concordando com o sujeito, é adverbial ou circunstancial: pode ser temporal (quando, depois que), causal (porque), concessivo (embora), condicional (se) ou de meio (por meio de). Quem decide é o contexto, não a forma. Exemplo causal: Romanos 5.3, εἰδότες ὅτι, sabendo que, isto é, porque sabemos. Traduzir bem o particípio é interpretar a relação entre as ações."
      },
      {
        "id": "genitivo-absoluto",
        "original": "αὐτοῦ ἐνθυμηθέντος",
        "traducao": "O Genitivo Absoluto",
        "classe": "Particípio · genitivo absoluto · G1760",
        "erasmiana": {
          "translit": "autoû enthymēthéntos",
          "som": "αυ como au; η como ê longo; θ aspirado",
          "fala": "enthimithéntos",
          "tts": "ἐνθυμηθέντος",
          "mp3": ""
        },
        "koine": {
          "translit": "aftú enthimithéntos",
          "som": "αυ soa av/af; η como i; θ fricativa [θ]",
          "fala": "enthimithéntos",
          "tts": "ἐνθυμηθέντος",
          "mp3": ""
        },
        "explicacao": "Substantivo ou pronome no Genitivo com particípio no Genitivo, gramaticalmente solto da oração principal: daí absoluto. Marca circunstância, sobretudo temporal ou causal, e o sujeito dele é diferente do sujeito principal. Exemplo: Mateus 1.20, ταῦτα δὲ αὐτοῦ ἐνθυμηθέντος ἰδοὺ ἄγγελος κυρίου κατ᾽ ὄναρ ἐφάνη αὐτῷ, enquanto ele refletia sobre estas coisas, eis que um anjo do Senhor lhe apareceu em sonho (ἐνθυμέομαι, Strong G1760)."
      },
      {
        "id": "perifrastica",
        "original": "ἦν διδάσκων",
        "traducao": "Construções Perifrásticas",
        "classe": "Particípio · εἰμί + particípio · G1321",
        "erasmiana": {
          "translit": "ên didáskōn",
          "som": "leitura da escola, com vogais distintas",
          "fala": "didáskon",
          "tts": "διδάσκων",
          "mp3": ""
        },
        "koine": {
          "translit": "in didáskon",
          "som": "leitura reconstruída do século I",
          "fala": "didáskon",
          "tts": "διδάσκων",
          "mp3": ""
        },
        "explicacao": "εἰμί conjugado mais particípio forma um tempo composto, perifrástico, que sublinha continuidade ou estado. Exemplo: Marcos 1.22, ἦν γὰρ διδάσκων αὐτοὺς ὡς ἐξουσίαν ἔχων, ensinava-os como quem tem autoridade, com ἦν, Imperfeito de εἰμί, mais διδάσκων (διδάσκω, Strong G1321). No Perfeito, a perífrase é comum: ἐστε σεσῳσμένοι, Efésios 2.8. Nem toda sequência de εἰμί com particípio é perífrase; às vezes εἰμί é só o verbo ser e o particípio, um adjetivo."
      }
    ]
  },
  {
    "id": "licao-4-3",
    "menuNome": "4.3 Subjuntivo (Orações Finais, Condicionais e Hortatórias)",
    "grupo": "Nível 3 · Intermediário",
    "nivel": "Nível 3 · Intermediário (Particípios, Modos Não-Indicativos e Verbos -μι)",
    "modulo": "Módulo 4 · Particípios e Modos Não-Indicativos",
    "tag": "Nível 3 · Módulo 4 · Lição 4.3",
    "titulo": "Subjuntivo (Orações Finais, Condicionais e Hortatórias)",
    "descricao": "O subjuntivo com ἵνα, ἐάν, οὐ μή e nas exortações e perguntas deliberativas: forma, negação com μή e tradução.",
    "itens": [
      {
        "id": "subjuntivo-marca",
        "original": "λύωμεν × λύομεν",
        "traducao": "A Marca Visual do Subjuntivo",
        "classe": "Verbo · subjuntivo · G3089",
        "erasmiana": {
          "translit": "lýōmen × lýomen",
          "som": "υ como ü; ω longo contra ο breve",
          "fala": "líomen",
          "tts": "λύωμεν",
          "mp3": ""
        },
        "koine": {
          "translit": "líomen × líomen",
          "som": "υ a caminho de i; ω e ο já soam o: a escrita separa o que o ouvido confundia",
          "fala": "líomen",
          "tts": "λύωμεν",
          "mp3": ""
        },
        "explicacao": "O Subjuntivo alonga a vogal temática: ο vira ω e ε vira η. Por isso λύομεν, desatamos, Indicativo, difere de λύωμεν, desatemos, Subjuntivo, só pelo ômega. Paradigma de λύω (Strong G3089): λύω, λύῃς, λύῃ; λύωμεν, λύητε, λύωσι(ν). É o modo da probabilidade, do propósito e da exortação, não do fato afirmado. A negação dele é μή, nunca οὐ. No Aoristo, o Subjuntivo não tem aumento: λύσω, λύσῃς, λύσῃ."
      },
      {
        "id": "subjuntivo-hortatorio",
        "original": "ἔχωμεν εἰρήνην · ἀγαπῶμεν ἀλλήλους",
        "traducao": "Subjuntivo Hortatório",
        "classe": "Verbo · subjuntivo exortativo · G2192",
        "erasmiana": {
          "translit": "échōmen eirḗnēn · agapômen allḗlous",
          "som": "χ aspirado; η como ê longo",
          "fala": "éxomen",
          "tts": "ἔχωμεν",
          "mp3": ""
        },
        "koine": {
          "translit": "éxomen irínin · agapómen alílus",
          "som": "χ fricativa [x]; η como i; ει soa i",
          "fala": "éxomen",
          "tts": "ἔχωμεν",
          "mp3": ""
        },
        "explicacao": "A primeira pessoa do plural do Subjuntivo exorta: façamos, tenhamos. Exemplo: 1 João 4.7, ἀγαπητοί, ἀγαπῶμεν ἀλλήλους, amados, amemos uns aos outros (ἀγαπάω, Strong G25). E Romanos 5.1 traz a leitura ἔχωμεν εἰρήνην πρὸς τὸν θεόν, tenhamos paz com Deus (ἔχω, G2192). Honestidade textual: os manuscritos se dividem entre ἔχωμεν, Subjuntivo, tenhamos, e ἔχομεν, Indicativo, temos; uma letra muda exortação em afirmação. O cartão declara a variante sem reproduzir o aparato."
      },
      {
        "id": "subjuntivo-ina",
        "original": "ἵνα … μὴ ἀπόληται ἀλλ᾿ ἔχῃ",
        "traducao": "Orações Finais com ἵνα",
        "classe": "Verbo · ἵνα + subjuntivo · G2443",
        "erasmiana": {
          "translit": "hína … mḕ apólētai all᾿ échēi",
          "som": "leitura da escola, com vogais distintas",
          "fala": "ína",
          "tts": "ἵνα",
          "mp3": ""
        },
        "koine": {
          "translit": "ína … mi apólite al éx i",
          "som": "leitura reconstruída do século I",
          "fala": "ína",
          "tts": "ἵνα",
          "mp3": ""
        },
        "explicacao": "ἵνα com Subjuntivo é a construção mais comum de propósito: a fim de que, para que. Exemplo: João 3.16, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται ἀλλ᾿ ἔχῃ ζωὴν αἰώνιον, para que todo aquele que nele crê não pereça, mas tenha a vida eterna (ἵνα, Strong G2443). ἀπόληται é Aoristo Subjuntivo de ἀπόλλυμι e ἔχῃ, Presente Subjuntivo de ἔχω: aspecto também no Subjuntivo. Com ἵνα, a negação é μή."
      },
      {
        "id": "subjuntivo-ean",
        "original": "ἐὰν ὁμολογῶμεν",
        "traducao": "Condicionais de Terceira Classe",
        "classe": "Verbo · ἐάν + subjuntivo · G1437",
        "erasmiana": {
          "translit": "eàn homologômen",
          "som": "leitura da escola, com vogais distintas",
          "fala": "omologómen",
          "tts": "ὁμολογῶμεν",
          "mp3": ""
        },
        "koine": {
          "translit": "eán omologómen",
          "som": "leitura reconstruída do século I",
          "fala": "omologómen",
          "tts": "ὁμολογῶμεν",
          "mp3": ""
        },
        "explicacao": "ἐάν, de εἰ mais ἄν, com Subjuntivo forma a condicional de terceira classe: condição eventual, provável ou geral, se acontecer. Exemplo: 1 João 1.9, ἐὰν ὁμολογῶμεν τὰς ἁμαρτίας ἡμῶν, πιστός ἐστιν καὶ δίκαιος, se confessarmos os nossos pecados, ele é fiel e justo (ἐάν, Strong G1437; ὁμολογέω, G3670). Contraste: εἰ com Indicativo supõe a condição como real para argumentar. A classe da condicional é leitura gramatical; o peso teológico vem do contexto."
      },
      {
        "id": "subjuntivo-ou-me",
        "original": "οὐ μὴ ἀποθάνῃ εἰς τὸν αἰῶνα",
        "traducao": "Negação Enfática οὐ μή",
        "classe": "Verbo · οὐ μή + subjuntivo aoristo · G599",
        "erasmiana": {
          "translit": "ou mḕ apothánēi eis tòn aiôna",
          "som": "θ aspirado; αι como ai",
          "fala": "apotháni",
          "tts": "ἀποθάνῃ",
          "mp3": ""
        },
        "koine": {
          "translit": "u mí apotháni is ton eóna",
          "som": "θ fricativa [θ]; αι como e aberto",
          "fala": "apotháni",
          "tts": "ἀποθάνῃ",
          "mp3": ""
        },
        "explicacao": "οὐ μή com Subjuntivo do Aoristo, ou com Futuro do Indicativo, é a negação mais forte do grego: de modo nenhum, jamais. Exemplo: João 11.26, πᾶς ὁ ζῶν καὶ πιστεύων εἰς ἐμὲ οὐ μὴ ἀποθάνῃ εἰς τὸν αἰῶνα, todo o que vive e crê em mim jamais morrerá (ἀποθνῄσκω, Strong G599). Não é dupla negação que se cancela, como em lógica formal: as duas partículas reforçam a mesma negação."
      },
      {
        "id": "subjuntivo-deliberativo",
        "original": "τί ποιήσωμεν;",
        "traducao": "Subjuntivo Deliberativo",
        "classe": "Verbo · subjuntivo deliberativo · G4160",
        "erasmiana": {
          "translit": "tí poiḗsōmen",
          "som": "leitura da escola, com vogais distintas",
          "fala": "piísomen",
          "tts": "ποιήσωμεν",
          "mp3": ""
        },
        "koine": {
          "translit": "tí piísomen",
          "som": "leitura reconstruída do século I",
          "fala": "piísomen",
          "tts": "ποιήσωμεν",
          "mp3": ""
        },
        "explicacao": "Na pergunta sobre o que fazer, o grego usa o Subjuntivo deliberativo: que faremos, que devemos fazer. Exemplo: Atos 2.37, τί ποιήσωμεν, ἄνδρες ἀδελφοί, que faremos, irmãos, com ποιήσωμεν, Aoristo Subjuntivo de ποιέω (Strong G4160). A resposta de Pedro vem com Imperativo: μετανοήσατε, arrependei-vos, Atos 2.38. Pergunta deliberativa pede decisão; por isso o modo não é o Indicativo do fato."
      }
    ]
  },
  {
    "id": "licao-4-4",
    "menuNome": "4.4 Infinitivo (Articular, Complementar e Expressão de Propósito)",
    "grupo": "Nível 3 · Intermediário",
    "nivel": "Nível 3 · Intermediário (Particípios, Modos Não-Indicativos e Verbos -μι)",
    "modulo": "Módulo 4 · Particípios e Modos Não-Indicativos",
    "tag": "Nível 3 · Módulo 4 · Lição 4.4",
    "titulo": "Infinitivo (Articular, Complementar e Expressão de Propósito)",
    "descricao": "O infinitivo complementar, com sujeito no Acusativo, articular e de propósito.",
    "itens": [
      {
        "id": "infinitivo-morfologia",
        "original": "λύειν · λύεσθαι · λῦσαι · λυθῆναι",
        "traducao": "Morfologia do Infinitivo",
        "classe": "Verbo · infinitivo · G3089",
        "erasmiana": {
          "translit": "lýein · lýesthai · lŷsai · lythênai",
          "som": "ει como ei; αι como ai; η como ê longo",
          "fala": "líin",
          "tts": "λύειν",
          "mp3": ""
        },
        "koine": {
          "translit": "líin · líesthe · líse · lithíne",
          "som": "ει soa i; αι como e aberto; η como i",
          "fala": "líin",
          "tts": "λύειν",
          "mp3": ""
        },
        "explicacao": "O infinitivo é um substantivo verbal indeclinável: tem tempo/aspecto e voz, mas não pessoa nem número. Terminações principais de λύω (Strong G3089): Presente ativo λύειν, desatar; Presente médio e passivo λύεσθαι; Aoristo ativo λῦσαι; Aoristo médio λύσασθαι; Aoristo passivo λυθῆναι; Perfeito ativo λελυκέναι. O Aoristo do infinitivo não tem aumento, porque fora do Indicativo o Aoristo marca aspecto, não passado."
      },
      {
        "id": "infinitivo-complementar",
        "original": "οὐ δύναται … εἰσελθεῖν",
        "traducao": "Infinitivo Complementar",
        "classe": "Verbo · infinitivo complementar · G1410",
        "erasmiana": {
          "translit": "ou dýnatai … eiseltheîn",
          "som": "leitura da escola, com vogais distintas",
          "fala": "iselthín",
          "tts": "εἰσελθεῖν",
          "mp3": ""
        },
        "koine": {
          "translit": "u dínate … iselthín",
          "som": "leitura reconstruída do século I",
          "fala": "iselthín",
          "tts": "εἰσελθεῖν",
          "mp3": ""
        },
        "explicacao": "Verbos como θέλω, quero, δύναμαι, posso, δεῖ, é necessário, e ἄρχομαι, começo, pedem um infinitivo que completa o sentido. Exemplo: João 3.5, ἐὰν μή τις γεννηθῇ ἐξ ὕδατος καὶ πνεύματος, οὐ δύναται εἰσελθεῖν εἰς τὴν βασιλείαν τοῦ θεοῦ, se alguém não nascer da água e do Espírito, não pode entrar no Reino de Deus (δύναμαι, Strong G1410; εἰσέρχομαι, G1525). εἰσελθεῖν é Aoristo Segundo infinitivo, de εἰσῆλθον."
      },
      {
        "id": "infinitivo-sujeito-acusativo",
        "original": "μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην",
        "traducao": "Sujeito do Infinitivo no Acusativo",
        "classe": "Verbo · acusativo com infinitivo · G3860",
        "erasmiana": {
          "translit": "metà tò paradothênai tòn Iōánnēn",
          "som": "leitura da escola, com vogais distintas",
          "fala": "paradothíne",
          "tts": "παραδοθῆναι",
          "mp3": ""
        },
        "koine": {
          "translit": "metá to paradothíne ton Ioánin",
          "som": "leitura reconstruída do século I",
          "fala": "paradothíne",
          "tts": "παραδοθῆναι",
          "mp3": ""
        },
        "explicacao": "Quando o infinitivo tem sujeito próprio, diferente do verbo principal, esse sujeito vai para o Acusativo. Exemplo: Marcos 1.14, μετὰ δὲ τὸ παραδοθῆναι τὸν Ἰωάννην ἦλθεν ὁ Ἰησοῦς εἰς τὴν Γαλιλαίαν, depois de João ter sido entregue, Jesus veio para a Galileia: τὸν Ἰωάννην é o sujeito de παραδοθῆναι, Aoristo Passivo infinitivo de παραδίδωμι (Strong G3860). Em português dizemos depois que João foi preso; o grego comprime a oração no infinitivo articular."
      },
      {
        "id": "infinitivo-articular",
        "original": "ἐν τῷ σπείρειν · διὰ τὸ εἶναι · εἰς τὸ εἶναι",
        "traducao": "O Infinitivo Articular",
        "classe": "Verbo · infinitivo articular · G4687",
        "erasmiana": {
          "translit": "en tôi speírein · dià tò eînai · eis tò eînai",
          "som": "ει como ei; ῳ com iota subscrito audível na escola",
          "fala": "spírin",
          "tts": "σπείρειν",
          "mp3": ""
        },
        "koine": {
          "translit": "en to spírin · diá to íne · is to íne",
          "som": "ει soa i; ῳ soa o, iota mudo",
          "fala": "spírin",
          "tts": "σπείρειν",
          "mp3": ""
        },
        "explicacao": "O artigo neutro τό, declinado, com infinitivo transforma a ação em substantivo declinável; com preposição, vira oração adverbial. ἐν τῷ mais infinitivo: enquanto, ao. Mateus 13.4, ἐν τῷ σπείρειν αὐτόν, ao semear ele (σπείρω, Strong G4687). διὰ τὸ mais infinitivo: porque. Lucas 2.4, διὰ τὸ εἶναι αὐτὸν ἐξ οἴκου καὶ πατριᾶς Δαυίδ, por ser ele da casa e família de Davi. εἰς τὸ mais infinitivo: para, a fim de. Romanos 3.26, εἰς τὸ εἶναι αὐτὸν δίκαιον, para ele ser justo."
      },
      {
        "id": "infinitivo-proposito",
        "original": "ἦλθον καταλῦσαι … ἀλλὰ πληρῶσαι",
        "traducao": "Infinitivo de Propósito",
        "classe": "Verbo · infinitivo de propósito · G2647",
        "erasmiana": {
          "translit": "êlthon katalŷsai … allà plērôsai",
          "som": "η como ê longo; υ como ü",
          "fala": "katalíse",
          "tts": "καταλῦσαι",
          "mp3": ""
        },
        "koine": {
          "translit": "ílthon katalíse … alá pliróse",
          "som": "η como i; υ a caminho de i; ω soa o",
          "fala": "katalíse",
          "tts": "καταλῦσαι",
          "mp3": ""
        },
        "explicacao": "O infinitivo sozinho, ou com τοῦ, expressa propósito depois de verbo de movimento ou de intenção. Exemplo: Mateus 5.17, οὐκ ἦλθον καταλῦσαι ἀλλὰ πληρῶσαι, não vim revogar, mas cumprir, com καταλῦσαι, Aoristo infinitivo de καταλύω (Strong G2647), e πληρῶσαι, de πληρόω (G4137). O propósito também se diz com ἵνα e Subjuntivo, lição 4.3; o infinitivo é a forma mais enxuta. Resultado e propósito às vezes se confundem: o contexto decide."
      }
    ]
  },
  {
    "id": "licao-4-5",
    "menuNome": "4.5 Imperativo e Optativo (Proibições e Desejos)",
    "grupo": "Nível 3 · Intermediário",
    "nivel": "Nível 3 · Intermediário (Particípios, Modos Não-Indicativos e Verbos -μι)",
    "modulo": "Módulo 4 · Particípios e Modos Não-Indicativos",
    "tag": "Nível 3 · Módulo 4 · Lição 4.5",
    "titulo": "Imperativo e Optativo (Proibições e Desejos)",
    "descricao": "Ordens e proibições no imperativo, aspecto Presente e Aoristo, e o optativo dos desejos, como o μὴ γένοιτο de Paulo.",
    "itens": [
      {
        "id": "imperativo-aspecto",
        "original": "ἄρον … καὶ περιπάτει",
        "traducao": "Imperativo Presente e Aoristo",
        "classe": "Verbo · imperativo · G142",
        "erasmiana": {
          "translit": "áron … kaì peripátei",
          "som": "αι como ai",
          "fala": "áron",
          "tts": "ἄρον",
          "mp3": ""
        },
        "koine": {
          "translit": "áron … ke peripáti",
          "som": "αι como e aberto; ει soa i",
          "fala": "áron",
          "tts": "ἄρον",
          "mp3": ""
        },
        "explicacao": "Nos modos fora do Indicativo, Presente e Aoristo diferem em aspecto, não em tempo: o Presente apresenta a ação em curso ou habitual; o Aoristo, como um todo, ordem sumária. Exemplo: Marcos 2.11, ἄρον τὸν κράβαττόν σου καὶ ὕπαγε εἰς τὸν οἶκόν σου, toma o teu leito e vai para tua casa, com ἄρον, Aoristo de αἴρω (Strong G142). E Marcos 2.9 traz περιπάτει, anda, Imperativo Presente de περιπατέω (G4043). A leitura contínua contra pontual é tendência do aspecto, não regra mecânica para cada ordem."
      },
      {
        "id": "imperativo-terminacoes",
        "original": "ἁγιασθήτω · ἐλθέτω",
        "traducao": "Terminações do Imperativo",
        "classe": "Verbo · imperativo 3ª pessoa · G37",
        "erasmiana": {
          "translit": "hagiasthḗtō · elthétō",
          "som": "θ aspirado; η como ê longo; ω longo",
          "fala": "agiasthíto",
          "tts": "ἁγιασθήτω",
          "mp3": ""
        },
        "koine": {
          "translit": "agiasthíto · elthéto",
          "som": "θ fricativa [θ]; η como i; ω soa o",
          "fala": "agiasthíto",
          "tts": "ἁγιασθήτω",
          "mp3": ""
        },
        "explicacao": "O Imperativo tem segunda e terceira pessoas, singular e plural. Presente ativo: λῦε, λυέτω; λύετε, λυέτωσαν. Aoristo ativo: λῦσον, λυσάτω; λύσατε, λυσάτωσαν. Aoristo passivo: λύθητι, λυθήτω. Exemplos do Pai Nosso: Mateus 6.9, ἁγιασθήτω τὸ ὄνομά σου, santificado seja o teu nome, Aoristo Passivo, terceira do singular, de ἁγιάζω (Strong G37); Mateus 6.10, ἐλθέτω ἡ βασιλεία σου, venha o teu Reino, Aoristo Segundo de ἔρχομαι (G2064). A terceira pessoa ordena sobre outro: seja, venha."
      },
      {
        "id": "proibicoes",
        "original": "μὴ φοβοῦ × μὴ φοβηθῆτε",
        "traducao": "Como Expressar Proibições",
        "classe": "Verbo · proibição · G5399",
        "erasmiana": {
          "translit": "mḕ phoboû × mḕ phobēthête",
          "som": "φ aspirado; ου como u fechado",
          "fala": "fovú",
          "tts": "φοβοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "mí fovú × mí fovithíte",
          "som": "φ fricativa [f]; ου soa u; η como i",
          "fala": "fovú",
          "tts": "φοβοῦ",
          "mp3": ""
        },
        "explicacao": "Duas construções proíbem: μή com Imperativo Presente e μή com Subjuntivo do Aoristo. Exemplos: Lucas 1.30, μὴ φοβοῦ, Μαριάμ, não temas, Maria, Imperativo Presente médio de φοβέομαι (Strong G5399); Mateus 10.26, μὴ οὖν φοβηθῆτε αὐτούς, não os temais, Subjuntivo Aoristo passivo. A explicação clássica, para de fazer contra nem comeces, é uma tendência ligada ao aspecto, não regra rígida: há proibições com Imperativo Presente de ação ainda não começada. O cartão declara a tendência sem transformá-la em lei."
      },
      {
        "id": "optativo",
        "original": "-οι- · -αι- · -ει-",
        "traducao": "O Modo Optativo",
        "classe": "Verbo · optativo · G1096",
        "erasmiana": {
          "translit": "-oi- · -ai- · -ei-",
          "som": "οι como oi; αι como ai; ει como ei",
          "fala": "guénito",
          "tts": "γένοιτο",
          "mp3": ""
        },
        "koine": {
          "translit": "-i- · -e- · -i-",
          "som": "οι a caminho de i; αι como e aberto; ει soa i",
          "fala": "guénito",
          "tts": "γένοιτο",
          "mp3": ""
        },
        "explicacao": "O Optativo é o modo do desejo possível: quem dera, que seja. Marca-se pelos ditongos -οι-, -αι- e -ει- antes das desinências: λύοιμι, λύσαιμι, λυθείην. É raro no Novo Testamento, cerca de 68 ocorrências, número aproximado conforme a contagem, e aparece sobretudo em desejos, bênçãos e na expressão μὴ γένοιτο. Exemplo de bênção: 1 Tessalonicenses 5.23, αὐτὸς δὲ ὁ θεὸς τῆς εἰρήνης ἁγιάσαι ὑμᾶς, o próprio Deus da paz vos santifique, com ἁγιάσαι, Aoristo Optativo (ἁγιάζω, Strong G37). Deus com maiúscula, como em todo o curso."
      },
      {
        "id": "me-genoito",
        "original": "μὴ γένοιτο",
        "traducao": "A Expressão μὴ γένοιτο",
        "classe": "Verbo · optativo idiomático · G1096",
        "erasmiana": {
          "translit": "mḕ génoito",
          "som": "οι como oi",
          "fala": "guénito",
          "tts": "γένοιτο",
          "mp3": ""
        },
        "koine": {
          "translit": "mí guénito",
          "som": "οι a caminho de i",
          "fala": "guénito",
          "tts": "γένοιτο",
          "mp3": ""
        },
        "explicacao": "μὴ γένοιτο, literalmente que não aconteça, é o Optativo mais célebre de Paulo: de modo nenhum, longe disso. Exemplo: Romanos 6.2, μὴ γένοιτο· οἵτινες ἀπεθάνομεν τῇ ἁμαρτίᾳ, de modo nenhum; nós que morremos para o pecado, com γένοιτο, Aoristo Optativo médio de γίνομαι (Strong G1096). Paulo usa a expressão para rejeitar uma conclusão errada tirada do ensino dele, como em Romanos 3.4 e Gálatas 6.14. Traduzir ao pé da letra perde a força retórica."
      }
    ]
  },
  {
    "id": "licao-5-1",
    "menuNome": "5.1 Verbos em -μι (δίδωμι, τίθημι, ἵστημι, ἀφίημι) e εἰμί (Ser/Estar)",
    "grupo": "Nível 3 · Intermediário",
    "nivel": "Nível 3 · Intermediário (Particípios, Modos Não-Indicativos e Verbos -μι)",
    "modulo": "Módulo 5 · Verbos em -μι",
    "tag": "Nível 3 · Módulo 5 · Lição 5.1",
    "titulo": "Verbos em -μι (δίδωμι, τίθημι, ἵστημι, ἀφίημι) e εἰμί (Ser/Estar)",
    "descricao": "Os verbos atemáticos mais frequentes do Novo Testamento, δίδωμι, τίθημι, ἵστημι e ἀφίημι, e a conjugação completa de εἰμί.",
    "itens": [
      {
        "id": "verbos-mi-caracteristicas",
        "original": "δίδωμι · τίθημι · ἵστημι",
        "traducao": "Características dos Verbos em -μι",
        "classe": "Verbo · atemático · G1325",
        "erasmiana": {
          "translit": "dídōmi · títhēmi · hístēmi",
          "som": "ω longo; η como ê longo; espírito áspero como h",
          "fala": "dídome",
          "tts": "δίδωμι",
          "mp3": ""
        },
        "koine": {
          "translit": "dídome · títhimi · ístimi",
          "som": "ω soa o; η como i; espírito áspero já não soa",
          "fala": "dídome",
          "tts": "δίδωμι",
          "mp3": ""
        },
        "explicacao": "Os verbos em -μι são atemáticos: no Presente e no Imperfeito, as desinências ligam-se direto ao radical, sem vogal temática ο ou ε. Vários têm reduplicação com ι: δίδωμι, dou, de δο-; τίθημι, ponho, de θε-; ἵστημι, ponho de pé, de στα-. O radical alterna vogal longa no singular e breve no plural: δίδωμι, δίδομεν; τίθημι, τίθεμεν. São poucos, mas frequentíssimos no Novo Testamento, e cada um guarda formas próprias no Aoristo."
      },
      {
        "id": "didomi",
        "original": "δίδωμι · δώσω · ἔδωκα",
        "traducao": "O Verbo δίδωμι, Dar",
        "classe": "Verbo · -μι · G1325",
        "erasmiana": {
          "translit": "dídōmi · dṓsō · édōka",
          "som": "δ como d; ω longo",
          "fala": "édoke",
          "tts": "ἔδωκεν",
          "mp3": ""
        },
        "koine": {
          "translit": "dídome · dósso · éthoka",
          "som": "δ fricativa [ð]; ω soa o",
          "fala": "édoke",
          "tts": "ἔδωκεν",
          "mp3": ""
        },
        "explicacao": "δίδωμι, dou (Strong G1325): Presente δίδωμι, δίδως, δίδωσιν; Imperfeito ἐδίδουν; Futuro δώσω; Aoristo ἔδωκα, com -κα no lugar do -σα comum, e no plural ἔδομεν, ἔδοτε, ἔδοσαν, com vogal breve. Exemplo: João 3.16, οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον, ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν, Deus amou o mundo de tal maneira que deu o Filho unigênito. ἔδωκεν é Aoristo, terceira do singular."
      },
      {
        "id": "tithemi",
        "original": "τίθημι · θήσω · ἔθηκα",
        "traducao": "O Verbo τίθημι, Pôr",
        "classe": "Verbo · -μι · G5087",
        "erasmiana": {
          "translit": "títhēmi · thḗsō · éthēka",
          "som": "θ aspirado; η como ê longo",
          "fala": "títhimi",
          "tts": "τίθημι",
          "mp3": ""
        },
        "koine": {
          "translit": "títhimi · thísso · éthika",
          "som": "θ fricativa [θ]; η como i",
          "fala": "títhimi",
          "tts": "τίθημι",
          "mp3": ""
        },
        "explicacao": "τίθημι, ponho, coloco (Strong G5087): Presente τίθημι, τίθης, τίθησιν; Futuro θήσω; Aoristo ἔθηκα, também com -κα, plural ἔθεμεν. Exemplo: João 10.15, τὴν ψυχὴν μου τίθημι ὑπὲρ τῶν προβάτων, dou a minha vida pelas ovelhas, literalmente ponho a minha vida. O mesmo verbo serve para pôr à mesa, depositar, estabelecer e, com ψυχή, dar a vida. O sentido sai do objeto e do contexto."
      },
      {
        "id": "histemi",
        "original": "ἔστησα × ἔστην · ἕστηκα",
        "traducao": "O Verbo ἵστημι, Pôr de Pé",
        "classe": "Verbo · -μι · G2476",
        "erasmiana": {
          "translit": "éstēsa × éstēn · héstēka",
          "som": "η como ê longo; espírito áspero como h",
          "fala": "paréstiken",
          "tts": "παρέστηκεν",
          "mp3": ""
        },
        "koine": {
          "translit": "éstissa × éstin · éstika",
          "som": "η como i; espírito áspero já não soa",
          "fala": "paréstiken",
          "tts": "παρέστηκεν",
          "mp3": ""
        },
        "explicacao": "ἵστημι (Strong G2476) divide-se: formas transitivas, ponho de pé, estabeleço, com Aoristo Primeiro ἔστησα; e intransitivas, ponho-me de pé, estou firme, com Aoristo Segundo ἔστην e Perfeito ἕστηκα, estou de pé, com valor de Presente. Exemplo: Atos 4.10, ἐν τούτῳ οὗτος παρέστηκεν ἐνώπιον ὑμῶν ὑγιής, por ele este está de pé diante de vós, são, com παρέστηκεν, Perfeito do composto παρίστημι. Não é ἕστηκεν simples neste versículo; a forma real é a composta."
      },
      {
        "id": "aphiemi",
        "original": "ἄφες ἡμῖν τὰ ὀφειλήματα",
        "traducao": "O Verbo ἀφίημι, Perdoar e Deixar",
        "classe": "Verbo · -μι composto · G863",
        "erasmiana": {
          "translit": "áphes hēmîn tà opheilḗmata",
          "som": "φ aspirado; η como ê longo",
          "fala": "áfes",
          "tts": "ἄφες",
          "mp3": ""
        },
        "koine": {
          "translit": "áfes imín ta ofilímata",
          "som": "φ fricativa [f]; η como i; ει soa i",
          "fala": "áfes",
          "tts": "ἄφες",
          "mp3": ""
        },
        "explicacao": "ἀφίημι é composto de ἀπό mais ἵημι, envio: deixo ir, solto, permito, perdoo (Strong G863). Aoristo ἀφῆκα, Imperativo Aoristo ἄφες. Exemplo: Mateus 6.12, καὶ ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν, perdoa-nos as nossas dívidas. O mesmo verbo aparece em deixar as redes, Mateus 4.20, ἀφέντες τὰ δίκτυα, e em permitir, Mateus 19.14, ἄφετε τὰ παιδία, deixai vir as crianças. Perdoar é, na imagem do verbo, soltar a dívida."
      },
      {
        "id": "eimi-paradigma",
        "original": "εἰμί · ἦν · ἔσομαι · ὦ · εἶναι · ὤν",
        "traducao": "Paradigma Completo de εἰμί",
        "classe": "Verbo · εἰμί · G1510",
        "erasmiana": {
          "translit": "eimí · ên · ésomai · ô · eînai · ṓn",
          "som": "ει como ei; η como ê longo; ω longo",
          "fala": "ón",
          "tts": "ὤν",
          "mp3": ""
        },
        "koine": {
          "translit": "imí · in · éssome · ó · íne · ón",
          "som": "ει soa i; η como i; ω soa o; ου soa u",
          "fala": "ón",
          "tts": "ὤν",
          "mp3": ""
        },
        "explicacao": "εἰμί, sou, estou (Strong G1510), o verbo mais frequente depois dos artigos e conjunções. Presente: εἰμί, εἶ, ἐστίν; ἐσμέν, ἐστέ, εἰσίν. Imperfeito: ἦν, ἦσθα, ἦν; ἦμεν, ἦτε, ἦσαν. Futuro: ἔσομαι. Subjuntivo: ὦ, ᾖς, ᾖ; ὦμεν, ἦτε, ὦσιν. Infinitivo εἶναι, particípio ὤν, οὖσα, ὄν. Exemplo: Apocalipse 1.4, χάρις ὑμῖν καὶ εἰρήνη ἀπὸ ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος, graça e paz da parte daquele que é, que era e que vem: ὁ ὢν com artigo e particípio, ὁ ἦν com artigo e Imperfeito, construção solene e irregular de propósito."
      }
    ]
  },
  {
    "id": "licao-6-1",
    "menuNome": "6.1 Sintaxe Avançada dos Casos (Genitivo Subjetivo/Objetivo, Dativo Instrumental)",
    "grupo": "Nível 4 · Avançado / Fluente",
    "nivel": "Nível 4 · Avançado / Fluente (Sintaxe Exegética, NA28, LXX e Unciais)",
    "modulo": "Módulo 6 · Sintaxe Exegética",
    "tag": "Nível 4 · Módulo 6 · Lição 6.1",
    "titulo": "Sintaxe Avançada dos Casos (Genitivo Subjetivo/Objetivo, Dativo Instrumental)",
    "descricao": "Os usos exegéticos dos casos: genitivo subjetivo e objetivo, epexegético, partitivo e de separação, dativo de esfera, instrumental e de vantagem, e o duplo acusativo. Clique em Ouvir ou abra a linha para estudar.",
    "itens": [
      {
        "id": "genitivo-subjetivo-objetivo",
        "original": "ἡ ἀγάπη τοῦ θεοῦ · πίστις Ἰησοῦ Χριστοῦ",
        "traducao": "Genitivo Subjetivo e Objetivo",
        "classe": "Sintaxe · Genitivo · G26 · G4102",
        "erasmiana": {
          "translit": "hē agápē toû theoû · pístis Iēsoû Christoû",
          "som": "η como ê longo; ου como u",
          "fala": "i agápi tu theú",
          "tts": "ἡ ἀγάπη τοῦ θεοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "i agápi tu theú · pístis Iisú Christú",
          "som": "η soa i; θ fricativa [θ]; χ fricativa [x]",
          "fala": "i agápi tu theú",
          "tts": "ἡ ἀγάπη τοῦ θεοῦ",
          "mp3": ""
        },
        "explicacao": "Quando um substantivo de ação leva um genitivo, pergunte quem pratica e quem recebe a ação. Subjetivo: o genitivo pratica, como na leitura “o amor de Deus por nós”. Objetivo: o genitivo recebe, “o nosso amor por Deus”. Exemplo: 1 João 2.5, ἡ ἀγάπη τοῦ θεοῦ τετελείωται, o amor de Deus foi aperfeiçoado; o contexto costuma pesar para o amor que vem de Deus, mas a gramática sozinha não fecha a questão. O debate maior é πίστις Ἰησοῦ Χριστοῦ em Gálatas 2.16, διὰ πίστεως Ἰησοῦ Χριστοῦ: “fé em Jesus Cristo” (objetivo) ou “fidelidade de Jesus Cristo” (subjetivo). Há argumentos sérios dos dois lados, de uso paulino, contexto e teologia; este cartão não decide pelo aluno. Registre as duas leituras e justifique com o parágrafo, não só com o rótulo."
      },
      {
        "id": "genitivo-epexegetico-partitivo",
        "original": "τὸ σημεῖον Ἰωνᾶ · εἷς τῶν δώδεκα",
        "traducao": "Genitivo Epexegético e Partitivo",
        "classe": "Sintaxe · Genitivo · G4592 · G1427",
        "erasmiana": {
          "translit": "tò sēmeîon Iōnâ · heîs tôn dṓdeka",
          "som": "ει como ei; η como ê longo; ω longo",
          "fala": "to simíon Ioná",
          "tts": "τὸ σημεῖον Ἰωνᾶ",
          "mp3": ""
        },
        "koine": {
          "translit": "to simíon Ioná · is ton thótheka",
          "som": "ει soa i; η soa i; δ fricativa [ð]; ω soa o",
          "fala": "to simíon Ioná",
          "tts": "τὸ σημεῖον Ἰωνᾶ",
          "mp3": ""
        },
        "explicacao": "Epexegético, ou apositivo: o genitivo explica o substantivo anterior, “isto é, que consiste em”. Mateus 12.39: εἰ μὴ τὸ σημεῖον Ἰωνᾶ τοῦ προφήτου, senão o sinal de Jonas, o profeta; o sinal é o próprio Jonas como sinal. Tiago 1.12: λήμψεται τὸν στέφανον τῆς ζωῆς, receberá a coroa da vida, lida por muitos como a coroa que é a vida. Partitivo: o genitivo indica o todo do qual se toma uma parte. Mateus 26.14: εἷς τῶν δώδεκα, um dos doze. No Novo Testamento o partitivo também aparece muito com ἐκ + genitivo, como João 6.8, εἷς ἐκ τῶν μαθητῶν αὐτοῦ. O rótulo vem depois da pergunta: o genitivo define, ou recorta uma parte do todo?"
      },
      {
        "id": "genitivo-separacao",
        "original": "ἀπηλλοτριωμένοι τῆς ζωῆς τοῦ θεοῦ",
        "traducao": "Genitivo de Separação",
        "classe": "Sintaxe · Genitivo · G526 · G2222",
        "erasmiana": {
          "translit": "apēllotriōménoi tês zōês toû theoû",
          "som": "η como ê longo; ω longo; οι como oi",
          "fala": "apilotrioméni tis zoís tu theú",
          "tts": "ἀπηλλοτριωμένοι τῆς ζωῆς τοῦ θεοῦ",
          "mp3": ""
        },
        "koine": {
          "translit": "apilotrioméni tis zoís tu theú",
          "som": "η soa i; ω soa o; οι soa [y], a caminho de i",
          "fala": "apilotrioméni tis zoís tu theú",
          "tts": "ἀπηλλοτριωμένοι τῆς ζωῆς τοῦ θεοῦ",
          "mp3": ""
        },
        "explicacao": "O genitivo também marca afastamento, separação, o antigo ablativo que o grego fundiu no genitivo: separado de quê, distante de quê. Exemplo: Efésios 4.18, ἀπηλλοτριωμένοι τῆς ζωῆς τοῦ θεοῦ, alienados da vida de Deus. O particípio ἀπηλλοτριωμένοι, de ἀπαλλοτριόω (Strong G526), pede o genitivo τῆς ζωῆς: a vida de Deus é aquilo de que estão afastados. O mesmo valor aparece com verbos de cessar, faltar, diferir e com preposições como ἀπό e ἐκ. Na tradução, “de” pode ser posse ou separação; o verbo e o contexto decidem."
      },
      {
        "id": "dativo-esfera-instrumental",
        "original": "τῇ χάριτί · ἐν πνεύματι",
        "traducao": "Dativo de Esfera e Instrumental",
        "classe": "Sintaxe · Dativo · G5485 · G4151",
        "erasmiana": {
          "translit": "têi cháriti · en pneúmati",
          "som": "αι como ai; ευ como eu",
          "fala": "ti gar cháriti este sesosméni",
          "tts": "τῇ γὰρ χάριτί ἐστε σεσῳσμένοι",
          "mp3": ""
        },
        "koine": {
          "translit": "ti cháriti · en pnévmati",
          "som": "αι soa e; ευ soa ev; χ fricativa [x]",
          "fala": "ti gar cháriti este sesosméni",
          "tts": "τῇ γὰρ χάριτί ἐστε σεσῳσμένοι",
          "mp3": ""
        },
        "explicacao": "Dois dativos que se confundem: esfera ou locativo, o âmbito em que algo acontece, e instrumental ou de meio, aquilo pelo qual se realiza. Efésios 2.8: τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως, pois pela graça estais salvos, por meio da fé; χάριτί, sem preposição, é meio ou causa, e διὰ πίστεως reforça o canal. Romanos 8.9: οὐκ ἐστὲ ἐν σαρκὶ ἀλλὰ ἐν πνεύματι, não estais na carne, mas no Espírito; ἐν + dativo marca esfera, o âmbito de vida, embora em outros contextos ἐν πνεύματι possa ter força instrumental. Não force um rótulo único: pergunte se o texto fala de lugar/âmbito ou de meio."
      },
      {
        "id": "dativo-vantagem-desvantagem",
        "original": "μαρτυρεῖτε ἑαυτοῖς",
        "traducao": "Dativo de Vantagem e Desvantagem",
        "classe": "Sintaxe · Dativo · G3140",
        "erasmiana": {
          "translit": "martyreîte heautoîs",
          "som": "υ como ü; ει como ei; οι como oi",
          "fala": "martiríte eaftís",
          "tts": "μαρτυρεῖτε ἑαυτοῖς",
          "mp3": ""
        },
        "koine": {
          "translit": "martiríte eaftís",
          "som": "υ soa [y]; ει soa i; αυ soa af; οι soa [y]",
          "fala": "martiríte eaftís",
          "tts": "μαρτυρεῖτε ἑαυτοῖς",
          "mp3": ""
        },
        "explicacao": "O dativo de vantagem (commodi) indica em benefício de quem a ação ocorre; o de desvantagem (incommodi), em prejuízo de quem. Exemplo: Mateus 23.31, ὥστε μαρτυρεῖτε ἑαυτοῖς ὅτι υἱοί ἐστε τῶν φονευσάντων τοὺς προφήτας, de modo que testemunhais contra vós mesmos que sois filhos dos que mataram os profetas. ἑαυτοῖς não é objeto indireto comum, a quem se entrega algo: é o dativo de referência prejudicial, o testemunho volta contra eles. Em português, traduza pela relação real: para, em favor de, contra, em prejuízo de, conforme o contexto."
      },
      {
        "id": "duplo-acusativo",
        "original": "ἐκεῖνος ὑμᾶς διδάξει πάντα",
        "traducao": "Duplo Acusativo: Pessoa e Coisa",
        "classe": "Sintaxe · Acusativo · G1321",
        "erasmiana": {
          "translit": "ekeînos hymâs didáxei pánta",
          "som": "ει como ei; υ como ü",
          "fala": "ekínos imás thitháxi pánta",
          "tts": "ἐκεῖνος ὑμᾶς διδάξει πάντα",
          "mp3": ""
        },
        "koine": {
          "translit": "ekínos imás thitháxi pánta",
          "som": "ει soa i; υ soa [y]; δ fricativa [ð]",
          "fala": "ekínos imás thitháxi pánta",
          "tts": "ἐκεῖνος ὑμᾶς διδάξει πάντα",
          "mp3": ""
        },
        "explicacao": "Alguns verbos levam dois acusativos: um da pessoa e outro da coisa. διδάσκω, ensino, é o exemplo clássico: ensina-se alguém e ensina-se algo. João 14.26: ἐκεῖνος ὑμᾶς διδάξει πάντα, aquele vos ensinará todas as coisas; ὑμᾶς é a pessoa ensinada e πάντα, o conteúdo. O mesmo padrão ocorre com ἐρωτάω, pergunto, e verbos de vestir, despir e nomear. Ao analisar, não transforme um dos acusativos em objeto indireto sem necessidade: identifique quem recebe a ação e qual é o conteúdo. Na voz passiva, um dos acusativos pode virar sujeito e o outro permanecer, construção que pede atenção."
      }
    ]
  },
  {
    "id": "licao-6-2",
    "menuNome": "6.2 Aspecto Verbal, Aktionsart e Análise do Discurso (Conjunções γάρ, οὖν, δέ)",
    "grupo": "Nível 4 · Avançado / Fluente",
    "nivel": "Nível 4 · Avançado / Fluente (Sintaxe Exegética, NA28, LXX e Unciais)",
    "modulo": "Módulo 6 · Sintaxe Exegética",
    "tag": "Nível 4 · Módulo 6 · Lição 6.2",
    "titulo": "Aspecto Verbal, Aktionsart e Análise do Discurso (Conjunções γάρ, οὖν, δέ)",
    "descricao": "Aspecto e Aktionsart na exegese, os usos contextuais do aoristo e o papel das conjunções γάρ, οὖν, δέ e ἀλλά na argumentação. Clique em Ouvir ou abra a linha para estudar.",
    "itens": [
      {
        "id": "aspecto-aktionsart",
        "original": "λύω · λῦσαι · λέλυκα",
        "traducao": "Aspecto Verbal e Aktionsart",
        "classe": "Sintaxe · Aspecto verbal",
        "erasmiana": {
          "translit": "lýō · lŷsai · lélyka",
          "som": "υ como ü; ω longo; αι como ai",
          "fala": "lío",
          "tts": "λύω",
          "mp3": ""
        },
        "koine": {
          "translit": "lío · líse · lélika",
          "som": "υ soa [y]; ω soa o; αι soa e",
          "fala": "lío",
          "tts": "λύω",
          "mp3": ""
        },
        "explicacao": "Aspecto é o ponto de vista do autor sobre a ação: presente, visão interna, ação em curso ou repetida; aoristo, visão externa, ação como um todo; perfeito, estado resultante. Aktionsart é o tipo de ação no contexto: pontual, durativa, iterativa, ingressiva, e nasce do verbo, dos complementos e da situação, não só da forma. Fora do indicativo, o tempo grego marca sobretudo aspecto, não cronologia: um aoristo no infinitivo ou particípio não é automaticamente passado. No indicativo, tempo e aspecto se combinam. Há debate acadêmico real, por exemplo entre as propostas de Stanley Porter e Buist Fanning sobre quanto o indicativo marca tempo; o ponto seguro é não traduzir cada forma por um tempo português fixo sem olhar o contexto."
      },
      {
        "id": "aoristo-constativo-ingressivo-gnomico",
        "original": "ᾠκοδομήθη · ἐπτώχευσεν · ἀνέτειλεν",
        "traducao": "Aoristo Constativo, Ingressivo e Gnômico",
        "classe": "Sintaxe · Aoristo · G3618 · G4433",
        "erasmiana": {
          "translit": "ōikodomḗthē · eptṓcheusen · anéteilen",
          "som": "ω longo; η como ê longo; ευ como eu",
          "fala": "ikothomíthi o naós útos",
          "tts": "ᾠκοδομήθη ὁ ναὸς οὗτος",
          "mp3": ""
        },
        "koine": {
          "translit": "ikothomíthi · eptóchessen · anétilen",
          "som": "ω soa o; η soa i; θ e χ fricativas; ευ soa ev",
          "fala": "ikothomíthi o naós útos",
          "tts": "ᾠκοδομήθη ὁ ναὸς οὗτος",
          "mp3": ""
        },
        "explicacao": "Três usos contextuais do aoristo indicativo. Constativo ou complexivo: resume a ação inteira como um todo. João 2.20: Τεσσεράκοντα καὶ ἓξ ἔτεσιν οἰκοδομήθη ὁ ναὸς οὗτος, em quarenta e seis anos foi edificado este templo; a forma real é οἰκοδομήθη, sem aumento visível porque o verbo começa com ditongo. Ingressivo: marca a entrada num estado. 2 Coríntios 8.9: διʼ ὑμᾶς ἐπτώχευσεν πλούσιος ὤν, por vossa causa tornou-se pobre, sendo rico. Gnômico: verdade geral em forma de aoristo, comum em provérbios e comparações; Tiago 1.11, ἀνέτειλεν γὰρ ὁ ἥλιος, pois o sol se levanta, no quadro geral da erva que murcha. Os nomes descrevem o uso no contexto, não três tempos diferentes."
      },
      {
        "id": "conjuncao-gar",
        "original": "οὐ γὰρ ἐπαισχύνομαι τὸ εὐαγγέλιον",
        "traducao": "A Conjunção γάρ, Pois",
        "classe": "Discurso · Conjunção · G1063",
        "erasmiana": {
          "translit": "ou gàr epaischýnomai tò euangélion",
          "som": "αι como ai; ευ como eu; υ como ü",
          "fala": "u gar epeschínome",
          "tts": "οὐ γὰρ ἐπαισχύνομαι",
          "mp3": ""
        },
        "koine": {
          "translit": "u gar epeschínome to evangélion",
          "som": "αι soa e; ευ soa ev; χ fricativa [x]; υ soa [y]",
          "fala": "u gar epeschínome",
          "tts": "οὐ γὰρ ἐπαισχύνομαι",
          "mp3": ""
        },
        "explicacao": "γάρ (Strong G1063) é pós-positiva: nunca abre a frase, vem depois da primeira palavra ou expressão, e introduz fundamento, explicação ou prova do que foi dito: pois, porque, com efeito. Romanos 1.16: Οὐ γὰρ ἐπαισχύνομαι τὸ εὐαγγέλιον, δύναμις γὰρ θεοῦ ἐστιν εἰς σωτηρίαν, pois não me envergonho do evangelho, porque é poder de Deus para salvação. Os dois γάρ encadeiam a argumentação. Nem todo γάρ é causal forte; pode ser explicativo ou de transição fundamentada. Na análise do discurso, marque a que afirmação anterior cada γάρ se liga."
      },
      {
        "id": "conjuncao-oun",
        "original": "παρακαλῶ οὖν ὑμᾶς, ἀδελφοί",
        "traducao": "A Conjunção οὖν, Portanto",
        "classe": "Discurso · Conjunção · G3767",
        "erasmiana": {
          "translit": "parakalô oûn hymâs, adelphoí",
          "som": "ου como u; υ como ü; οι como oi",
          "fala": "parakaló un imás",
          "tts": "παρακαλῶ οὖν ὑμᾶς",
          "mp3": ""
        },
        "koine": {
          "translit": "parakaló un imás, athelfí",
          "som": "ου soa u; υ soa [y]; φ fricativa [f]; οι soa [y]",
          "fala": "parakaló un imás",
          "tts": "παρακαλῶ οὖν ὑμᾶς",
          "mp3": ""
        },
        "explicacao": "οὖν (Strong G3767), também pós-positiva, marca inferência ou transição consequente: portanto, logo, pois então. Romanos 12.1: Παρακαλῶ οὖν ὑμᾶς, ἀδελφοί, rogo-vos, pois, irmãos, abrindo a aplicação depois da exposição dos capítulos anteriores. Em narrativa, οὖν pode ser mais leve, então, assim, retomando o fio. A força exata depende do gênero: em argumento, conclusão; em relato, sequência. Ao traduzir, não apague a conjunção: ela mostra onde o autor quer que o leitor sinta a consequência."
      },
      {
        "id": "conjuncoes-de-alla",
        "original": "μὴ μεθύσκεσθε οἴνῳ · ἀλλὰ πληροῦσθε ἐν πνεύματι",
        "traducao": "δέ e ἀλλά: Continuidade e Contraste",
        "classe": "Discurso · Conjunções · G1161 · G235",
        "erasmiana": {
          "translit": "mḕ methýskesthe oínōi · allà plēroûsthe en pneúmati",
          "som": "η como ê longo; οι como oi; ευ como eu",
          "fala": "alá plirústhe en pnévmati",
          "tts": "ἀλλὰ πληροῦσθε ἐν πνεύματι",
          "mp3": ""
        },
        "koine": {
          "translit": "mi methískesthe íno · alá plirústhe en pnévmati",
          "som": "η soa i; θ fricativa; οι soa [y]; ευ soa ev",
          "fala": "alá plirústhe en pnévmati",
          "tts": "ἀλλὰ πληροῦσθε ἐν πνεύματι",
          "mp3": ""
        },
        "explicacao": "δέ (Strong G1161) é a conjunção leve de continuidade e desenvolvimento: e, ora, mas, por sua vez; marca novo passo sem romper o fio. ἀλλά (Strong G235) é adversativa mais forte: mas, pelo contrário, antes. Efésios 5.18: μὴ μεθύσκεσθε οἴνῳ, ἐν ᾧ ἐστιν ἀσωτία, ἀλλὰ πληροῦσθε ἐν πνεύματι, não vos embriagueis com vinho, no qual há dissolução, mas enchei-vos no Espírito. O contraste não está só nas palavras vinho e Espírito; ἀλλά o sinaliza. Em análise, δέ costuma abrir nova unidade ou mudar o foco; ἀλλά corrige ou opõe."
      }
    ]
  },
  {
    "id": "licao-7-1",
    "menuNome": "7.1 Aparato Crítico do Nestle-Aland 28 (Siglas, Papiros, Unciais e Variantes)",
    "grupo": "Nível 4 · Avançado / Fluente",
    "nivel": "Nível 4 · Avançado / Fluente (Sintaxe Exegética, NA28, LXX e Unciais)",
    "modulo": "Módulo 7 · NA28, Septuaginta e Unciais",
    "tag": "Nível 4 · Módulo 7 · Lição 7.1",
    "titulo": "Aparato Crítico do Nestle-Aland 28 (Siglas, Papiros, Unciais e Variantes)",
    "descricao": "Como ler a página e o aparato do NA28: testemunhas, siglas, símbolos críticos, critérios de avaliação e uma variante clássica, sem reproduzir o aparato. Clique em Ouvir ou abra a linha para estudar.",
    "itens": [
      {
        "id": "pagina-na28",
        "original": "NA28 · texto · margem · aparato",
        "traducao": "A Página do Nestle-Aland 28",
        "classe": "Crítica textual · NA28",
        "erasmiana": {
          "translit": "Novum Testamentum Graece",
          "som": "nome latino da edição",
          "fala": "ene a vinte e oito",
          "tts": "NA28",
          "mp3": ""
        },
        "koine": {
          "translit": "Novum Testamentum Graece",
          "som": "nome latino da edição",
          "fala": "ene a vinte e oito",
          "tts": "NA28",
          "mp3": ""
        },
        "explicacao": "A página do Novum Testamentum Graece, na edição Nestle-Aland 28, tem três zonas: no topo, o texto grego reconstruído pelos editores, com sinais críticos; nas margens, referências paralelas e citações; no rodapé, o aparato crítico, que registra variantes e as testemunhas que as apoiam. Este cartão ensina a ler a página; não reproduz o aparato, que é obra protegida. Os sinais no texto avisam onde há variante registrada embaixo: substituição de palavra, omissão, inserção ou dúvida. O aluno deve saber descer do sinal para a nota e voltar ao texto sem confundir leitura adotada com variante."
      },
      {
        "id": "testemunhas-textuais",
        "original": "𝔓52 · 𝔓46 · 𝔓66 · 𝔓75 · א · B · A · C · D",
        "traducao": "Papiros, Unciais e Minúsculos",
        "classe": "Crítica textual · Testemunhas",
        "erasmiana": {
          "translit": "papyri · unciales · minusculi",
          "som": "nomes das classes de manuscritos",
          "fala": "papiro cinquenta e dois",
          "tts": "𝔓52",
          "mp3": ""
        },
        "koine": {
          "translit": "papyri · unciales · minusculi",
          "som": "nomes das classes de manuscritos",
          "fala": "papiro cinquenta e dois",
          "tts": "𝔓52",
          "mp3": ""
        },
        "explicacao": "As testemunhas gregas se agrupam por material e escrita. Papiros, citados com 𝔓 e número: 𝔓52, fragmento de João do século II; 𝔓46, cartas de Paulo, por volta do ano 200; 𝔓66 e 𝔓75, evangelhos, séculos II a III. Unciais, em pergaminho e letras maiúsculas, citados por letra: א Sinaítico e B Vaticano, século IV; A Alexandrino e C Efraimita, século V; D Bezae, séculos V a VI, com texto mais livre em evangelhos e Atos. Minúsculos, em escrita cursiva minúscula, citados por número arábico, como 33 e 1739, em geral medievais, mas alguns guardam texto antigo. Data e qualidade pesam juntas: manuscrito antigo não vence automaticamente, nem maioria tardia decide sozinha."
      },
      {
        "id": "siglas-versoes-pais",
        "original": "lat · sy · co · Orig · Chr · txt",
        "traducao": "Siglas de Versões e Pais da Igreja",
        "classe": "Crítica textual · Siglas",
        "erasmiana": {
          "translit": "lat · sy · co · Orig · Chr · txt",
          "som": "siglas latinas do aparato",
          "fala": "texto",
          "tts": "txt",
          "mp3": ""
        },
        "koine": {
          "translit": "lat · sy · co · Orig · Chr · txt",
          "som": "siglas latinas do aparato",
          "fala": "texto",
          "tts": "txt",
          "mp3": ""
        },
        "explicacao": "Além dos manuscritos gregos, o aparato cita versões antigas e pais da igreja, que testemunham o texto que circulava em seu tempo e lugar. lat: tradição latina antiga e Vulgata; sy: versões siríacas; co: versões coptas. Orig: Orígenes; Chr: João Crisóstomo, citados quando a citação deles permite reconstruir a leitura que conheciam. txt indica a leitura adotada no texto principal da edição, contra as variantes da nota. Versão antiga pode confirmar uma leitura grega, mas tradução nem sempre distingue detalhes como artigo ou ordem de palavras; por isso o peso dela é avaliado caso a caso."
      },
      {
        "id": "simbolos-criticos",
        "original": "⌜ ⌝ · ⸂ ⸃ · ⸋ · [ ]",
        "traducao": "Símbolos Críticos no Texto",
        "classe": "Crítica textual · Sinais",
        "erasmiana": {
          "translit": "signa critica",
          "som": "sinais da edição crítica",
          "fala": "sinais críticos",
          "tts": "NA28",
          "mp3": ""
        },
        "koine": {
          "translit": "signa critica",
          "som": "sinais da edição crítica",
          "fala": "sinais críticos",
          "tts": "NA28",
          "mp3": ""
        },
        "explicacao": "Os sinais no texto do NA28 apontam para o aparato. ⌜ marca o início de uma variante de uma palavra, cujo fim se entende pelo contexto; ⌜ ⌝ delimita a palavra afetada quando necessário. ⸂ ⸃ delimita uma variante de várias palavras. ⸋ indica omissão: testemunhas importantes não trazem a palavra ou trecho seguinte marcado. Colchetes [ ] em torno de palavra ou trecho indicam dúvida editorial: os editores mantêm no texto, mas com incerteza declarada. Aprender os sinais é aprender onde a edição está segura e onde ela pede julgamento do leitor."
      },
      {
        "id": "criterios-critica-textual",
        "original": "lectio difficilior · lectio brevior",
        "traducao": "Critérios Internos e Externos",
        "classe": "Crítica textual · Critérios",
        "erasmiana": {
          "translit": "léctio difficílior · léctio brévior",
          "som": "latim: leitura mais difícil, leitura mais breve",
          "fala": "léctio difficílior",
          "tts": "lectio difficilior",
          "mp3": ""
        },
        "koine": {
          "translit": "léctio difficílior · léctio brévior",
          "som": "latim: leitura mais difícil, leitura mais breve",
          "fala": "léctio difficílior",
          "tts": "lectio difficilior",
          "mp3": ""
        },
        "explicacao": "A crítica textual pesa evidência externa, idade, distribuição geográfica e qualidade das testemunhas, e evidência interna, o que o autor provavelmente escreveu e o que copistas provavelmente alteraram. Dois princípios internos clássicos: lectio difficilior, a leitura mais difícil tende a ser original, porque copistas suavizam; lectio brevior, a leitura mais breve tende a ser original, porque copistas expandem e harmonizam. São tendências, não leis: leitura difícil pode ser erro de cópia, e leitura breve pode ser omissão acidental por salto de linha. O critério final é qual leitura explica melhor o surgimento das outras."
      },
      {
        "id": "variante-romanos-5-1",
        "original": "ἔχωμεν × ἔχομεν",
        "traducao": "Variante Clássica: Romanos 5.1",
        "classe": "Crítica textual · Variante · G2192",
        "erasmiana": {
          "translit": "échōmen × échomen",
          "som": "ω longo contra ο breve: uma letra",
          "fala": "échomen",
          "tts": "ἔχωμεν",
          "mp3": ""
        },
        "koine": {
          "translit": "échomen × échomen",
          "som": "na Koiné, ω e ο já soam ambos o",
          "fala": "échomen",
          "tts": "ἔχωμεν",
          "mp3": ""
        },
        "explicacao": "Romanos 5.1 difere por uma letra: ἔχωμεν, com ômega, subjuntivo hortatório, tenhamos paz com Deus; ou ἔχομεν, com ômicron, indicativo, temos paz com Deus. Na Koiné, ω e ο já soavam o mesmo, o que explica a troca na cópia e na audição. De forma geral e honesta, sem reproduzir o aparato: testemunhas antigas e importantes se dividem, com apoio antigo dos dois lados, e as edições modernas também se dividem na escolha. O sentido muda o tom: declaração de posse ou exortação a viver a paz. O aluno deve declarar a variante ao pregar ou traduzir o versículo, em vez de esconder a decisão."
      }
    ]
  },
  {
    "id": "licao-7-2",
    "menuNome": "7.2 O Grego da Septuaginta (LXX) e Semitismos no Novo Testamento",
    "grupo": "Nível 4 · Avançado / Fluente",
    "nivel": "Nível 4 · Avançado / Fluente (Sintaxe Exegética, NA28, LXX e Unciais)",
    "modulo": "Módulo 7 · NA28, Septuaginta e Unciais",
    "tag": "Nível 4 · Módulo 7 · Lição 7.2",
    "titulo": "O Grego da Septuaginta (LXX) e Semitismos no Novo Testamento",
    "descricao": "A Septuaginta e sua influência no Novo Testamento: equivalências vocabulares, κύριος pelo Nome divino, semitismos e leitura comparativa de Gênesis 1.1. Clique em Ouvir ou abra a linha para estudar.",
    "itens": [
      {
        "id": "o-que-e-septuaginta",
        "original": "ἡ μετάφρασις τῶν Ἑβδομήκοντα",
        "traducao": "O que é a Septuaginta",
        "classe": "LXX · História",
        "erasmiana": {
          "translit": "hē metáphrasis tôn Hebdomḗkonta",
          "som": "η como ê longo; θ aspirado",
          "fala": "Evdomíkonta",
          "tts": "Ἑβδομήκοντα",
          "mp3": ""
        },
        "koine": {
          "translit": "i metáfrasis ton Evdomíkonta",
          "som": "η soa i; β soa v; θ e φ fricativas",
          "fala": "Evdomíkonta",
          "tts": "Ἑβδομήκοντα",
          "mp3": ""
        },
        "explicacao": "Septuaginta, LXX, é a tradução grega das Escrituras hebraicas feita em Alexandria entre os séculos III e II antes de Cristo, começando pela Torá e seguindo pelos demais livros, com revisões posteriores. O nome vem da tradição dos setenta tradutores. Para o Novo Testamento, ela é decisiva: os autores citam muitas vezes a forma grega, e o vocabulário teológico deles, νόμος, δικαιοσύνη, δόξα, κύριος, foi moldado por esse grego de tradução. Nem todo livro da LXX traduz o mesmo texto hebraico que hoje chamamos massorético; em alguns, ela testemunha uma forma hebraica anterior ou diferente."
      },
      {
        "id": "equivalencias-lxx",
        "original": "תּוֹרָה → νόμος · חֶסֶד → ἔλεος",
        "traducao": "Equivalências Hebraico, LXX e NT",
        "classe": "LXX · Vocabulário · G3551 · G1656",
        "erasmiana": {
          "translit": "nómos · éleos · dikaiosýnē · dóxa · eirḗnē",
          "som": "η como ê longo; ει como ei",
          "fala": "nómos",
          "tts": "νόμος",
          "mp3": ""
        },
        "koine": {
          "translit": "nómos · éleos · dikeosíni · thóxa · iríni",
          "som": "η soa i; ει soa i; δ e χ fricativas",
          "fala": "nómos",
          "tts": "νόμος",
          "mp3": ""
        },
        "explicacao": "Equivalências que o aluno precisa reconhecer: תּוֹרָה, Torá, instrução e lei, vira νόμος (Strong G3551); חֶסֶד, amor leal e misericórdia da aliança, vira muitas vezes ἔλεος (G1656), misericórdia, e em alguns contextos χάρις, graça, conforme o tradutor e o livro; צְדָקָה, justiça e retidão, vira δικαιοσύνη (G1343); כָּבוֹד, glória e peso, vira δόξα (G1391); שָׁלוֹם, paz e inteireza, vira εἰρήνη (G1515). A equivalência não é identidade perfeita: cada palavra grega traz seu campo próprio, e o Novo Testamento herda esse campo já carregado pelo uso na LXX."
      },
      {
        "id": "kyrios-tetragrama",
        "original": "κύριος · τὸ ὄνομα κυρίου",
        "traducao": "κύριος pelo Nome Divino",
        "classe": "LXX · NT · G2962",
        "erasmiana": {
          "translit": "kýrios · tò ónoma kyríou",
          "som": "υ como ü; ου como u",
          "fala": "kírios",
          "tts": "κύριος",
          "mp3": ""
        },
        "koine": {
          "translit": "kírios · to ónoma kiríu",
          "som": "υ soa [y]; ου soa u",
          "fala": "kírios",
          "tts": "κύριος",
          "mp3": ""
        },
        "explicacao": "Na Septuaginta, o Tetragrama, o Nome divino de quatro consoantes, é vertido regularmente por κύριος, Senhor (Strong G2962), seguindo a reverência de não pronunciar o Nome; este curso não afirma uma pronúncia original do Tetragrama. Assim, textos do Antigo Testamento sobre o Senhor passam ao Novo Testamento com κύριος, e o título é aplicado a Jesus. Exemplo: Joel 2.32 na numeração das traduções gregas e portuguesas, Joel 3.5 na numeração hebraica, citado em Romanos 10.13: πᾶς γὰρ ὃς ἂν ἐπικαλέσηται τὸ ὄνομα κυρίου σωθήσεται, todo aquele que invocar o nome do Senhor será salvo. A força exegética está na transferência do título."
      },
      {
        "id": "semitismos-nt",
        "original": "ἐγένετο δὲ · ἐν τῷ + infinitivo",
        "traducao": "Semitismos Sintáticos no NT",
        "classe": "LXX · Sintaxe · G1096",
        "erasmiana": {
          "translit": "egéneto dé · en tôi + infinitivo",
          "som": "αι e ει como ditongos da escola",
          "fala": "egéneto thé en tes iméres ekínes",
          "tts": "ἐγένετο δὲ ἐν ταῖς ἡμέραις ἐκείναις",
          "mp3": ""
        },
        "koine": {
          "translit": "egéneto thé · en to + infinitivo",
          "som": "δ fricativa [ð]; ω soa o",
          "fala": "egéneto thé en tes iméres ekínes",
          "tts": "ἐγένετο δὲ ἐν ταῖς ἡμέραις ἐκείναις",
          "mp3": ""
        },
        "explicacao": "Semitismo é construção grega calcada do hebraico ou aramaico. Lucas abre cenas com ἐγένετο δέ, e aconteceu, calco de וַיְהִי: Lucas 2.1, Ἐγένετο δὲ ἐν ταῖς ἡμέραις ἐκείναις, aconteceu naqueles dias; Lucas 1.5 tem a mesma abertura. ἐν τῷ + infinitivo, ao fazer, quando, calca בְּ + infinitivo construto hebraico. Pronome resumptivo após relativo: Marcos 7.25, ἧς εἶχεν τὸ θυγάτριον αὐτῆς πνεῦμα ἀκάθαρτον, cuja filhinha tinha espírito impuro, com αὐτῆς repetindo a referência, como o hebraico costuma fazer. Reconhecer o calco evita forçar o grego a soar como grego clássico onde ele soa como Escritura traduzida."
      },
      {
        "id": "genesis-1-1-lxx",
        "original": "ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν",
        "traducao": "Gênesis 1.1 na Septuaginta",
        "classe": "LXX · Leitura · G746 · G2316",
        "erasmiana": {
          "translit": "en archêi epoíēsen ho theòs tòn ouranòn kaì tḕn gên",
          "som": "η como ê longo; οι como oi; αι como ai",
          "fala": "en archí epíisen o theós",
          "tts": "ἐν ἀρχῇ ἐποίησεν ὁ θεός",
          "mp3": ""
        },
        "koine": {
          "translit": "en archí epíisen o theós ton uranón ke tin yi",
          "som": "η soa i; οι soa [y]; χ e θ fricativas; γ antes de η soa [ʝ]",
          "fala": "en archí epíisen o theós",
          "tts": "ἐν ἀρχῇ ἐποίησεν ὁ θεός",
          "mp3": ""
        },
        "explicacao": "Gênesis 1.1 na Septuaginta, em minúsculas politônicas: ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν, no princípio Deus fez o céu e a terra. Compare João 1.1: Ἐν ἀρχῇ ἦν ὁ λόγος, no princípio era o Verbo. João toma o ἐν ἀρχῇ da LXX e troca o verbo: ἐποίησεν, fez, ação na criação, por ἦν, era, existência anterior. A leitura comparativa mostra como o Novo Testamento argumenta com as palavras da LXX. Em manuscrito antigo, o mesmo texto apareceria em unciais contínuas, ilustração da lição 7.3, sem acentos nem espaços."
      }
    ]
  },
  {
    "id": "licao-7-3",
    "menuNome": "7.3 Leitura Fluente de Manuscritos Unciais (Scriptio Continua sem Espaços)",
    "grupo": "Nível 4 · Avançado / Fluente",
    "nivel": "Nível 4 · Avançado / Fluente (Sintaxe Exegética, NA28, LXX e Unciais)",
    "modulo": "Módulo 7 · NA28, Septuaginta e Unciais",
    "tag": "Nível 4 · Módulo 7 · Lição 7.3",
    "titulo": "Leitura Fluente de Manuscritos Unciais (Scriptio Continua sem Espaços)",
    "descricao": "Leitura de texto uncial sem espaços, sem acentos e com os nomina sacra, em três textos reais, e o protocolo de exegese que conclui o curso. Clique em Ouvir ou abra a linha para estudar.",
    "itens": [
      {
        "id": "scriptio-continua-nomina-sacra",
        "original": "ΘΣ · ΚΣ · ΙΣ · ΧΣ · ΠΝΑ",
        "traducao": "Scriptio Continua e Nomina Sacra",
        "classe": "Unciais · Manuscritos",
        "erasmiana": {
          "translit": "theós · kýrios · Iēsoûs · Christós · pneûma",
          "som": "formas plenas dos nomina sacra",
          "fala": "theós",
          "tts": "θεός",
          "mp3": ""
        },
        "koine": {
          "translit": "theós · kírios · Iisús · Christós · pnévma",
          "som": "θ, χ fricativas; υ soa [y]; ευ soa ev",
          "fala": "theós",
          "tts": "θεός",
          "mp3": ""
        },
        "explicacao": "Os manuscritos antigos do Novo Testamento foram escritos em letras maiúsculas unciais, sem espaços entre palavras, scriptio continua, sem acentos nem espíritos, e com pontuação mínima. Certos nomes sagrados, nomina sacra, eram abreviados por contração, primeira e última letras, com uma linha sobre a abreviatura: ΘΣ por θεός, Deus; ΚΣ por κύριος, Senhor; ΙΣ por Ἰησοῦς, Jesus; ΧΣ por Χριστός, Cristo; ΠΝΑ por πνεῦμα, Espírito, com formas conforme o caso, como ΘΝ, ΘΥ, ΥΝ. Ler uncial é segmentar: reconhecer terminações, artigos e nomina sacra até as palavras emergirem do contínuo."
      },
      {
        "id": "uncial-joao-1-1",
        "original": "ΕΝΑΡΧΗΗΝΟΛΟΓΟΣΚΑΙΟΛΟΓΟΣΗΝΠΡΟΣΤΟΝΘΝΚΑΙΘΣΗΝΟΛΟΓΟΣ",
        "traducao": "Leitura Uncial: João 1.1",
        "classe": "Unciais · Leitura · G3056 · G2316",
        "erasmiana": {
          "translit": "En archêi ên ho lógos",
          "som": "transliteração do texto segmentado",
          "fala": "en archí in o lógos",
          "tts": "Ἐν ἀρχῇ ἦν ὁ λόγος",
          "mp3": ""
        },
        "koine": {
          "translit": "En archí in o lógos",
          "som": "η soa i; χ fricativa [x]",
          "fala": "en archí in o lógos",
          "tts": "Ἐν ἀρχῇ ἦν ὁ λόγος",
          "mp3": ""
        },
        "explicacao": "Segmente o contínuo: ΕΝ ΑΡΧΗ ΗΝ Ο ΛΟΓΟΣ ΚΑΙ Ο ΛΟΓΟΣ ΗΝ ΠΡΟΣ ΤΟΝ ΘΝ ΚΑΙ ΘΣ ΗΝ Ο ΛΟΓΟΣ. Normalizado: Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος, João 1.1. Os nomina sacra são ΘΝ, acusativo θεόν, e ΘΣ, nominativo θεός: a última letra da contração mostra o caso. Sem acentos, ΗΝ pode ser ἦν, era, e o contexto decide. Exercício: leia em voz alta primeiro segmentando com o dedo, depois corrido."
      },
      {
        "id": "uncial-joao-3-16",
        "original": "ΟΥΤΩΣΓΑΡΗΓΑΠΗΣΕΝΟΘΣΤΟΝΚΟΣΜΟΝΩΣΤΕΤΟΝΥΝΤΟΝΜΟΝΟΓΕΝΗΕΔΩΚΕΝΙΝΑΠΑΣΟΠΙΣΤΕΥΩΝΕΙΣΑΥΤΟΝΜΗΑΠΟΛΗΤΑΙΑΛΛΕΧΗΖΩΗΝΑΙΩΝΙΟΝ",
        "traducao": "Leitura Uncial: João 3.16",
        "classe": "Unciais · Leitura · G5207 · G26",
        "erasmiana": {
          "translit": "Hoútōs gàr ēgápēsen ho theòs tòn kósmon",
          "som": "transliteração do texto segmentado",
          "fala": "útos gar igápisen o theós",
          "tts": "Οὕτως γὰρ ἠγάπησεν ὁ θεός",
          "mp3": ""
        },
        "koine": {
          "translit": "Útos gar igápisen o theós ton kósmon",
          "som": "η soa i; θ fricativa; ω soa o",
          "fala": "útos gar igápisen o theós",
          "tts": "Οὕτως γὰρ ἠγάπησεν ὁ θεός",
          "mp3": ""
        },
        "explicacao": "Segmente: ΟΥΤΩΣ ΓΑΡ ΗΓΑΠΗΣΕΝ Ο ΘΣ ΤΟΝ ΚΟΣΜΟΝ ΩΣΤΕ ΤΟΝ ΥΝ ΤΟΝ ΜΟΝΟΓΕΝΗ ΕΔΩΚΕΝ ΙΝΑ ΠΑΣ Ο ΠΙΣΤΕΥΩΝ ΕΙΣ ΑΥΤΟΝ ΜΗ ΑΠΟΛΗΤΑΙ ΑΛΛ ΕΧΗ ΖΩΗΝ ΑΙΩΝΙΟΝ. Normalizado: Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον, ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται ἀλλὰ ἔχῃ ζωὴν αἰώνιον, João 3.16. Nomina sacra: ΘΣ, θεός, e ΥΝ, υἱόν, Filho no acusativo. Note ΑΛΛ por ἀλλά antes de vogal, elisão também sem apóstrofo no contínuo."
      },
      {
        "id": "uncial-romanos-1-16",
        "original": "ΟΥΓΑΡΕΠΑΙΣΧΥΝΟΜΑΙΤΟΕΥΑΓΓΕΛΙΟΝΔΥΝΑΜΙΣΓΑΡΘΥΕΣΤΙΝΕΙΣΣΩΤΗΡΙΑΝΠΑΝΤΙΤΩΠΙΣΤΕΥΟΝΤΙΙΟΥΔΑΙΩΤΕΠΡΩΤΟΝΚΑΙΕΛΛΗΝΙ",
        "traducao": "Leitura Uncial: Romanos 1.16",
        "classe": "Unciais · Leitura · G2098 · G1411",
        "erasmiana": {
          "translit": "Ou gàr epaischýnomai tò euangélion",
          "som": "transliteração do texto segmentado",
          "fala": "u gar epeschínome to evangélion",
          "tts": "Οὐ γὰρ ἐπαισχύνομαι τὸ εὐαγγέλιον",
          "mp3": ""
        },
        "koine": {
          "translit": "U gar epeschínome to evangélion",
          "som": "αι soa e; ευ soa ev; χ fricativa [x]",
          "fala": "u gar epeschínome to evangélion",
          "tts": "Οὐ γὰρ ἐπαισχύνομαι τὸ εὐαγγέλιον",
          "mp3": ""
        },
        "explicacao": "Segmente: ΟΥ ΓΑΡ ΕΠΑΙΣΧΥΝΟΜΑΙ ΤΟ ΕΥΑΓΓΕΛΙΟΝ ΔΥΝΑΜΙΣ ΓΑΡ ΘΥ ΕΣΤΙΝ ΕΙΣ ΣΩΤΗΡΙΑΝ ΠΑΝΤΙ ΤΩ ΠΙΣΤΕΥΟΝΤΙ ΙΟΥΔΑΙΩ ΤΕ ΠΡΩΤΟΝ ΚΑΙ ΕΛΛΗΝΙ. Normalizado: Οὐ γὰρ ἐπαισχύνομαι τὸ εὐαγγέλιον, δύναμις γὰρ θεοῦ ἐστιν εἰς σωτηρίαν παντὶ τῷ πιστεύοντι, Ἰουδαίῳ τε πρῶτον καὶ Ἕλληνι, Romanos 1.16. O nomen sacrum é ΘΥ, genitivo θεοῦ, de Deus. Os dois ΓΑΡ, γάρ, mostram a argumentação mesmo sem pontuação: fundamento sobre fundamento. Leia corrido depois de segmentar, mantendo as pausas onde γάρ pede respiro lógico."
      },
      {
        "id": "protocolo-exegese",
        "original": "γάρ · οὖν · δέ → sintaxe → aparato → LXX",
        "traducao": "Protocolo de Exegese Independente",
        "classe": "Conclusão · Método",
        "erasmiana": {
          "translit": "gár · oûn · dé",
          "som": "conjunções que delimitam o discurso",
          "fala": "gar",
          "tts": "γάρ",
          "mp3": ""
        },
        "koine": {
          "translit": "gar · un · thé",
          "som": "δ fricativa [ð]",
          "fala": "gar",
          "tts": "γάρ",
          "mp3": ""
        },
        "explicacao": "Conclusão do curso: um protocolo de quatro passos para qualquer perícope. Primeiro, delimite a unidade pelas conjunções do discurso, γάρ que fundamenta, οὖν que conclui, δέ que avança ou muda o foco. Segundo, analise a sintaxe: casos e suas funções, particípios e sua relação com o verbo principal, aspecto verbal sem forçar tempo cronológico. Terceiro, cheque o aparato crítico: há variante que muda o sentido, como Romanos 5.1? Declare a decisão. Quarto, verifique o pano de fundo da Septuaginta: citação, equivalência vocabular, semitismo. Só então traduza com comentário, mostrando onde a gramática decide, onde ela permite duas leituras e onde o contexto inclina a balança."
      }
    ]
  }
];
