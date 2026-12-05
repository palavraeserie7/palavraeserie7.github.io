/* CONTEÚDO DA ÁREA LÍNGUAS ORIGINAIS
   Para ampliar: copie uma linha, cole logo abaixo e troque os textos.
   Separe as linhas com vírgula. */
const SECOES = [
  { id: "alfabeto-grego", titulo: "Alfabeto grego", lingua: "grego", pasta: "alfabeto", itens: [
    {"original": "Α α", "nome": "alfa", "fala": "άλφα", "transliteracao": "a", "som": "a de casa", "audio": "alfa"},
    {"original": "Β β", "nome": "beta", "fala": "βήτα", "transliteracao": "b", "som": "b de bola", "audio": "beta"},
    {"original": "Γ γ", "nome": "gama", "fala": "γάμμα", "transliteracao": "g", "som": "g de gato", "audio": "gama"},
    {"original": "Δ δ", "nome": "delta", "fala": "δέλτα", "transliteracao": "d", "som": "d de dado", "audio": "delta"},
    {"original": "Ε ε", "nome": "épsilon", "fala": "έψιλον", "transliteracao": "e", "som": "e breve", "audio": "epsilon"},
    {"original": "Ζ ζ", "nome": "zeta", "fala": "ζήτα", "transliteracao": "z", "som": "dz", "audio": "zeta"},
    {"original": "Η η", "nome": "eta", "fala": "ήτα", "transliteracao": "ē", "som": "é longo", "audio": "eta"},
    {"original": "Θ θ", "nome": "theta", "fala": "θήτα", "transliteracao": "th", "som": "th do inglês “think”", "audio": "theta"},
    {"original": "Ι ι", "nome": "iota", "fala": "ιώτα", "transliteracao": "i", "som": "i de vida", "audio": "iota"},
    {"original": "Κ κ", "nome": "kapa", "fala": "κάππα", "transliteracao": "k", "som": "c de casa", "audio": "kapa"},
    {"original": "Λ λ", "nome": "lambda", "fala": "λάμδα", "transliteracao": "l", "som": "l de lua", "audio": "lambda"},
    {"original": "Μ μ", "nome": "mi", "fala": "μι", "transliteracao": "m", "som": "m de mão", "audio": "mi"},
    {"original": "Ν ν", "nome": "ni", "fala": "νι", "transliteracao": "n", "som": "n de nave", "audio": "ni"},
    {"original": "Ξ ξ", "nome": "csi", "fala": "ξι", "transliteracao": "x", "som": "cs, como em “táxi”", "audio": "csi"},
    {"original": "Ο ο", "nome": "ômicron", "fala": "όμικρον", "transliteracao": "o", "som": "o breve", "audio": "omicron"},
    {"original": "Π π", "nome": "pi", "fala": "πι", "transliteracao": "p", "som": "p de pai", "audio": "pi"},
    {"original": "Ρ ρ", "nome": "rô", "fala": "ρο", "transliteracao": "r", "som": "r vibrante, como em “caro”", "audio": "ro"},
    {"original": "Σ σ ς", "nome": "sigma", "fala": "σίγμα", "transliteracao": "s", "som": "s de sapo (ς no fim da palavra)", "audio": "sigma"},
    {"original": "Τ τ", "nome": "tau", "fala": "ταυ", "transliteracao": "t", "som": "t de teto", "audio": "tau"},
    {"original": "Υ υ", "nome": "úpsilon", "fala": "ύψιλον", "transliteracao": "y, u", "som": "u francês (biquinho e som de i)", "audio": "upsilon"},
    {"original": "Φ φ", "nome": "fi", "fala": "φι", "transliteracao": "ph", "som": "f de faca", "audio": "fi"},
    {"original": "Χ χ", "nome": "qui", "fala": "χι", "transliteracao": "ch", "som": "r aspirado, como no alemão “Bach”", "audio": "qui"},
    {"original": "Ψ ψ", "nome": "psi", "fala": "ψι", "transliteracao": "ps", "som": "ps", "audio": "psi"},
    {"original": "Ω ω", "nome": "ômega", "fala": "ωμέγα", "transliteracao": "ō", "som": "ó longo", "audio": "omega"}
  ] },
  { id: "alfabeto-hebraico", titulo: "Alfabeto hebraico", lingua: "hebraico", pasta: "alfabeto", itens: [
    {"original": "א", "nome": "álef", "fala": "אָלֶף", "transliteracao": "ʾ", "som": "sem som próprio; apoia a vogal", "audio": "alef"},
    {"original": "ב", "nome": "bet", "fala": "בֵּית", "transliteracao": "b, v", "som": "b (com ponto) ou v", "audio": "bet"},
    {"original": "ג", "nome": "guímel", "fala": "גִּימֶל", "transliteracao": "g", "som": "g de gato", "audio": "guimel"},
    {"original": "ד", "nome": "dálet", "fala": "דָּלֶת", "transliteracao": "d", "som": "d de dado", "audio": "dalet"},
    {"original": "ה", "nome": "hê", "fala": "הֵא", "transliteracao": "h", "som": "h aspirado", "audio": "he"},
    {"original": "ו", "nome": "vav", "fala": "וָו", "transliteracao": "v, w", "som": "v; também marca as vogais o e u", "audio": "vav"},
    {"original": "ז", "nome": "záin", "fala": "זַיִן", "transliteracao": "z", "som": "z de zebra", "audio": "zain"},
    {"original": "ח", "nome": "het", "fala": "חֵית", "transliteracao": "ḥ", "som": "r aspirado forte", "audio": "het"},
    {"original": "ט", "nome": "tet", "fala": "טֵית", "transliteracao": "ṭ", "som": "t", "audio": "tet"},
    {"original": "י", "nome": "iod", "fala": "יוֹד", "transliteracao": "y", "som": "i de “iate”", "audio": "iod"},
    {"original": "כ ך", "nome": "kaf", "fala": "כַּף", "transliteracao": "k, kh", "som": "c de casa (com ponto) ou r aspirado", "audio": "kaf"},
    {"original": "ל", "nome": "lámed", "fala": "לָמֶד", "transliteracao": "l", "som": "l de lua", "audio": "lamed"},
    {"original": "מ ם", "nome": "mem", "fala": "מֵם", "transliteracao": "m", "som": "m de mão", "audio": "mem"},
    {"original": "נ ן", "nome": "nun", "fala": "נוּן", "transliteracao": "n", "som": "n de nave", "audio": "nun"},
    {"original": "ס", "nome": "sámeq", "fala": "סָמֶךְ", "transliteracao": "s", "som": "s de sapo", "audio": "sameq"},
    {"original": "ע", "nome": "áin", "fala": "עַיִן", "transliteracao": "ʿ", "som": "som gutural; hoje quase mudo", "audio": "ain"},
    {"original": "פ ף", "nome": "pê", "fala": "פֵּא", "transliteracao": "p, f", "som": "p (com ponto) ou f", "audio": "pe"},
    {"original": "צ ץ", "nome": "tsade", "fala": "צָדִי", "transliteracao": "ṣ", "som": "ts", "audio": "tsade"},
    {"original": "ק", "nome": "qof", "fala": "קוֹף", "transliteracao": "q", "som": "c gutural", "audio": "qof"},
    {"original": "ר", "nome": "resh", "fala": "רֵישׁ", "transliteracao": "r", "som": "r", "audio": "resh"},
    {"original": "ש", "nome": "shin / sin", "fala": "שִׁין", "transliteracao": "š, ś", "som": "ch de “chave” ou s", "audio": "shin"},
    {"original": "ת", "nome": "tav", "fala": "תָּו", "transliteracao": "t", "som": "t de teto", "audio": "tav"}
  ] },
  { id: "dicionario", titulo: "Dicionário", lingua: "", pasta: "dicionario", itens: [
    {"lingua": "grego", "original": "ἅγιος", "nome": "santo", "transliteracao": "hágios", "explicacao": "Separado, consagrado a Deus.", "referencias": "1 Pedro 1:16", "audio": "hagios"},
    {"lingua": "grego", "original": "ἁγιασμός", "nome": "santificação", "transliteracao": "hagiasmós", "explicacao": "Processo ou estado de consagração; santidade na vida.", "referencias": "1 Tessalonicenses 4:3", "audio": "hagiasmos"},
    {"lingua": "grego", "original": "χάρις", "nome": "graça", "transliteracao": "cháris", "explicacao": "Favor, bondade concedida.", "referencias": "Efésios 2:8", "audio": "charis"},
    {"lingua": "grego", "original": "πίστις", "nome": "fé", "transliteracao": "pístis", "explicacao": "Fé, confiança; conforme o contexto, fidelidade.", "referencias": "Hebreus 11:1", "audio": "pistis"},
    {"lingua": "grego", "original": "ἀγάπη", "nome": "amor", "transliteracao": "agápē", "explicacao": "Amor.", "referencias": "1 Coríntios 13:13", "audio": "agape"},
    {"lingua": "grego", "original": "σταυρός", "nome": "cruz", "transliteracao": "staurós", "explicacao": "Cruz; originalmente, estaca.", "referencias": "1 Coríntios 1:18", "audio": "stauros"},
    {"lingua": "hebraico", "original": "קָדוֹשׁ", "nome": "santo", "transliteracao": "qadosh", "explicacao": "Santo, separado.", "referencias": "Isaías 6:3", "audio": "qadosh"},
    {"lingua": "hebraico", "original": "חֶסֶד", "nome": "amor leal", "transliteracao": "ḥesed", "explicacao": "Bondade e lealdade, especialmente na aliança.", "referencias": "Salmos 136:1", "audio": "hesed"},
    {"lingua": "hebraico", "original": "שָׁלוֹם", "nome": "paz", "transliteracao": "shalom", "explicacao": "Paz, bem-estar, inteireza.", "referencias": "Números 6:26", "audio": "shalom"}
  ] },
  { id: "enciclopedia", titulo: "Enciclopédia de temas", lingua: "", pasta: "temas", itens: [
    {"lingua": "grego", "original": "ἁγιωσύνη", "nome": "Santidade", "transliteracao": "hagiōsýnē", "explicacao": "Na Bíblia, a santidade começa em Deus e se estende ao seu povo, chamado a viver separado para ele.", "referencias": "Levítico 19:2; 1 Pedro 1:15-16; 2 Coríntios 7:1", "audio": "santidade"},
    {"lingua": "grego", "original": "σταυρόω", "nome": "Crucificação", "transliteracao": "stauróō", "explicacao": "O verbo significa crucificar. Os evangelhos narram a crucificação de Jesus, e Paulo a coloca no centro da sua pregação.", "referencias": "João 19:17-18; 1 Coríntios 1:23; Gálatas 2:19-20", "audio": "crucificacao"}
  ] },
  { id: "nomes", titulo: "Nomes bíblicos", lingua: "", pasta: "nomes", itens: [
    {"lingua": "grego", "original": "Πέτρος", "nome": "Pedro", "transliteracao": "Pétros", "explicacao": "Nome ligado à palavra para pedra ou rocha.", "referencias": "João 1:42", "audio": "petros"},
    {"lingua": "grego", "original": "Ἰησοῦς", "nome": "Jesus", "transliteracao": "Iēsoûs", "explicacao": "Forma grega do nome hebraico Yeshua, ligado à ideia de que o Senhor salva.", "referencias": "Mateus 1:21", "audio": "iesous"},
    {"lingua": "hebraico", "original": "אַבְרָהָם", "nome": "Abraão", "transliteracao": "Avraham", "explicacao": "O texto relaciona o nome a “pai de uma multidão”.", "referencias": "Gênesis 17:5", "audio": "avraham"},
    {"lingua": "hebraico", "original": "מֹשֶׁה", "nome": "Moisés", "transliteracao": "Mosheh", "explicacao": "O texto relaciona o nome ao ato de tirar das águas.", "referencias": "Êxodo 2:10", "audio": "mosheh"}
  ] },
  { id: "livros", titulo: "Livros da Bíblia", lingua: "", pasta: "livros", itens: [
    {"lingua": "hebraico", "original": "בְּרֵאשִׁית", "nome": "Gênesis", "transliteracao": "Bereshit", "explicacao": "Título hebraico: “No princípio”.", "referencias": "Gênesis 1:1", "audio": "bereshit"},
    {"lingua": "hebraico", "original": "שְׁמוֹת", "nome": "Êxodo", "transliteracao": "Shemot", "explicacao": "Título hebraico: “Nomes”.", "referencias": "Êxodo 1:1", "audio": "shemot"},
    {"lingua": "grego", "original": "Κατὰ Ἰωάννην", "nome": "Evangelho de João", "transliteracao": "Katà Iōánnēn", "explicacao": "Título grego: “Segundo João”.", "referencias": "João 1:1", "audio": "joao"}
  ] }
];
