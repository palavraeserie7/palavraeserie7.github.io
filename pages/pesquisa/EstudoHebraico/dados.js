const MODULOS_ESTUDO = [
  const MODULOS_ESTUDO = [
  {
    id: "mod-alfabeto",
    menuNome: "1. Alfabeto (Alef-Bet)",
    tag: "Aula 01 • Alfabeto & Formas Finais",
    titulo: "O Alfabeto Hebraico Completo (Imprensa, Cursiva e Valor)",
    descricao: "As 22 consoantes básicas e as 5 formas finais (Sofit) da tabela. Compare o som Sefardita e Tiberiano e veja a escrita cursiva e o valor numérico.",
    itens: [
      {
        id: "alef",
        original: "א",
        traducao: "Alef (אֶלֶף)",
        classe: "1ª Letra • Gutural • Valor: 1",
        sefardita: { translit: "Álef", som: "Silenciosa (assume a vogal)", tts: "אלף", mp3: "" },
        tiberiana: { translit: "ʾĀlep̄", som: "Oclusiva glotal (trava leve)", tts: "אלף", mp3: "" },
        explicacao: "<strong>Escrita Cursiva:</strong> <span style='font-family: cursive; font-size: 20px;'>א</span> (traço curvo à esquerda + reto à direita) • <strong>Valor Numérico:</strong> 1.<br>Consoante silenciosa que serve de suporte para vogais. No Tiberiano marca uma breve interrupção na glote."
      },
      {
        id: "bet",
        original: "בּ / ב",
        traducao: "Bet / Vet (בֵּית)",
        classe: "2ª Letra • Begadkefat • Valor: 2",
        sefardita: { translit: "Bet / Vet", som: "B (com ponto) / V (sem ponto)", tts: "בית", mp3: "" },
        tiberiana: { translit: "Bêṯ / Ḇêṯ", som: "B oclusivo / V fricativo", tts: "בית", mp3: "" },
        explicacao: "<strong>Escrita Cursiva:</strong> Semelhante a um '2' arredondado • <strong>Valor Numérico:</strong> 2.<br>Pertence ao grupo <em>Begadkefat</em>: com o ponto central (Daguesh) tem som de <strong>B</strong>; sem o ponto, tem som de <strong>V</strong>."
      },
      {
        id: "gimel",
        original: "גּ / ג",
        traducao: "Gimel (גִּימֵל)",
        classe: "3ª Letra • Begadkefat • Valor: 3",
        sefardita: { translit: "Guímel", som: "G (como em 'gato')", tts: "גימל", mp3: "" },
        tiberiana: { translit: "Gîmel / Ḡîmel", som: "G (com ponto) / GH gutural (sem ponto)", tts: "גימל", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 3.<br>No hebraico moderno/sefardita tem sempre som de <strong>G</strong> duro (gato). No Tiberiano clássico, sem o ponto central, era aspirada como um 'R' francês suave."
      },
      {
        id: "dalet",
        original: "דּ / ד",
        traducao: "Dalet (דָּלֶת)",
        classe: "4ª Letra • Begadkefat • Valor: 4",
        sefardita: { translit: "Dálet", som: "D (como em 'dado')", tts: "דלת", mp3: "" },
        tiberiana: { translit: "Dāleṯ / Ḏāleṯ", som: "D (com ponto) / TH de 'this' (sem ponto)", tts: "דלת", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 4.<br>Cuidado para não confundir com o <em>Resh</em> (ר): o Dalet possui um canto superior direito pontiagudo."
      },
      {
        id: "he",
        original: "ה",
        traducao: "He (הֵא)",
        classe: "5ª Letra • Gutural • Valor: 5",
        sefardita: { translit: "Hê", som: "H soprado (como 'house')", tts: "הא", mp3: "" },
        tiberiana: { translit: "Hēʾ", som: "H soprado leve (mudo no fim)", tts: "הא", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 5.<br>Possui uma abertura no lado esquerdo superior (diferente do <em>Chet</em> ח, que é fechado). Quando aparece no final da palavra sem ponto, geralmente não é pronunciada."
      },
      {
        id: "vav",
        original: "ו",
        traducao: "Vav (וָו)",
        classe: "6ª Letra • Valor: 6",
        sefardita: { translit: "Vav", som: "V (como em 'vaca')", tts: "וו", mp3: "" },
        tiberiana: { translit: "Wāw", som: "W (como em 'water')", tts: "וו", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 6.<br>Além de consoante (V/W), funciona como vogal longa (<em>Mater Lectionis</em>) formando o <strong>Cholam Male</strong> (וֹ = Ô) e o <strong>Shuruk</strong> (וּ = Ú)."
      },
      {
        id: "zayin",
        original: "ז",
        traducao: "Zayin (זַיִן)",
        classe: "7ª Letra • Sibilante • Valor: 7",
        sefardita: { translit: "Záyin", som: "Z (como em 'zebra')", tts: "זין", mp3: "" },
        tiberiana: { translit: "Zayin", som: "Z sonoro", tts: "זין", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 7.<br>Parece um Vav (ו), mas tem uma coroa/traço superior que se estende para ambos os lados."
      },
      {
        id: "chet",
        original: "ח",
        traducao: "Chet (חֵית)",
        classe: "8ª Letra • Gutural • Valor: 8",
        sefardita: { translit: "Rêt / Chet", som: "RR gutural forte (como 'carro')", tts: "חית", mp3: "" },
        tiberiana: { translit: "Ḥêṯ", som: "H faríngeo áspero (sopro profundo)", tts: "חית", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 8.<br>Totalmente fechada no topo e nos dois lados (diferente do <em>He</em> ה)."
      },
      {
        id: "tet",
        original: "ט",
        traducao: "Tet (טֵית)",
        classe: "9ª Letra • Enfática • Valor: 9",
        sefardita: { translit: "Tet", som: "T comum", tts: "טית", mp3: "" },
        tiberiana: { translit: "Ṭêṯ", som: "T enfático (língua no céu da boca)", tts: "טית", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 9.<br>No Sefardita tem o mesmo som do Tav (ת), mas no Tiberiano era articulada com maior tensão na parte posterior da língua."
      },
      {
        id: "yod",
        original: "י",
        traducao: "Yod (יוֹד)",
        classe: "10ª Letra • Valor: 10",
        sefardita: { translit: "Yod", som: "Y / I (como em 'ioga')", tts: "יוד", mp3: "" },
        tiberiana: { translit: "Yôḏ", som: "Y semivogal palatal", tts: "יוד", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 10.<br>A menor letra do alfabeto hebraico; fica suspensa na linha superior. Também atua como suporte para vogais 'E' e 'I'."
      },
      {
        id: "kaf",
        original: "כּ / כ",
        traducao: "Kaf / Chaf (כַּף)",
        classe: "11ª Letra • Begadkefat • Valor: 20",
        sefardita: { translit: "Kaf / Chaf", som: "K (com ponto) / RR forte (sem ponto)", tts: "כף", mp3: "" },
        tiberiana: { translit: "Kap̄ / Ḵap̄", som: "K oclusivo / KH fricativo", tts: "כף", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 20 • <strong>Tem Forma Final:</strong> ך.<br>Curvada como um 'C' invertido. Com Daguesh soa como <strong>K</strong>; sem Daguesh soa raspado na garganta (como o 'J' espanhol)."
      },
      {
        id: "kaf-sofit",
        original: "ךּ / ך",
        traducao: "Kaf Sofit (כַּף סוֹפִית)",
        classe: "Forma Final (11ª) • Valor: 20 (ou 500)",
        sefardita: { translit: "Chaf Sofit", som: "RR forte no fim da palavra", tts: "ך", mp3: "" },
        tiberiana: { translit: "Ḵap̄ Sôp̄îṯ", som: "KH final (geralmente com Sheva)", tts: "ך", mp3: "" },
        explicacao: "<strong>Forma Final (Sofit) do Kaf:</strong> Usada exclusivamente na última letra de uma palavra. Sua haste desce abaixo da linha base."
      },
      {
        id: "lamed",
        original: "ל",
        traducao: "Lamed (לָמֶד)",
        classe: "12ª Letra • Valor: 30",
        sefardita: { translit: "Lámed", som: "L (como em 'lua')", tts: "למד", mp3: "" },
        tiberiana: { translit: "Lāmeḏ", som: "L alveolar", tts: "למד", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 30.<br>A única letra do alfabeto cuja haste sobe acima da linha superior."
      },
      {
        id: "mem",
        original: "מ",
        traducao: "Mem (מֵם)",
        classe: "13ª Letra • Valor: 40",
        sefardita: { translit: "Mem", som: "M (como em 'mar')", tts: "מם", mp3: "" },
        tiberiana: { translit: "Mêm", som: "M bilabial", tts: "מם", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 40 • <strong>Tem Forma Final:</strong> ם.<br>Possui uma pequena abertura na base esquerda."
      },
      {
        id: "mem-sofit",
        original: "ם",
        traducao: "Mem Sofit (מֵם סוֹפִית)",
        classe: "Forma Final (13ª) • Valor: 40 (ou 600)",
        sefardita: { translit: "Mem Sofit", som: "M no fim da palavra", tts: "ם", mp3: "" },
        tiberiana: { translit: "Mêm Sôp̄îṯ", som: "M final fechado", tts: "ם", mp3: "" },
        explicacao: "<strong>Forma Final (Sofit) do Mem:</strong> Totalmente fechada em formato quadrado. Muito comum no final de palavras no plural masculino (ex: <em>Elohim</em> אֱלֹהִים)."
      },
      {
        id: "nun",
        original: "נ",
        traducao: "Nun (נוּן)",
        classe: "14ª Letra • Valor: 50",
        sefardita: { translit: "Nun", som: "N (como em 'navio')", tts: "נון", mp3: "" },
        tiberiana: { translit: "Nûn", som: "N alveolar", tts: "נון", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 50 • <strong>Tem Forma Final:</strong> ן.<br>Possui uma base horizontal curta na linha inferior (diferente do Vav ו)."
      },
      {
        id: "nun-sofit",
        original: "ן",
        traducao: "Nun Sofit (נוּן סוֹפִית)",
        classe: "Forma Final (14ª) • Valor: 50 (ou 700)",
        sefardita: { translit: "Nun Sofit", som: "N no fim da palavra", tts: "ן", mp3: "" },
        tiberiana: { translit: "Nûn Sôp̄îṯ", som: "N final alongado", tts: "ן", mp3: "" },
        explicacao: "<strong>Forma Final (Sofit) do Nun:</strong> Estica-se verticalmente abaixo da linha base, sem dobra horizontal."
      },
      {
        id: "samech",
        original: "ס",
        traducao: "Samech (סָמֶךְ)",
        classe: "15ª Letra • Sibilante • Valor: 60",
        sefardita: { translit: "Sámech", som: "S (como em 'sol')", tts: "סמך", mp3: "" },
        tiberiana: { translit: "Sāmeḵ", som: "S surdo", tts: "סמך", mp3: "" },
        explicacao: "<strong>Valor Numérico:</strong> 60.<br>Formato arredondado e fechado. Cuidado para não confundir com o <em>Mem Sofit</em> (ם), que tem cantos retos."
      },
      {
        id: "ayin",
        original: "ע",
        traducao: "Ayin (עַיִן)",
        classe: "16ª Letra • Gutural • Valor: 70",

  {
    id: "mod-vocabulario",
    menuNome: "3. Vocabulário Chave",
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
    menuNome: "4. Consoantes & Guturais",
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
    menuNome: "5. Dicionário Strong",
    tag: "Léxico Completo • 8.674 verbetes",
    titulo: "Dicionário Bíblico Strong (Hebraico)",
    descricao: "Pesquise pelo número Strong (ex: H430, H7965), transliteração ou significado em inglês. Clique na linha para ver a definição completa.",
    itens: itensStrong
  });
}

