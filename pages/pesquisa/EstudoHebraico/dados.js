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
        id: "qof",
        original: "ק",
        traducao: "Qof",
        classe: "19ª Letra • Enfática",
        sefardita: { translit: "Kof", som: "Som de 'K' comum", tts: "קוף", mp3: "" },
        tiberiana: { translit: "Qôp̄", som: "Som de 'Q' uvular profundo", tts: "קוף", mp3: "" },
        explicacao: "Enquanto o hebraico moderno iguala o Qof ao Kaf (ambos som de K), o Tiberiano articula o Qof bem atrás na garganta."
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
    menuNome: "3. Dicionário Strong",
    tag: "Léxico Completo • 8.674 verbetes",
    titulo: "Dicionário Bíblico Strong (Hebraico)",
    descricao: "Pesquise pelo número Strong (ex: H430, H7965), transliteração ou significado em inglês. Clique na linha para ver a definição completa.",
    itens: itensStrong
  });
}

