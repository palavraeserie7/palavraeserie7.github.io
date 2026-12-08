const MODULOS_ESTUDO = [
  {
    id: "mod-vocabulario",
    menuNome: "1. Vocabulário Chave",
    tag: "Aula 01 • Vocabulário",
    titulo: "Palavras Essenciais e Pronúncia Comparada",
    descricao: "Compare a leitura Sefardita simplificada com a pronúncia Tiberiana acadêmica. Clique em Ouvir ou abra a linha para ler a explicação.",
    itens: [
      {
        id: "kodesh",
        original: "קֹדֶשׁ",
        traducao: "Santidade",
        classe: "Substantivo Masculino",
        sefardita: { translit: "Kódesh", som: "KÓ-desh", tts: "קודש", mp3: "" },
        tiberiana: { translit: "Qōḏeš", som: "QÓ-dhesh", tts: "קודש", mp3: "" },
        explicacao: "No Tiberiano, o Qof (ק) sai do fundo da garganta e o Dalet sem dagesh (ד) vibra suavemente como o 'th' de 'this' em inglês."
      },
      {
        id: "kadosh",
        original: "קָדוֹשׁ",
        traducao: "Santo",
        classe: "Adjetivo",
        sefardita: { translit: "Kadósh", som: "ka-DÓSH", tts: "קדוש", mp3: "" },
        tiberiana: { translit: "Qāḏôš", som: "qā-DHÔSH", tts: "קדוש", mp3: "" },
        explicacao: "No Tiberiano, o Q sai do fundo da garganta, o 'a' (Qamats) é longo e arredondado (puxando para um 'ó' aberto) e o D é suavizado."
      },
      {
        id: "ahavah",
        original: "אַהֲבָה",
        traducao: "Amor",
        classe: "Substantivo Feminino",
        sefardita: { translit: "Ahavá", som: "a-ha-VÁ", tts: "אהבה", mp3: "" },
        tiberiana: { translit: "ʾAhăḇāh", som: "ʾa-ha-VĀ", tts: "אהבה", mp3: "" },
        explicacao: "No Tiberiano, começa com leve trava na garganta (Alef), o H do meio é bem soprado e o 'a' final é longo, sem som de H."
      },
      {
        id: "tzelav",
        original: "צְלָב",
        traducao: "Cruz",
        classe: "Substantivo (Pós-bíblico)",
        sefardita: { translit: "Tzeláv", som: "tze-LÁV", tts: "צלב", mp3: "" },
        tiberiana: { translit: "Ṣəlaḇ", som: "ṣə-LĀV", tts: "צלב", mp3: "" },
        explicacao: "No Tiberiano, o Tsade (צ) é enfático no céu da boca e o 'e' inicial (Sheva) é uma vogal neutra ultrabreve."
      },
      {
        id: "shalom",
        original: "שָׁלוֹם",
        traducao: "Paz / Inteireza",
        classe: "Substantivo Masculino",
        sefardita: { translit: "Shalóm", som: "sha-LÓM", tts: "שלום", mp3: "" },
        tiberiana: { translit: "Šālôm", som: "shā-LÔM", tts: "שלום", mp3: "" },
        explicacao: "Consoantes iguais nos dois sistemas, mas no Tiberiano o primeiro 'a' é mais arredondado e o 'o' final é fechado e prolongado."
      }
    ]
  },
  {
    id: "mod-consoantes",
    menuNome: "2. Consoantes & Guturais",
    tag: "Aula 02 • Fonética",
    titulo: "Consoantes e Diferenças de Articulação",
    descricao: "Domine o som individual das letras onde o Sefardita e o Tiberiano mais se diferenciam.",
    itens: [
      {
        id: "alef",
        original: "א",
        traducao: "Alef",
        classe: "1ª Letra • Gutural",
        sefardita: { translit: "Álef", som: "Silenciosa (assume a vogal)", tts: "אלף", mp3: "" },
        tiberiana: { translit: "ʾĀlep̄", som: "Oclusiva glotal (trava leve)", tts: "אלף", mp3: "" },
        explicacao: "Funciona como suporte para vogais; no Tiberiano marca uma breve interrupção na glote antes do som vocálico."
      },
      {
        id: "bet",
        original: "בּ / ב",
        traducao: "Bet / Vet",
        classe: "2ª Letra • Begadkefat",
        sefardita: { translit: "Bet / Vet", som: "B (com ponto) / V (sem ponto)", tts: "בית", mp3: "" },
        tiberiana: { translit: "Bêt / Ḇêt", som: "B / V bilabial", tts: "בית", mp3: "" },
        explicacao: "Com ponto (daguesh) tem som de B; sem ponto tem som de V."
      },
      {
        id: "guimel",
        original: "גּ / ג",
        traducao: "Guimel",
        classe: "3ª Letra • Begadkefat",
        sefardita: { translit: "Guímel", som: "G em ambos", tts: "גימל", mp3: "" },
        tiberiana: { translit: "Gîmel / Ḡîmel", som: "G / GH gutural", tts: "גימל", mp3: "" },
        explicacao: "No Sefardita o som é sempre G (gato); no Tiberiano sem ponto é um R gargarejado."
      },
      {
        id: "dalet",
        original: "דּ / ד",
        traducao: "Dalet",
        classe: "4ª Letra • Begadkefat",
        sefardita: { translit: "Dálet", som: "D em ambos", tts: "דלת", mp3: "" },
        tiberiana: { translit: "Dālet / Ḏālet", som: "D / TH como em 'this'", tts: "דלת", mp3: "" },
        explicacao: "No Sefardita é sempre D; no Tiberiano sem ponto vibra a língua entre os dentes."
      },
      {
        id: "he",
        original: "ה",
        traducao: "He",
        classe: "5ª Letra • Gutural",
        sefardita: { translit: "Hê", som: "R suave / mudo no fim", tts: "הא", mp3: "" },
        tiberiana: { translit: "Hê", som: "H aspirado forte", tts: "הא", mp3: "" },
        explicacao: "Semelhante ao H do inglês 'hat'; no Tiberiano é pronunciado com mais sopro."
      },
      {
        id: "vav",
        original: "ו",
        traducao: "Vav / Waw",
        classe: "6ª Letra • Semivogal",
        sefardita: { translit: "Vav", som: "V como em 'vaca'", tts: "וו", mp3: "" },
        tiberiana: { translit: "Wāw", som: "W como em 'water'", tts: "וו", mp3: "" },
        explicacao: "Grande diferença: no Sefardita tem som de V, no Tiberiano original tem som de W."
      },
      {
        id: "zayin",
        original: "ז",
        traducao: "Zayin",
        classe: "7ª Letra • Sibilante",
        sefardita: { translit: "Záyin", som: "Z como em 'zebra'", tts: "זין", mp3: "" },
        tiberiana: { translit: "Zayin", som: "Z sonoro", tts: "זין", mp3: "" },
        explicacao: "Mantém o som de Z vibrante em ambas as tradições."
      },
      {
        id: "chet",
        original: "ח",
        traducao: "Chet",
        classe: "8ª Letra • Gutural",
        sefardita: { translit: "Rêt", som: "R forte / arranhado", tts: "חית", mp3: "" },
        tiberiana: { translit: "Ḥêt", som: "H faríngeo profundo", tts: "חית", mp3: "" },
        explicacao: "No Sefardita raspa no céu da boca; no Tiberiano vem do fundo da garganta."
      },
      {
        id: "tet",
        original: "ט",
        traducao: "Tet",
        classe: "9ª Letra • Enfática",
        sefardita: { translit: "Tet", som: "T comum", tts: "טית", mp3: "" },
        tiberiana: { translit: "Ṭêt", som: "T enfático / pesado", tts: "טית", mp3: "" },
        explicacao: "No Tiberiano a língua recua e pressiona o palato, deixando o T mais grave."
      },
      {
        id: "yod",
        original: "י",
        traducao: "Yod",
        classe: "10ª Letra • Semivogal",
        sefardita: { translit: "Yod", som: "I como em 'ioiô'", tts: "יוד", mp3: "" },
        tiberiana: { translit: "Yôḏ", som: "Y consonantal", tts: "יוד", mp3: "" },
        explicacao: "Funciona como consoante I/Y ou como apoio para vogais longas."
      },
      {
        id: "kaf",
        original: "כּ / כ (ך)",
        traducao: "Kaf / Khaf",
        classe: "11ª Letra • Begadkefat",
        sefardita: { translit: "Kaf / Khaf", som: "K / R forte", tts: "כף", mp3: "" },
        tiberiana: { translit: "Kap / Ḵap", som: "K / KH gutural", tts: "כף", mp3: "" },
        explicacao: "Muda conforme o ponto interno; no fim da palavra escreve-se ך."
      },
      {
        id: "lamed",
        original: "ל",
        traducao: "Lamed",
        classe: "12ª Letra • Líquida",
        sefardita: { translit: "Lámed", som: "L como em 'lua'", tts: "למד", mp3: "" },
        tiberiana: { translit: "Lāmeḏ", som: "L claro", tts: "למד", mp3: "" },
        explicacao: "Som de L bem articulado na ponta da língua em ambas as tradições."
      },
      {
        id: "mem",
        original: "מ / ם",
        traducao: "Mem",
        classe: "13ª Letra • Nasal",
        sefardita: { translit: "Mem", som: "M como em 'mapa'", tts: "מם", mp3: "" },
        tiberiana: { translit: "Mêm", som: "M bilabial", tts: "מם", mp3: "" },
        explicacao: "Som de M constante; no fim da palavra assume a forma fechada ם."
      },
      {
        id: "nun",
        original: "נ / ן",
        traducao: "Nun",
        classe: "14ª Letra • Nasal",
        sefardita: { translit: "Nun", som: "N como em 'navio'", tts: "נון", mp3: "" },
        tiberiana: { translit: "Nûn", som: "N alveolar", tts: "נון", mp3: "" },
        explicacao: "Som de N constante; no fim da palavra assume a forma alongada ן."
      },
      {
        id: "samekh",
        original: "ס",
        traducao: "Samekh",
        classe: "15ª Letra • Sibilante",
        sefardita: { translit: "Sámekh", som: "S como em 'sapo'", tts: "סמך", mp3: "" },
        tiberiana: { translit: "Sāmeḵ", som: "S surdo", tts: "סמך", mp3: "" },
        explicacao: "Tem sempre o som de S sibilante (nunca som de Z)."
      },
      {
        id: "ayin",
        original: "ע",
        traducao: "Ayin",
        classe: "16ª Letra • Gutural",
        sefardita: { translit: "ʿÁyin", som: "Silenciosa", tts: "עין", mp3: "" },
        tiberiana: { translit: "ʿAyin", som: "Constrição faríngea", tts: "עין", mp3: "" },
        explicacao: "Muda no Sefardita; no Tiberiano exige uma contração profunda na garganta."
      },
      {
        id: "pe",
        original: "פּ / פ (ף)",
        traducao: "Pe / Fe",
        classe: "17ª Letra • Begadkefat",
        sefardita: { translit: "Pê / Fê", som: "P / F", tts: "פה", mp3: "" },
        tiberiana: { translit: "Pê / P̄ê", som: "P / F bilabial", tts: "פה", mp3: "" },
        explicacao: "Com ponto tem som de P; sem ponto tem som de F; no fim escreve-se ף."
      },
      {
        id: "tsadi",
        original: "צ / ץ",
        traducao: "Tsadi",
        classe: "18ª Letra • Enfática",
        sefardita: { translit: "Tsádi", som: "TS como em 'pizza'", tts: "צדי", mp3: "" },
        tiberiana: { translit: "Ṣāḏê", som: "S enfático / pesado", tts: "צדי", mp3: "" },
        explicacao: "No Sefardita soa como TS; no Tiberiano era um S forte com língua recuada; no fim da palavra escreve-se ץ."
      },
      {
        id: "qof",
        original: "ק",
        traducao: "Qof",
        classe: "19ª Letra • Enfática",
        sefardita: { translit: "Kof", som: "Som de 'K' comum", tts: "קוף", mp3: "" },
        tiberiana: { translit: "Qôp̄", som: "Som de 'Q' uvular profundo", tts: "קוף", mp3: "" },
        explicacao: "Enquanto o hebraico moderno iguala o Qof ao Kaf (ambos som de K), o Tiberiano articula o Qof bem atrás na garganta."
      },
      {
        id: "resh",
        original: "ר",
        traducao: "Resh",
        classe: "20ª Letra • Líquida",
        sefardita: { translit: "Rêsh", som: "R gutural / francês", tts: "ריש", mp3: "" },
        tiberiana: { translit: "Rēš", som: "R vibrante ou uvular", tts: "ריש", mp3: "" },
        explicacao: "No Sefardita moderno é gutural; no Tiberiano podia ser vibrante na ponta da língua."
      },
      {
        id: "shin",
        original: "שׁ / שׂ",
        traducao: "Shin / Sin",
        classe: "21ª Letra • Sibilante",
        sefardita: { translit: "Shin / Sin", som: "CH / S", tts: "שין", mp3: "" },
        tiberiana: { translit: "Šîn / Śîn", som: "CH / S lateral", tts: "שין", mp3: "" },
        explicacao: "O ponto à direita (שׁ) dá som de CH; o ponto à esquerda (שׂ) dá som de S."
      },
      {
        id: "tav",
        original: "תּ / ת",
        traducao: "Tav",
        classe: "22ª Letra • Begadkefat",
        sefardita: { translit: "Tav", som: "T em ambos", tts: "תו", mp3: "" },
        tiberiana: { translit: "Tāw / Ṯāw", som: "T / TH como em 'thin'", tts: "תו", mp3: "" },
        explicacao: "No Sefardita é sempre T; no Tiberiano sem ponto tem som de TH soprado."
      }
    ]
  },
  {
    id: "mod-vogais",
    menuNome: "3. Vogais (Nikud)",
    tag: "Aula 03 • Vogais",
    titulo: "Vogais Hebraicas (Nikud)",
    descricao: "Veja como cada sinal vocálico soa no Sefardita moderno e no Tiberiano bíblico. A letra ב aparece apenas como suporte visual para mostrar a posição do sinal.",
    itens: [
      {
        id: "qamats",
        original: "\u05D1\u05B8", /* ב + qamats */
        traducao: "Qamats",
        classe: "Classe A • Longa",
        sefardita: { translit: "A", som: "A (como em 'pato')", tts: "אָב", mp3: "" },
        tiberiana: { translit: "Ā", som: "Ā longo e arredondado (próximo a 'ó' aberto)", tts: "אָב", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa. Exemplo bíblico: אָב (Av = Pai)."
      },
      {
        id: "patach",
        original: "\u05D1\u05B7", /* ב + patach */
        traducao: "Patach",
        classe: "Classe A • Breve",
        sefardita: { translit: "A", som: "A (igual ao Qamats)", tts: "בַּת", mp3: "" },
        tiberiana: { translit: "A", som: "A breve e aberto", tts: "בַּת", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: בַּת (Bat = Filha)."
      },
      {
        id: "chatef-patach",
        original: "\u05D1\u05B2", /* ב + chatef patach */
        traducao: "Chatef Patach",
        classe: "Classe A • Ultrabreve",
        sefardita: { translit: "A", som: "A rápido (só em guturais)", tts: "אֲנִי", mp3: "" },
        tiberiana: { translit: "Ă", som: "Ă ultrabreve", tts: "אֲנִי", mp3: "" },
        explicacao: "Tipo (Tiberiano): ultrabreve. Exemplo bíblico: אֲנִי (Ani = Eu)."
      },
      {
        id: "tsere-yod",
        original: "\u05D1\u05B5\u05D9", /* ב + tsere + yod */
        traducao: "Tsere Yod",
        classe: "Classe E • Longa (c/ mater)",
        sefardita: { translit: "Ê", som: "Ê (como em 'mesa')", tts: "בֵּית", mp3: "" },
        tiberiana: { translit: "Ê", som: "Ê longo e fechado", tts: "בֵּית", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis (o Yod ajuda a marcar a vogal). Exemplo bíblico: בֵּית (Beit = Casa de)."
      },
      {
        id: "tsere",
        original: "\u05D1\u05B5", /* ב + tsere */
        traducao: "Tsere",
        classe: "Classe E • Longa",
        sefardita: { translit: "Ê", som: "Ê (como em 'mesa')", tts: "אֵם", mp3: "" },
        tiberiana: { translit: "Ē", som: "Ē longo e fechado", tts: "אֵם", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa. Exemplo bíblico: אֵם (Em = Mãe)."
      },
      {
        id: "segol",
        original: "\u05D1\u05B6", /* ב + segol */
        traducao: "Segol",
        classe: "Classe E • Breve",
        sefardita: { translit: "É", som: "É (como em 'pedra')", tts: "מֶלֶךְ", mp3: "" },
        tiberiana: { translit: "E", som: "E breve e aberto", tts: "מֶלֶךְ", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: מֶלֶךְ (Melekh = Rei)."
      },
      {
        id: "chatef-segol",
        original: "\u05D1\u05B1", /* ב + chatef segol */
        traducao: "Chatef Segol",
        classe: "Classe E • Ultrabreve",
        sefardita: { translit: "É", som: "É rápido (só em guturais)", tts: "אֱלֹהִים", mp3: "" },
        tiberiana: { translit: "Ĕ", som: "Ĕ ultrabreve", tts: "אֱלֹהִים", mp3: "" },
        explicacao: "Tipo (Tiberiano): ultrabreve. Exemplo bíblico: אֱלֹהִים (Elohim = Deus)."
      },
      {
        id: "chireq-yod",
        original: "\u05D1\u05B4\u05D9", /* ב + chireq + yod */
        traducao: "Chireq Yod",
        classe: "Classe I • Longa (c/ mater)",
        sefardita: { translit: "I", som: "I (como em 'vida')", tts: "דָּוִיד", mp3: "" },
        tiberiana: { translit: "Î", som: "Î longo", tts: "דָּוִיד", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis. Exemplo bíblico: דָּוִיד (David = Davi)."
      },
      {
        id: "chireq",
        original: "\u05D1\u05B4", /* ב + chireq */
        traducao: "Chireq",
        classe: "Classe I • Breve",
        sefardita: { translit: "I", som: "I (igual ao Chireq Yod)", tts: "עִם", mp3: "" },
        tiberiana: { translit: "I", som: "I breve", tts: "עִם", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: עִם (Im = Com)."
      },
      {
        id: "cholem-vav",
        original: "\u05D1\u05D5\u05B9", /* ב + vav + cholem */
        traducao: "Cholem Vav",
        classe: "Classe O • Longa (c/ mater)",
        sefardita: { translit: "Ô", som: "Ô (como em 'bolo')", tts: "טוֹב", mp3: "" },
        tiberiana: { translit: "Ô", som: "Ô longo", tts: "טוֹב", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis (o Vav ajuda a marcar a vogal). Exemplo bíblico: טוֹב (Tov = Bom)."
      },
      {
        id: "cholem",
        original: "\u05D1\u05B9", /* ב + cholem */
        traducao: "Cholem",
        classe: "Classe O • Longa",
        sefardita: { translit: "Ô", som: "Ô (igual ao Cholem Vav)", tts: "לֹא", mp3: "" },
        tiberiana: { translit: "Ō", som: "Ō longo", tts: "לֹא", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa. Exemplo bíblico: לֹא (Lo = Não)."
      },
      {
        id: "qamats-chatuf",
        original: "\u05D1\u05B8", /* ב + qamats (mesmo sinal do Qamats) */
        traducao: "Qamats Chatuf",
        classe: "Classe O • Breve",
        sefardita: { translit: "Ó", som: "Ó (como em 'porta')", tts: "כָּל", mp3: "" },
        tiberiana: { translit: "O", som: "O breve (em sílaba fechada sem acento)", tts: "כָּל", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Tem o mesmo desenho do Qamats; o que decide é a sílaba: fechada e sem acento. Exemplo bíblico: כָּל־ (Kol- = Todo)."
      },
      {
        id: "chatef-qamats",
        original: "\u05D1\u05B3", /* ב + chatef qamats */
        traducao: "Chatef Qamats",
        classe: "Classe O • Ultrabreve",
        sefardita: { translit: "Ó", som: "Ó rápido (só em guturais)", tts: "חֳלִי", mp3: "" },
        tiberiana: { translit: "Ŏ", som: "Ŏ ultrabreve", tts: "חֳלִי", mp3: "" },
        explicacao: "Tipo (Tiberiano): ultrabreve. Exemplo bíblico: חֳלִי (Choli = Doença)."
      },
      {
        id: "shureq",
        original: "\u05D1\u05D5\u05BC", /* ב + vav + dagesh (shureq) */
        traducao: "Shureq",
        classe: "Classe U • Longa (c/ mater)",
        sefardita: { translit: "U", som: "U (como em 'lua')", tts: "רוּחַ", mp3: "" },
        tiberiana: { translit: "Û", som: "Û longo", tts: "רוּחַ", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis (o Vav com ponto). Exemplo bíblico: רוּחַ (Ruach = Espírito)."
      },
      {
        id: "qibbuts",
        original: "\u05D1\u05BB", /* ב + qibbuts */
        traducao: "Qibbuts",
        classe: "Classe U • Breve",
        sefardita: { translit: "U", som: "U (igual ao Shureq)", tts: "שֻׁלְחָן", mp3: "" },
        tiberiana: { translit: "U", som: "U breve", tts: "שֻׁלְחָן", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: שֻׁלְחָן (Shulchan = Mesa)."
      }
    ]
  },
  {
    id: "mod-sheva",
    menuNome: "4. Sheva e Sinais Especiais",
    tag: "Aula 04 • Sinais",
    titulo: "O Sheva e Sinais Especiais",
    descricao: "Aprenda quando o Sheva soa ou fica mudo e o que o Daguesh faz dentro da letra. A letra ב aparece apenas como suporte visual.",
    itens: [
      {
        id: "sheva-sonoro",
        original: "\u05D1\u05B0", /* ב + sheva */
        traducao: "Sheva Sonoro",
        classe: "Sinal Especial • Sheva",
        sefardita: { translit: "ə", som: "Vogal E bem curta e neutra (tipo 'e' mudo francês)", tts: "בְּרֵאשִׁית", mp3: "" },
        tiberiana: { translit: "ə", som: "Vogal E bem curta e neutra (tipo 'e' mudo francês)", tts: "בְּרֵאשִׁית", mp3: "" },
        explicacao: "Regra rápida: aparece no início de uma sílaba. Exemplo: בְּרֵאשִׁית = Bereshit."
      },
      {
        id: "sheva-mudo",
        original: "\u05D1\u05B0", /* ב + sheva */
        traducao: "Sheva Mudo",
        classe: "Sinal Especial • Sheva",
        sefardita: { translit: "—", som: "Sem som (apenas fecha a sílaba)", tts: "מַלְכָּה", mp3: "" },
        tiberiana: { translit: "—", som: "Sem som (apenas fecha a sílaba)", tts: "מַלְכָּה", mp3: "" },
        explicacao: "Regra rápida: aparece no fim de uma sílaba fechada. Exemplo: מַלְכָּה = Mal-kah."
      },
      {
        id: "daguesh",
        original: "\u05D1\u05BC", /* ב + dagesh */
        traducao: "Daguesh",
        classe: "Sinal Especial • Ponto na letra",
        sefardita: { translit: "·", som: "Ponto dentro da letra", tts: "בּ", mp3: "" },
        tiberiana: { translit: "·", som: "Ponto dentro da letra", tts: "בּ", mp3: "" },
        explicacao: "Regra rápida: nas 6 letras Begadkefat muda o som (ex.: ב = V; בּ = B); nas outras dobra a consoante."
      }
    ]
  }
];

// INTEGRAÇÃO AUTOMÁTICA DO DICIONÁRIO STRONG HEBRAICO
if (typeof strongsHebrewDictionary !== "undefined") {
  const itensStrong = Object.entries(strongsHebrewDictionary).map(([codigo, verbete]) => {
    const textoSemVogais = (verbete.lemma || "").replace(/[\u0591-\u05C7]/g, "");

    return {
      id: codigo.toLowerCase(),
      original: verbete.lemma || codigo,
      traducao: `${codigo} • ${verbete.xlit || verbete.translit || ""}`,
      classe: "Dicionário Strong (Hebraico)",
      sefardita: {
        translit: verbete.xlit || "-",
        som: verbete.pron || "-",
        tts: textoSemVogais,
        mp3: ""
      },
      tiberiana: {
        translit: verbete.xlit || "-",
        som: verbete.pron || "-",
        tts: textoSemVogais,
        mp3: ""
      },
      explicacao: `<strong>Definição Strong:</strong> ${verbete.strongs_def || "Sem definição"}<br><strong>Traduções KJV:</strong> ${verbete.kjv_def || "-"}<br><strong>Derivação:</strong> ${verbete.derivation || "Raiz primária"}`
    };
  });

  MODULOS_ESTUDO.push({
    id: "mod-strong",
    menuNome: "5. Dicionário Strong",
    tag: "Léxico Completo • 8.674 verbetes",
    titulo: "Dicionário Bíblico Strong (Hebraico)",
    descricao: "Pesquise pelo número Strong (ex: H430, H7965), transliteração ou significado em inglês. Clique na linha para ver a definição completa.",
    itens: itensStrong
  });
}
