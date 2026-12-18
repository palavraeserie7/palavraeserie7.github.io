const MODULOS_ESTUDO = [
  {
    id: "mod-vocabulario",
    menuNome: "Aula 08 · Vocabulário",
    grupo: "Nível 2 · Básico",
    tag: "Aula 08 • Vocabulário",
    titulo: "Palavras Essenciais e Pronúncia Comparada",
    descricao: "Vocabulário em ordem alfabética pelo nome em português: as palavras da fé e a letra A, de Aba a Aleluia e além. Compare a leitura Sefardita com a Tiberiana; palavras gregas e aramaicas do Novo Testamento vêm marcadas na classe do cartão. Clique em Ouvir ou abra a linha para ler a explicação.",
    itens: [
      {
        id: "aba",
        original: "ἀββᾶ",
        traducao: "Aba (Pai)",
        classe: "Aramaico do Novo Testamento • G5",
        sefardita: { translit: "Abbá (aramaico)", som: "a-BÁ", fala: "a-BÁ", tts: "ἀββᾶ", mp3: "" },
        tiberiana: { translit: "Abbá (aramaico)", som: "a-BÁ", fala: "a-BÁ", tts: "ἀββᾶ", mp3: "" },
        explicacao: "Palavra aramaica para pai, com intimidade e respeito juntos. Jesus chamou Deus assim na oração do Getsêmani (Mc 14.36), e Paulo usa a mesma palavra para a adoção: o Espírito faz o cristão clamar Aba, Pai (Rm 8.15; Gl 4.6)."
      },
      {
        id: "berakah",
        original: "בְּרָכָה",
        traducao: "Abençoar / Bênção",
        classe: "Substantivo Feminino • H1293",
        sefardita: { translit: "Berachá", som: "be-ra-CHÁ (ch na garganta)", fala: "be-ra-CHÁ", tts: "ברכה", mp3: "" },
        tiberiana: { translit: "Bərāḵāh", som: "bə-rā-ḴĀH", fala: "bə-rā-ḴĀH", tts: "ברכה", mp3: "" },
        explicacao: "A bênção que Deus pronuncia e derrama sobre alguém: favor, vida e prosperidade. O verbo da mesma raiz é barach, abençoar, ligado também a ajoelhar-se em reverência. O Chaf sem ponto soa como ch de garganta."
      },
      {
        id: "tehom",
        original: "תְּהוֹם",
        traducao: "Abismo 1 — águas profundas",
        classe: "Substantivo Feminino • H8415",
        sefardita: { translit: "Tehóm", som: "te-HÓM", fala: "te-HÓM", tts: "תהום", mp3: "" },
        tiberiana: { translit: "Təhôm", som: "tə-HÔM", fala: "tə-HÔM", tts: "תהום", mp3: "" },
        explicacao: "As águas profundas e primordiais, o oceano sem fundo. É o abismo sobre o qual pairava o Espírito de Deus no princípio (Gn 1.2) e as águas do mar profundo nos Salmos. O H do meio é soprado."
      },
      {
        id: "abyssos",
        original: "ἄβυσσος",
        traducao: "Abismo 2 — lugar dos mortos",
        classe: "Substantivo Grego • G12",
        sefardita: { translit: "Ábyssos (grego)", som: "Á-bi-sos", fala: "Á-bi-sos", tts: "ἄβυσσος", mp3: "" },
        tiberiana: { translit: "Ábyssos (grego)", som: "Á-bi-sos", fala: "Á-bi-sos", tts: "ἄβυσσος", mp3: "" },
        explicacao: "No Novo Testamento, o abismo é o lugar profundo de prisão dos espíritos maus: os demônios pedem a Jesus que não os mande para lá (Lc 8.31), e de lá sobe a besta em Apocalipse. Literalmente, sem fundo."
      },
      {
        id: "beliyyaal",
        original: "בְּלִיַּעַל",
        traducao: "Abjetos / Sem valor",
        classe: "Substantivo Masculino • H1100",
        sefardita: { translit: "Beliyáal", som: "be-li-YÁ-al", fala: "be-li-YÁ-al", tts: "בליעל", mp3: "" },
        tiberiana: { translit: "Bəlîyaʿal", som: "bə-lî-YA-ʿal", fala: "bə-lî-YA-ʿal", tts: "בליעל", mp3: "" },
        explicacao: "Sem proveito, sem valor: gente abjeta e perversa. A Bíblia fala de homens de Belial para pessoas desprezíveis e ímpias, como os filhos de Eli (1Sm 2.12). O som do meio sai do fundo da garganta (Áyin)."
      },
      {
        id: "rachats",
        original: "רָחַץ",
        traducao: "Ablução / Lavagem",
        classe: "Verbo • H7364",
        sefardita: { translit: "Racháts", som: "ra-CHÁTS (ch na garganta)", fala: "ra-CHÁTS", tts: "רחץ", mp3: "" },
        tiberiana: { translit: "Rāḥaṣ", som: "rā-ḤAṢ", fala: "rā-ḤAṢ", tts: "רחץ", mp3: "" },
        explicacao: "Lavar o corpo ou parte dele. Na Lei, as lavagens com água marcavam purificação para aproximar-se de Deus: os sacerdotes lavavam mãos e pés antes do serviço no tabernáculo (Êx 30.19-21)."
      },
      {
        id: "toevah",
        original: "תּוֹעֵבַה",
        traducao: "Abominação",
        classe: "Substantivo Feminino • H8441",
        sefardita: { translit: "Toevá", som: "to-e-VÁ", fala: "to-e-VÁ", tts: "תועבה", mp3: "" },
        tiberiana: { translit: "Tôʿēḇāh", som: "tô-ʿē-ḆĀH", fala: "tô-ʿē-ḆĀH", tts: "תועבה", mp3: "" },
        explicacao: "Aquilo que Deus detesta e rejeita, sobretudo a idolatria e as práticas que a acompanham. É palavra forte: não é só erro, é repulsa santa diante do que corrompe a aliança."
      },
      {
        id: "shiqquts-shomem",
        original: "שִׁקּוּץ שֹׁמֵם",
        traducao: "Abominação da desolação",
        classe: "Expressão Hebraica • H8251 + H8074",
        sefardita: { translit: "Shikúts Shomém", som: "shi-KÚTS sho-MÉM", fala: "shi-KÚTS sho-MÉM", tts: "שקוץ שמם", mp3: "" },
        tiberiana: { translit: "Šiqqûṣ Šōmēm", som: "šiq-QÛṢ shō-MĒM", fala: "šiq-QÛṢ shō-MĒM", tts: "שקוץ שמם", mp3: "" },
        explicacao: "O ídolo repugnante que profana o lugar santo e o deixa desolado. Daniel anuncia essa abominação no santuário (Dn 11.31; 12.11), e Jesus retoma a expressão ao falar da destruição de Jerusalém (Mt 24.15)."
      },
      {
        id: "laanah",
        original: "לַעֲנָה",
        traducao: "Absinto",
        classe: "Substantivo Feminino • H3939",
        sefardita: { translit: "Laaná", som: "la-a-NÁ", fala: "la-a-NÁ", tts: "לענה", mp3: "" },
        tiberiana: { translit: "Laʿănāh", som: "la-ʿa-NĀH", fala: "la-ʿa-NĀH", tts: "לענה", mp3: "" },
        explicacao: "Planta amarga e venenosa, símbolo de amargura e juízo. Deus ameaça dar absinto ao povo rebelde (Jr 9.15), e em Apocalipse a estrela Absinto amarga as águas (Ap 8.11)."
      },
      {
        id: "apechomai",
        original: "ἀπέχομαι",
        traducao: "Abstinência / Abster-se",
        classe: "Verbo Grego • G567",
        sefardita: { translit: "Apéchomai (grego)", som: "a-PÉ-co-mai", fala: "a-PÉ-co-mai", tts: "ἀπέχομαι", mp3: "" },
        tiberiana: { translit: "Apéchomai (grego)", som: "a-PÉ-co-mai", fala: "a-PÉ-co-mai", tts: "ἀπέχομαι", mp3: "" },
        explicacao: "Abster-se, manter distância de algo. O concílio de Jerusalém pediu aos cristãos gentios que se abstivessem do sangue e da idolatria (At 15.20), e Pedro exorta a abster-se das paixões carnais (1Pe 2.11)."
      },
      {
        id: "todah",
        original: "תּוֹדָה",
        traducao: "Ação de graças",
        classe: "Substantivo Feminino • H8426",
        sefardita: { translit: "Todá", som: "to-DÁ", fala: "to-DÁ", tts: "תודה", mp3: "" },
        tiberiana: { translit: "Tôḏāh", som: "tô-ḎĀH", fala: "tô-ḎĀH", tts: "תודה", mp3: "" },
        explicacao: "A gratidão confessada em voz alta, com as mãos estendidas para Deus. Era também o nome de um sacrifício de gratidão (Lv 7.12) e aparece nos Salmos como louvor de quem reconhece o que Deus fez (Sl 100.4)."
      },
      {
        id: "ratson",
        original: "רָצוֹן",
        traducao: "Aceitar / Aceitável",
        classe: "Substantivo Masculino • H7522",
        sefardita: { translit: "Ratsón", som: "ra-TSÓN", fala: "ra-TSÓN", tts: "רצון", mp3: "" },
        tiberiana: { translit: "Rāṣôn", som: "rā-ṢÔN", fala: "rā-ṢÔN", tts: "רצון", mp3: "" },
        explicacao: "O favor e a aceitação de Deus: aquilo que Ele recebe com agrado. As ofertas deviam ser trazidas de modo a serem aceitas diante do Senhor (Lv 22.19-21). O Tsade tem som de ts forte."
      },
      {
        id: "akeldama",
        original: "ἀκελδαμάχ",
        traducao: "Aceldama (Campo de Sangue)",
        classe: "Aramaico no Novo Testamento • G184",
        sefardita: { translit: "Akeldamách (aramaico)", som: "a-kel-da-MÁK", fala: "a-kel-da-MÁK", tts: "ἀκελδαμάχ", mp3: "" },
        tiberiana: { translit: "Akeldamách (aramaico)", som: "a-kel-da-MÁK", fala: "a-kel-da-MÁK", tts: "ἀκελδαμάχ", mp3: "" },
        explicacao: "Nome aramaico do campo comprado com as trinta moedas de Judas, o preço do sangue de Jesus. Significa campo de sangue (Mt 27.8; At 1.19)."
      },
      {
        id: "prosopolempsia",
        original: "προσωπολημψία",
        traducao: "Acepção de pessoas",
        classe: "Substantivo Grego • G4382",
        sefardita: { translit: "Prosōpolēmpsía (grego)", som: "pro-so-po-lemp-SÍ-a", fala: "pro-so-po-lemp-SÍ-a", tts: "προσωπολημψία", mp3: "" },
        tiberiana: { translit: "Prosōpolēmpsía (grego)", som: "pro-so-po-lemp-SÍ-a", fala: "pro-so-po-lemp-SÍ-a", tts: "προσωπολημψία", mp3: "" },
        explicacao: "Favorecer alguém pela aparência, posição ou riqueza, em vez de julgar com justiça. Paulo afirma que para com Deus não há acepção de pessoas (Rm 2.11), e Tiago condena tratar o rico melhor que o pobre na igreja (Tg 2.1-9)."
      },
      {
        id: "prosagoge",
        original: "προσαγωγή",
        traducao: "Acesso a Deus",
        classe: "Substantivo Grego • G4318",
        sefardita: { translit: "Prosagōgḗ (grego)", som: "pro-sa-go-GUÉ", fala: "pro-sa-go-GUÉ", tts: "προσαγωγή", mp3: "" },
        tiberiana: { translit: "Prosagōgḗ (grego)", som: "pro-sa-go-GUÉ", fala: "pro-sa-go-GUÉ", tts: "προσαγωγή", mp3: "" },
        explicacao: "A entrada franca e o direito de aproximar-se. Por Cristo, o crente tem acesso a Deus pela fé (Rm 5.2) e, no Espírito, judeus e gentios chegam juntos ao Pai (Ef 2.18)."
      },
      {
        id: "chomets",
        original: "חֹמֶץ",
        traducao: "Ácido / Vinagre",
        classe: "Substantivo Masculino • H2558",
        sefardita: { translit: "Chómets", som: "CHÓ-mets (ch na garganta)", fala: "CHÓ-mets", tts: "חמץ", mp3: "" },
        tiberiana: { translit: "Ḥōmeṣ", som: "ḤŌ-meṣ", fala: "ḤŌ-meṣ", tts: "חמץ", mp3: "" },
        explicacao: "O vinho azedo, o vinagre de sabor ácido. O nazireu devia abster-se dele (Nm 6.3), e ao salmista deram vinagre para beber na sua sede (Sl 69.21), cena que se repete na cruz."
      },
      {
        id: "eucharisteo",
        original: "εὐχαριστέω",
        traducao: "Ações de graças nas refeições",
        classe: "Verbo Grego • G2168",
        sefardita: { translit: "Eucharistéō (grego)", som: "eu-ca-ris-TÉ-o", fala: "eu-ca-ris-TÉ-o", tts: "εὐχαριστέω", mp3: "" },
        tiberiana: { translit: "Eucharistéō (grego)", som: "eu-ca-ris-TÉ-o", fala: "eu-ca-ris-TÉ-o", tts: "εὐχαριστέω", mp3: "" },
        explicacao: "Dar graças, agradecer a Deus. Antes de partir os pães, Jesus deu graças (Mt 15.36; 26.27): é o costume de agradecer a Deus pelo alimento antes de comer, reconhecendo que tudo vem dele."
      },
      {
        id: "rhabdizo",
        original: "ῥαβδίζω",
        traducao: "Açoitar 1 — com varas",
        classe: "Verbo Grego • G4463",
        sefardita: { translit: "Rhabdízō (grego)", som: "rab-DÍ-zo", fala: "rab-DÍ-zo", tts: "ῥαβδίζω", mp3: "" },
        tiberiana: { translit: "Rhabdízō (grego)", som: "rab-DÍ-zo", fala: "rab-DÍ-zo", tts: "ῥαβδίζω", mp3: "" },
        explicacao: "Bater com varas, castigo romano aplicado a Paulo três vezes (2Co 11.25). Em Filipos, ele e Silas foram açoitados assim antes da prisão (At 16.22-23), mesmo sendo Paulo cidadão romano."
      },
      {
        id: "mastigoo",
        original: "μαστιγόω",
        traducao: "Açoitar 2 — com chicote",
        classe: "Verbo Grego • G3146",
        sefardita: { translit: "Mastigóō (grego)", som: "mas-ti-GÓ-o", fala: "mas-ti-GÓ-o", tts: "μαστιγόω", mp3: "" },
        tiberiana: { translit: "Mastigóō (grego)", som: "mas-ti-GÓ-o", fala: "mas-ti-GÓ-o", tts: "μαστιγόω", mp3: "" },
        explicacao: "Açoitar com chicote. Jesus avisou que os discípulos seriam açoitados nas sinagogas (Mt 10.17), e Paulo escapou de ser açoitado em Jerusalém ao declarar sua cidadania romana (At 22.25)."
      },
      {
        id: "shot",
        original: "שׁוֹט",
        traducao: "Açoite",
        classe: "Substantivo Masculino • H7752",
        sefardita: { translit: "Shót", som: "SHÓT", fala: "SHÓT", tts: "שוט", mp3: "" },
        tiberiana: { translit: "Šôṭ", som: "SHÔṬ", fala: "SHÔṬ", tts: "שוט", mp3: "" },
        explicacao: "O chicote ou látego usado para castigar. O provérbio diz que o açoite é para o cavalo e a vara para as costas do insensato (Pv 26.3), e Naum ouve o estalo do açoite na queda de Nínive (Na 3.2)."
      },
      {
        id: "qerats",
        original: "קְרַץ",
        traducao: "Acusado / Acusação",
        classe: "Aramaico (Daniel) • H7170",
        sefardita: { translit: "Keráts (aramaico)", som: "ke-RÁTS", fala: "ke-RÁTS", tts: "קרץ", mp3: "" },
        tiberiana: { translit: "Qəraṣ (aramaico)", som: "qə-RAṢ", fala: "qə-RAṢ", tts: "קרץ", mp3: "" },
        explicacao: "Em Daniel, escrito em aramaico, acusar é dito com uma imagem forte: comer os pedaços de alguém, isto é, caluniar para destruir. Foi assim que acusaram Daniel diante do rei (Dn 6.4-24)."
      },
      {
        id: "diabolos",
        original: "διάβολος",
        traducao: "Acusador",
        classe: "Adjetivo Grego • G1228",
        sefardita: { translit: "Diábolos (grego)", som: "di-Á-bo-los", fala: "di-Á-bo-los", tts: "διάβολος", mp3: "" },
        tiberiana: { translit: "Diábolos (grego)", som: "di-Á-bo-los", fala: "di-Á-bo-los", tts: "διάβολος", mp3: "" },
        explicacao: "O caluniador, quem acusa para difamar. Paulo condena esse espírito acusador nas pessoas (2Tm 3.3; Tt 2.3) e a mesma palavra é o título do Diabo, o acusador dos irmãos (Ap 12.10)."
      },
      {
        id: "qesem",
        original: "קֶסֶם",
        traducao: "Adivinhação / Adivinhador",
        classe: "Substantivo Masculino • H7081",
        sefardita: { translit: "Késem", som: "KÉ-sem", fala: "KÉ-sem", tts: "קסם", mp3: "" },
        tiberiana: { translit: "Qesem", som: "QÉ-sem", fala: "QÉ-sem", tts: "קסם", mp3: "" },
        explicacao: "A prática de buscar respostas ocultas por sortes, sinais ou espíritos, e quem a exerce é o adivinhador. A Lei proíbe a adivinhação em Israel (Dt 18.10-14): o povo devia ouvir a Deus, não os adivinhos."
      },
      {
        id: "shaba",
        original: "שָׁבַע",
        traducao: "Adjurar / Fazer jurar",
        classe: "Verbo • H7650",
        sefardita: { translit: "Shavá", som: "sha-VÁ", fala: "sha-VÁ", tts: "שבע", mp3: "" },
        tiberiana: { translit: "Šāḇaʿ", som: "shā-ḆAʿ", fala: "shā-ḆAʿ", tts: "שבע", mp3: "" },
        explicacao: "Jurar, e na forma causativa, fazer alguém jurar sob invocação de Deus: adjurar. Saul adjurou o povo a não comer até o fim da batalha (1Sm 14.24), e o sumo sacerdote adjurou Jesus a dizer se era o Cristo (Mt 26.63)."
      },
      {
        id: "ezer",
        original: "עֵזֶר",
        traducao: "Adjutora / Esposa",
        classe: "Substantivo Masculino • H5828",
        sefardita: { translit: "Ézer", som: "É-zer", fala: "É-zer", tts: "עזר", mp3: "" },
        tiberiana: { translit: "ʿĒzer", som: "ʿĒ-zer", fala: "ʿĒ-zer", tts: "עזר", mp3: "" },
        explicacao: "Ajuda forte e correspondente. Deus disse que faria para o homem uma adjutora que lhe fosse idônea (Gn 2.18): não uma serva inferior, mas uma aliada à altura, pois a mesma palavra descreve o socorro do próprio Deus (Sl 121.1-2)."
      },
      {
        id: "proskyneo",
        original: "προσκυνέω",
        traducao: "Adoração",
        classe: "Verbo Grego • G4352",
        sefardita: { translit: "Proskynéō (grego)", som: "pros-ki-NÉ-o", fala: "pros-ki-NÉ-o", tts: "προσκυνέω", mp3: "" },
        tiberiana: { translit: "Proskynéō (grego)", som: "pros-ki-NÉ-o", fala: "pros-ki-NÉ-o", tts: "προσκυνέω", mp3: "" },
        explicacao: "Prostrar-se em reverência e adorar. O oficial etíope tinha ido a Jerusalém para adorar (At 8.27), e Jesus ensina que os verdadeiros adoradores adoram o Pai em espírito e em verdade (Jo 4.23-24)."
      },
      {
        id: "naaf",
        original: "נָאַף",
        traducao: "Adultério",
        classe: "Verbo • H5003",
        sefardita: { translit: "Naáf", som: "na-ÁF", fala: "na-ÁF", tts: "נאף", mp3: "" },
        tiberiana: { translit: "Nāʾap̄", som: "nā-ʾĀF", fala: "nā-ʾĀF", tts: "נאף", mp3: "" },
        explicacao: "Quebrar a fidelidade do casamento com outra pessoa. É o sétimo mandamento: não adulterarás (Êx 20.14). Os profetas usam a mesma palavra para a infidelidade de Israel para com Deus."
      },
      {
        id: "satan",
        original: "שָׂטָן",
        traducao: "Adversário",
        classe: "Substantivo Masculino • H7854",
        sefardita: { translit: "Satán", som: "sa-TÁN", fala: "sa-TÁN", tts: "שטן", mp3: "" },
        tiberiana: { translit: "Śāṭān", som: "śā-ṬĀN", fala: "śā-ṬĀN", tts: "שטן", mp3: "" },
        explicacao: "O opositor, quem se levanta contra. Com o artigo definido, é o título de Satanás, o grande adversário de Deus e do seu povo, como no livro de Jó (Jó 1.6-12)."
      },
      {
        id: "parakletos",
        original: "παράκλητος",
        traducao: "Advogado / Consolador",
        classe: "Substantivo Grego • G3875",
        sefardita: { translit: "Paráklētos (grego)", som: "pa-RÁ-cle-tos", fala: "pa-RÁ-cle-tos", tts: "παράκλητος", mp3: "" },
        tiberiana: { translit: "Paráklētos (grego)", som: "pa-RÁ-cle-tos", fala: "pa-RÁ-cle-tos", tts: "παράκλητος", mp3: "" },
        explicacao: "Quem é chamado para estar ao lado e defender: advogado, consolador, ajudador. Jesus promete outro Consolador, o Espírito Santo (Jo 14.16-17), e João chama o próprio Jesus de nosso Advogado junto ao Pai (1Jo 2.1)."
      },
      {
        id: "oni",
        original: "עֳנִי",
        traducao: "Aflição 1 — miséria e opressão",
        classe: "Substantivo Masculino • H6040",
        sefardita: { translit: "Oní", som: "o-NÍ", fala: "o-NÍ", tts: "עני", mp3: "" },
        tiberiana: { translit: "ʿŎnî", som: "ʿo-NÎ", fala: "ʿo-NÎ", tts: "עני", mp3: "" },
        explicacao: "A miséria de quem é esmagado pela opressão e pela pobreza. O Salmo 107 descreve os que estavam assentados em trevas e aflição, presos em ferros (Sl 107.10), e Deus os livrou."
      },
      {
        id: "tugah",
        original: "תּוּגָה",
        traducao: "Aflição 2 — tristeza da alma",
        classe: "Substantivo Feminino • H8424",
        sefardita: { translit: "Tugá", som: "tu-GÁ", fala: "tu-GÁ", tts: "תוגה", mp3: "" },
        tiberiana: { translit: "Tûḡāh", som: "tû-ḠĀH", fala: "tû-ḠĀH", tts: "תוגה", mp3: "" },
        explicacao: "A tristeza pesada que consome por dentro. O salmista diz que a sua alma se consome de tristeza e pede a Deus que o fortaleça segundo a sua Palavra (Sl 119.28)."
      },
      {
        id: "taba",
        original: "טָבַע",
        traducao: "Afogar-se / Afundar",
        classe: "Verbo • H2883",
        sefardita: { translit: "Tavá", som: "ta-VÁ", fala: "ta-VÁ", tts: "טבע", mp3: "" },
        tiberiana: { translit: "Ṭāḇaʿ", som: "ṭā-ḆAʿ", fala: "ṭā-ḆAʿ", tts: "טבע", mp3: "" },
        explicacao: "Afundar e submergir nas águas. Os carros de Faraó afundaram no Mar Vermelho (Êx 15.4), e Hebreus lembra que os egípcios foram tragados pelo mar ao tentar atravessá-lo (Hb 11.29)."
      },
      {
        id: "agonia",
        original: "ἀγωνία",
        traducao: "Agonia",
        classe: "Substantivo Grego • G74",
        sefardita: { translit: "Agōnía (grego)", som: "a-go-NÍ-a", fala: "a-go-NÍ-a", tts: "ἀγωνία", mp3: "" },
        tiberiana: { translit: "Agōnía (grego)", som: "a-go-NÍ-a", fala: "a-go-NÍ-a", tts: "ἀγωνία", mp3: "" },
        explicacao: "A angústia extrema de quem luta por dentro. No Getsêmani, Jesus, em agonia, orava mais intensamente, e o seu suor se tornou como gotas de sangue (Lc 22.44)."
      },
      {
        id: "agora",
        original: "ἀγορά",
        traducao: "Ágora (praça pública)",
        classe: "Substantivo Grego • G58",
        sefardita: { translit: "Agorá (grego)", som: "a-go-RÁ", fala: "a-go-RÁ", tts: "ἀγορά", mp3: "" },
        tiberiana: { translit: "Agorá (grego)", som: "a-go-RÁ", fala: "a-go-RÁ", tts: "ἀγορά", mp3: "" },
        explicacao: "A praça central da cidade grega, lugar de mercado, debate e reunião pública. Paulo discutia na ágora de Atenas com quem passava (At 17.17), levando a mensagem ao coração da vida da cidade."
      },
      {
        id: "mei-hammarim",
        original: "מֵי הַמָּרִים",
        traducao: "Água amarga / Água de ciúmes",
        classe: "Expressão Hebraica • H4325 + H4751",
        sefardita: { translit: "Mei Hamarím", som: "mei ha-ma-RIM", fala: "mei ha-ma-RIM", tts: "מי המרים", mp3: "" },
        tiberiana: { translit: "Mê Hammārîm", som: "mê ham-mā-RÎM", fala: "mê ham-mā-RÎM", tts: "מי המרים", mp3: "" },
        explicacao: "As águas amargas do ritual de Números 5, que a mulher suspeita de adultério bebia diante do sacerdote para que Deus revelasse a verdade. Mar é amargo, a mesma raiz de Mara, onde as águas eram amargas (Êx 15.23)."
      },
      {
        id: "mei-niddah",
        original: "מֵי נִדָּה",
        traducao: "Água da separação",
        classe: "Expressão Hebraica • H4325 + H5079",
        sefardita: { translit: "Mei Nidá", som: "mei ni-DÁ", fala: "mei ni-DÁ", tts: "מי נדה", mp3: "" },
        tiberiana: { translit: "Mê Niddāh", som: "mê nid-DĀH", fala: "mê nid-DĀH", tts: "מי נדה", mp3: "" },
        explicacao: "A água preparada com as cinzas da novilha vermelha para purificar quem tocava num morto (Nm 19.9-21). Separação aqui é a impureza ritual que afastava a pessoa do santuário até ser purificada."
      },
      {
        id: "rhaphis",
        original: "ῥαφίς",
        traducao: "Agulha",
        classe: "Substantivo Grego • G4476",
        sefardita: { translit: "Rhaphís (grego)", som: "ra-FÍS", fala: "ra-FÍS", tts: "ῥαφίς", mp3: "" },
        tiberiana: { translit: "Rhaphís (grego)", som: "ra-FÍS", fala: "ra-FÍS", tts: "ῥαφίς", mp3: "" },
        explicacao: "A agulha de costura. Jesus usa a imagem impossível do camelo passar pelo fundo de uma agulha para mostrar a dificuldade do rico entrar no Reino de Deus (Mt 19.24)."
      },
      {
        id: "teruah",
        original: "תְּרוּעָה",
        traducao: "Alarido",
        classe: "Substantivo Feminino • H8643",
        sefardita: { translit: "Teruá", som: "te-ru-Á", fala: "te-ru-Á", tts: "תרועה", mp3: "" },
        tiberiana: { translit: "Tərûʿāh", som: "tə-rû-ʿĀH", fala: "tə-rû-ʿĀH", tts: "תרועה", mp3: "" },
        explicacao: "O grito forte e o toque de trombeta: alarido de guerra, de festa ou de aclamação. Foi com alarido e trombetas que caíram os muros de Jericó (Js 6.20), e os Salmos mandam aclamar a Deus com voz de júbilo (Sl 47.1)."
      },
      {
        id: "allegoreo",
        original: "ἀλληγορέω",
        traducao: "Alegoria",
        classe: "Verbo Grego • G238",
        sefardita: { translit: "Allēgoréō (grego)", som: "a-le-go-RÉ-o", fala: "a-le-go-RÉ-o", tts: "ἀλληγορέω", mp3: "" },
        tiberiana: { translit: "Allēgoréō (grego)", som: "a-le-go-RÉ-o", fala: "a-le-go-RÉ-o", tts: "ἀλληγορέω", mp3: "" },
        explicacao: "Falar de um fato como figura de outra realidade. Paulo diz que Sara e Agar são uma alegoria das duas alianças (Gl 4.24): a história é real, mas aponta para um ensino maior."
      },
      {
        id: "sameach",
        original: "שָׂמֵחַ",
        traducao: "Alegre",
        classe: "Adjetivo • H8056",
        sefardita: { translit: "Samêach", som: "sa-MÊ-ach (ch na garganta)", fala: "sa-MÊ-ach", tts: "שמח", mp3: "" },
        tiberiana: { translit: "Śāmēaḥ", som: "śā-MĒ-aḥ", fala: "śā-MĒ-aḥ", tts: "שמח", mp3: "" },
        explicacao: "Quem está alegre e contente diante de Deus. A Lei mandava alegrar-se nas festas com a família e com os necessitados (Dt 16.14): a alegria do povo de Deus é partilhada, não guardada."
      },
      {
        id: "besorah",
        original: "בְּשׂוֹרָה",
        traducao: "Alegres novas / Boas notícias",
        classe: "Substantivo Feminino • H1309",
        sefardita: { translit: "Bessorá", som: "be-so-RÁ", fala: "be-so-RÁ", tts: "בשורה", mp3: "" },
        tiberiana: { translit: "Bəśôrāh", som: "bə-śô-RĀH", fala: "bə-śô-RĀH", tts: "בשורה", mp3: "" },
        explicacao: "A boa notícia que chega e alegra quem a recebe. Isaías celebra os pés do mensageiro que anuncia boas novas de paz e salvação (Is 52.7), imagem que o Novo Testamento aplica ao evangelho."
      },
      {
        id: "simchah",
        original: "שִׂמְחָה",
        traducao: "Alegria / Júbilo",
        classe: "Substantivo Feminino • H8057",
        sefardita: { translit: "Simchá", som: "sim-CHÁ (ch na garganta)", fala: "sim-CHÁ", tts: "שמחה", mp3: "" },
        tiberiana: { translit: "Śimḥāh", som: "śim-ḤĀH", fala: "śim-ḤĀH", tts: "שמחה", mp3: "" },
        explicacao: "A alegria festiva diante de Deus, nas festas, nos cânticos e na presença dele. Neemias declarou que a alegria do Senhor é a força do seu povo (Ne 8.10)."
      },
      {
        id: "pisseach",
        original: "פִּסֵּחַ",
        traducao: "Aleijado / Coxo",
        classe: "Adjetivo • H6455",
        sefardita: { translit: "Pissêach", som: "pi-SÊ-ach (ch na garganta)", fala: "pi-SÊ-ach", tts: "פסח", mp3: "" },
        tiberiana: { translit: "Pissēaḥ", som: "pis-SĒ-aḥ", fala: "pis-SĒ-aḥ", tts: "פסח", mp3: "" },
        explicacao: "Quem não anda bem por defeito nas pernas, o coxo. Mefibosete ficou aleijado dos dois pés (2Sm 9.13), e os profetas anunciam o dia em que o coxo saltará como o cervo (Is 35.6)."
      },
      {
        id: "beged",
        original: "בֶּגֶד",
        traducao: "Aleivosia / Traição",
        classe: "Substantivo Masculino • H899",
        sefardita: { translit: "Bégued", som: "BÉ-gued", fala: "BÉ-gued", tts: "בגד", mp3: "" },
        tiberiana: { translit: "Beḡeḏ", som: "BÉ-ḡeḏ", fala: "BÉ-ḡeḏ", tts: "בגד", mp3: "" },
        explicacao: "A traição escondida, a deslealdade de quem age por baixo dos panos. Isaías lamenta os aleivosos que tratam aleivosamente (Is 24.16). A mesma palavra também significa veste, a cobertura que esconde."
      },
      {
        id: "hallelu-yah",
        original: "הַלְלוּ־יָהּ",
        traducao: "Aleluia",
        classe: "Expressão Hebraica • H1984 + H3050",
        sefardita: { translit: "Halelu-Iá", som: "ha-le-lu-IÁ", fala: "ha-le-lu-IÁ", tts: "הללויה", mp3: "" },
        tiberiana: { translit: "Halləlû-Yāh", som: "hal-lə-lû-YĀH", fala: "hal-lə-lû-YĀH", tts: "הללויה", mp3: "" },
        explicacao: "Louvai ao Senhor: um chamado, no plural, para todo o povo louvar a Deus. Fecha vários Salmos (Sl 150.6) e ecoa no céu em Apocalipse 19. Yah é a forma curta do Nome de Deus."
      },
      {
        id: "berit",
        original: "בְּרִית",
        traducao: "Aliança",
        classe: "Substantivo Feminino • H1285",
        sefardita: { translit: "Berit", som: "be-RIT", fala: "be-RIT", tts: "ברית", mp3: "" },
        tiberiana: { translit: "Bərît", som: "bə-RÎT", fala: "bə-RÎT", tts: "ברית", mp3: "" },
        explicacao: "O pacto solene entre Deus e o seu povo, com promessas e compromissos dos dois lados. O 'e' inicial é uma vogal bem curta, quase só um apoio para a consoante."
      },
      {
        id: "ahavah",
        original: "אַהֲבָה",
        traducao: "Amor",
        classe: "Substantivo Feminino",
        sefardita: { translit: "Ahavá", som: "a-ha-VÁ", fala: "a-ha-VÁ", tts: "אהבה", mp3: "" },
        tiberiana: { translit: "ʾAhăḇāh", som: "ʾa-ha-VĀ", fala: "ʾa-ha-VĀ", tts: "אהבה", mp3: "" },
        explicacao: "No Tiberiano, começa com leve trava na garganta (Alef), o H do meio é bem soprado e o 'a' final é longo, sem som de H."
      },
      {
        id: "lev",
        original: "לֵב",
        traducao: "Coração",
        classe: "Substantivo Masculino • H3820",
        sefardita: { translit: "Lev", som: "LÉV", fala: "LÉV", tts: "לב", mp3: "" },
        tiberiana: { translit: "Lēḇ", som: "LĒV", fala: "LĒV", tts: "לב", mp3: "" },
        explicacao: "No hebraico, o coração é o centro da pessoa: sentimento, vontade e pensamento juntos, não só emoção. O Bet sem ponto tem som de V."
      },
      {
        id: "tzelav",
        original: "צְלָב",
        traducao: "Cruz",
        classe: "Substantivo (Pós-bíblico)",
        sefardita: { translit: "Tzeláv", som: "tze-LÁV", fala: "tze-LÁV", tts: "צלב", mp3: "" },
        tiberiana: { translit: "Ṣəlaḇ", som: "ṣə-LĀV", fala: "ṣə-LĀV", tts: "צלב", mp3: "" },
        explicacao: "No Tiberiano, o Tsade (צ) é enfático no céu da boca e o 'e' inicial (Sheva) é uma vogal neutra ultrabreve."
      },
      {
        id: "elohim",
        original: "אֱלֹהִים",
        traducao: "Deus",
        classe: "Substantivo Masculino (forma plural) • H430",
        sefardita: { translit: "Elohim", som: "e-lo-HIM", fala: "e-lo-HIM", tts: "אלהים", mp3: "" },
        tiberiana: { translit: "ʾĔlōhîm", som: "ʾe-lō-HÎM", fala: "ʾe-lō-HÎM", tts: "אלהים", mp3: "" },
        explicacao: "Nome comum para Deus no Antigo Testamento. A forma é plural, mas, falando do Deus de Israel, o verbo que acompanha costuma ir no singular: um só Deus. O H do meio é soprado."
      },
      {
        id: "ruach",
        original: "רוּחַ",
        traducao: "Espírito / Sopro / Vento",
        classe: "Substantivo Feminino • H7307",
        sefardita: { translit: "Rúach", som: "RÚ-ach (ch na garganta)", fala: "RÚ-ach", tts: "רוח", mp3: "" },
        tiberiana: { translit: "Rûaḥ", som: "RÛ-aḥ", fala: "RÛ-aḥ", tts: "רוח", mp3: "" },
        explicacao: "Palavra comum com três sentidos ligados: vento, sopro e espírito. O contexto é que decide qual sentido vale em cada versículo. O som final sai do fundo da garganta."
      },
      {
        id: "emunah",
        original: "אֱמוּנָה",
        traducao: "Fé / Fidelidade",
        classe: "Substantivo Feminino • H530",
        sefardita: { translit: "Emuná", som: "e-mu-NÁ", fala: "e-mu-NÁ", tts: "אמונה", mp3: "" },
        tiberiana: { translit: "ʾĔmûnāh", som: "ʾe-mû-NĀH", fala: "ʾe-mû-NĀH", tts: "אמונה", mp3: "" },
        explicacao: "A ideia de fundo é firmeza: fé é confiar com firmeza, e fidelidade é permanecer firme. Da mesma raiz vem a palavra amém, que confirma: é firme, é verdade."
      },
      {
        id: "kavod",
        original: "כָּבוֹד",
        traducao: "Glória",
        classe: "Substantivo Masculino • H3519",
        sefardita: { translit: "Kavód", som: "ka-VÓD", fala: "ka-VÓD", tts: "כבוד", mp3: "" },
        tiberiana: { translit: "Kāḇôḏ", som: "kā-VÔDH", fala: "kā-VÔDH", tts: "כבוד", mp3: "" },
        explicacao: "A ideia de fundo é peso: a glória de Deus é a sua presença com peso e honra, não leve nem vazia. O Kaf sem ponto vira som de V nos dois sistemas."
      },
      {
        id: "torah",
        original: "תּוֹרָה",
        traducao: "Instrução / Lei",
        classe: "Substantivo Feminino • H8451",
        sefardita: { translit: "Torá", som: "to-RÁ", fala: "to-RÁ", tts: "תורה", mp3: "" },
        tiberiana: { translit: "Tôrāh", som: "tō-RĀH", fala: "tō-RĀH", tts: "תורה", mp3: "" },
        explicacao: "Antes de lei, é instrução e ensino: a direção que Deus dá ao seu povo para viver. O 'a' final é longo no Tiberiano, sem som de H."
      },
      {
        id: "mishpat",
        original: "מִשְׁפָּט",
        traducao: "Juízo / Direito",
        classe: "Substantivo Masculino • H4941",
        sefardita: { translit: "Mishpát", som: "mish-PÁT", fala: "mish-PÁT", tts: "משפט", mp3: "" },
        tiberiana: { translit: "Mišpāṭ", som: "mish-PĀṬ", fala: "mish-PĀṬ", tts: "משפט", mp3: "" },
        explicacao: "A decisão justa, o direito de cada um e também o julgamento que põe as coisas no lugar. O T final é enfático, articulado com a língua mais tensa."
      },
      {
        id: "tsedaqah",
        original: "צְדָקָה",
        traducao: "Justiça",
        classe: "Substantivo Feminino • H6666",
        sefardita: { translit: "Tsedaká", som: "tse-da-KÁ", fala: "tse-da-KÁ", tts: "צדקה", mp3: "" },
        tiberiana: { translit: "Ṣəḏāqāh", som: "ṣə-dhā-QĀH", fala: "ṣə-dhā-QĀH", tts: "צדקה", mp3: "" },
        explicacao: "Retidão nas relações: fazer o que é certo diante de Deus e do próximo. No Tiberiano, o Qof sai do fundo da garganta e o 'a' final é longo, sem som de H."
      },
      {
        id: "chesed",
        original: "חֵסֵד",
        traducao: "Misericórdia leal",
        classe: "Substantivo Masculino • H2617",
        sefardita: { translit: "Chésed", som: "CHÉ-sed (ch na garganta)", fala: "CHÉ-sed", tts: "חסד", mp3: "" },
        tiberiana: { translit: "Ḥeseḏ", som: "ḤÉ-seḏ", fala: "ḤÉ-seḏ", tts: "חסד", mp3: "" },
        explicacao: "Não é misericórdia genérica: é o amor leal de quem mantém a aliança, a bondade firme de Deus para com o seu povo. Começa com som de garganta e termina com o D suavizado no Tiberiano."
      },
      {
        id: "yhwh",
        original: "יְהֹוָה",
        traducao: "O Senhor (o Nome)",
        classe: "Nome próprio de Deus • H3068",
        sefardita: { translit: "YHWH (lê-se Adonai)", som: "a-do-NAI", fala: "a-do-NAI", tts: "אדוני", mp3: "" },
        tiberiana: { translit: "YHWH (lê-se Adonai)", som: "a-do-NAI", fala: "a-do-NAI", tts: "אדוני", mp3: "" },
        explicacao: "É o Nome próprio de Deus, escrito com quatro consoantes. Por reverência, ele não se pronuncia na leitura: diz-se Adonai, que significa O Senhor. A pronúncia original exata não é afirmada aqui."
      },
      {
        id: "davar",
        original: "דָּבָר",
        traducao: "Palavra",
        classe: "Substantivo Masculino • H1697",
        sefardita: { translit: "Davár", som: "da-VÁR", fala: "da-VÁR", tts: "דבר", mp3: "" },
        tiberiana: { translit: "Dāḇār", som: "dā-VĀR", fala: "dā-VĀR", tts: "דבר", mp3: "" },
        explicacao: "Palavra, e também a coisa ou o assunto de que se fala: no hebraico, a palavra de Deus não é só som, ela acontece. O Bet sem ponto tem som de V."
      },
      {
        id: "shalom",
        original: "שָׁלוֹם",
        traducao: "Paz / Inteireza",
        classe: "Substantivo Masculino",
        sefardita: { translit: "Shalóm", som: "sha-LÓM", fala: "sha-LÓM", tts: "שלום", mp3: "" },
        tiberiana: { translit: "Šālôm", som: "shā-LÔM", fala: "shā-LÔM", tts: "שלום", mp3: "" },
        explicacao: "Consoantes iguais nos dois sistemas, mas no Tiberiano o primeiro 'a' é mais arredondado e o 'o' final é fechado e prolongado."
      },
      {
        id: "malkut",
        original: "מַלְכוּת",
        traducao: "Reino",
        classe: "Substantivo Feminino • H4438",
        sefardita: { translit: "Malchút", som: "mal-CHÚT (ch na garganta)", fala: "mal-CHÚT", tts: "מלכות", mp3: "" },
        tiberiana: { translit: "Malkût", som: "mal-KÛT", fala: "mal-KÛT", tts: "מלכות", mp3: "" },
        explicacao: "O reinado, o governo do rei e o domínio onde ele reina. Repare na diferença: no Sefardita o Kaf sem ponto soa na garganta; no Tiberiano, continua som de K."
      },
      {
        id: "yeshuah",
        original: "יְשׁוּעָה",
        traducao: "Salvação",
        classe: "Substantivo Feminino • H3444",
        sefardita: { translit: "Yeshuá", som: "ie-shu-Á", fala: "ie-shu-Á", tts: "ישועה", mp3: "" },
        tiberiana: { translit: "Yəšûʿāh", som: "yə-shû-ʿĀH", fala: "yə-shû-ʿĀH", tts: "ישועה", mp3: "" },
        explicacao: "Livramento, socorro e vitória que vêm de Deus. No Tiberiano, a letra Ayin aperta a garganta antes do 'a' final; no Sefardita esse som quase some."
      },
      {
        id: "kodesh",
        original: "קֹדֶשׁ",
        traducao: "Santidade",
        classe: "Substantivo Masculino",
        sefardita: { translit: "Kódesh", som: "KÓ-desh", fala: "KÓ-desh", tts: "קודש", mp3: "" },
        tiberiana: { translit: "Qōḏeš", som: "QÓ-dhesh", fala: "QÓ-dhesh", tts: "קודש", mp3: "" },
        explicacao: "No Tiberiano, o Qof (ק) sai do fundo da garganta e o Dalet sem dagesh (ד) vibra suavemente como o 'th' de 'this' em inglês."
      },
      {
        id: "kadosh",
        original: "קָדוֹשׁ",
        traducao: "Santo",
        classe: "Adjetivo",
        sefardita: { translit: "Kadósh", som: "ka-DÓSH", fala: "ka-DÓSH", tts: "קדוש", mp3: "" },
        tiberiana: { translit: "Qāḏôš", som: "qā-DHÔSH", fala: "qā-DHÔSH", tts: "קדוש", mp3: "" },
        explicacao: "No Tiberiano, o Q sai do fundo da garganta, o 'a' (Qamats) é longo e arredondado (puxando para um 'ó' aberto) e o D é suavizado."
      },
      {
        id: "chayim",
        original: "חַי",
        traducao: "Vida / Vivo",
        classe: "Adjetivo e Substantivo Masculino • H2416",
        sefardita: { translit: "Chai", som: "CHAI (ch na garganta)", fala: "CHAI", tts: "חי", mp3: "" },
        tiberiana: { translit: "Ḥay", som: "ḤAI", fala: "ḤAI", tts: "חי", mp3: "" },
        explicacao: "Vivo, e também vida. A forma mais conhecida é o plural chayim, vida em plenitude, como em Deus vivo e águas vivas. Começa com som do fundo da garganta."
      }
    ]
  },
  {
    id: "mod-consoantes",
    menuNome: "Aula 01 · Alfabeto e Consoantes",
    grupo: "Nível 1 · Alfabetização e leitura",
    tag: "Aula 01 • Alfabeto",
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
    menuNome: "Aula 02 · Vogais e Sinais",
    grupo: "Nível 1 · Alfabetização e leitura",
    tag: "Aula 02 • Vogais e Sinais",
    titulo: "Vogais Massoréticas (Nikud) por Classe de Som",
    descricao: "Vogais agrupadas por classe de som (A, E, I, O, U), mais o Sheva e os sinais auxiliares. A letra ב aparece apenas como suporte visual para mostrar a posição do sinal.",
    itens: [
      {
        id: "qamats",
        original: "\u05D1\u05B8", /* ב + qamats */
        traducao: "Qamats",
        classe: "Classe A • Longa",
        sefardita: { translit: "A", som: "A (como em 'pato')", fala: "av", tts: "אָב", mp3: "" },
        tiberiana: { translit: "Ā", som: "Ā longo e arredondado (próximo a 'ó' aberto)", fala: "av", tts: "אָב", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa. Exemplo bíblico: אָב (Av = Pai)."
      },
      {
        id: "patach",
        original: "\u05D1\u05B7", /* ב + patach */
        traducao: "Patach",
        classe: "Classe A • Breve",
        sefardita: { translit: "A", som: "A (igual ao Qamats)", fala: "bat", tts: "בַּת", mp3: "" },
        tiberiana: { translit: "A", som: "A breve e aberto", fala: "bat", tts: "בַּת", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: בַּת (Bat = Filha)."
      },
      {
        id: "chatef-patach",
        original: "\u05D1\u05B2", /* ב + chatef patach */
        traducao: "Chatef Patach",
        classe: "Classe A • Ultrabreve",
        sefardita: { translit: "A", som: "A rápido (só em guturais)", fala: "ani", tts: "אֲנִי", mp3: "" },
        tiberiana: { translit: "Ă", som: "Ă ultrabreve", fala: "ani", tts: "אֲנִי", mp3: "" },
        explicacao: "Tipo (Tiberiano): ultrabreve. Exemplo bíblico: אֲנִי (Ani = Eu)."
      },
      {
        id: "tsere-yod",
        original: "\u05D1\u05B5\u05D9", /* ב + tsere + yod */
        traducao: "Tsere Yod",
        classe: "Classe E • Longa (c/ mater)",
        sefardita: { translit: "Ê", som: "Ê (como em 'mesa')", fala: "beit", tts: "בֵּית", mp3: "" },
        tiberiana: { translit: "Ê", som: "Ê longo e fechado", fala: "beit", tts: "בֵּית", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis (o Yod ajuda a marcar a vogal). Exemplo bíblico: בֵּית (Beit = Casa de)."
      },
      {
        id: "tsere",
        original: "\u05D1\u05B5", /* ב + tsere */
        traducao: "Tsere",
        classe: "Classe E • Longa",
        sefardita: { translit: "Ê", som: "Ê (como em 'mesa')", fala: "em", tts: "אֵם", mp3: "" },
        tiberiana: { translit: "Ē", som: "Ē longo e fechado", fala: "em", tts: "אֵם", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa. Exemplo bíblico: אֵם (Em = Mãe)."
      },
      {
        id: "segol",
        original: "\u05D1\u05B6", /* ב + segol */
        traducao: "Segol",
        classe: "Classe E • Breve",
        sefardita: { translit: "É", som: "É (como em 'pedra')", fala: "melekh", tts: "מֶלֶךְ", mp3: "" },
        tiberiana: { translit: "E", som: "E breve e aberto", fala: "melekh", tts: "מֶלֶךְ", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: מֶלֶךְ (Melekh = Rei)."
      },
      {
        id: "chatef-segol",
        original: "\u05D1\u05B1", /* ב + chatef segol */
        traducao: "Chatef Segol",
        classe: "Classe E • Ultrabreve",
        sefardita: { translit: "É", som: "É rápido (só em guturais)", fala: "elohim", tts: "אֱלֹהִים", mp3: "" },
        tiberiana: { translit: "Ĕ", som: "Ĕ ultrabreve", fala: "elohim", tts: "אֱלֹהִים", mp3: "" },
        explicacao: "Tipo (Tiberiano): ultrabreve. Exemplo bíblico: אֱלֹהִים (Elohim = Deus)."
      },
      {
        id: "chireq-yod",
        original: "\u05D1\u05B4\u05D9", /* ב + chireq + yod */
        traducao: "Chireq Yod",
        classe: "Classe I • Longa (c/ mater)",
        sefardita: { translit: "I", som: "I (como em 'vida')", fala: "david", tts: "דָּוִיד", mp3: "" },
        tiberiana: { translit: "Î", som: "Î longo", fala: "david", tts: "דָּוִיד", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis. Exemplo bíblico: דָּוִיד (David = Davi)."
      },
      {
        id: "chireq",
        original: "\u05D1\u05B4", /* ב + chireq */
        traducao: "Chireq",
        classe: "Classe I • Breve",
        sefardita: { translit: "I", som: "I (igual ao Chireq Yod)", fala: "im", tts: "עִם", mp3: "" },
        tiberiana: { translit: "I", som: "I breve", fala: "im", tts: "עִם", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: עִם (Im = Com)."
      },
      {
        id: "cholem-vav",
        original: "\u05D1\u05D5\u05B9", /* ב + vav + cholem */
        traducao: "Cholem Vav",
        classe: "Classe O • Longa (c/ mater)",
        sefardita: { translit: "Ô", som: "Ô (como em 'bolo')", fala: "tov", tts: "טוֹב", mp3: "" },
        tiberiana: { translit: "Ô", som: "Ô longo", fala: "tov", tts: "טוֹב", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis (o Vav ajuda a marcar a vogal). Exemplo bíblico: טוֹב (Tov = Bom)."
      },
      {
        id: "cholem",
        original: "\u05D1\u05B9", /* ב + cholem */
        traducao: "Cholem",
        classe: "Classe O • Longa",
        sefardita: { translit: "Ô", som: "Ô (igual ao Cholem Vav)", fala: "lo", tts: "לֹא", mp3: "" },
        tiberiana: { translit: "Ō", som: "Ō longo", fala: "lo", tts: "לֹא", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa. Exemplo bíblico: לֹא (Lo = Não)."
      },
      {
        id: "qamats-chatuf",
        original: "\u05D1\u05B8", /* ב + qamats (mesmo sinal do Qamats) */
        traducao: "Qamats Chatuf",
        classe: "Classe O • Breve",
        sefardita: { translit: "Ó", som: "Ó (como em 'porta')", fala: "kol", tts: "כָּל", mp3: "" },
        tiberiana: { translit: "O", som: "O breve (em sílaba fechada sem acento)", fala: "kol", tts: "כָּל", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Tem o mesmo desenho do Qamats; o que decide é a sílaba: fechada e sem acento. Exemplo bíblico: כָּל־ (Kol- = Todo)."
      },
      {
        id: "chatef-qamats",
        original: "\u05D1\u05B3", /* ב + chatef qamats */
        traducao: "Chatef Qamats",
        classe: "Classe O • Ultrabreve",
        sefardita: { translit: "Ó", som: "Ó rápido (só em guturais)", fala: "choli", tts: "חֳלִי", mp3: "" },
        tiberiana: { translit: "Ŏ", som: "Ŏ ultrabreve", fala: "choli", tts: "חֳלִי", mp3: "" },
        explicacao: "Tipo (Tiberiano): ultrabreve. Exemplo bíblico: חֳלִי (Choli = Doença)."
      },
      {
        id: "shureq",
        original: "\u05D1\u05D5\u05BC", /* ב + vav + dagesh (shureq) */
        traducao: "Shureq",
        classe: "Classe U • Longa (c/ mater)",
        sefardita: { translit: "U", som: "U (como em 'lua')", fala: "ruach", tts: "רוּחַ", mp3: "" },
        tiberiana: { translit: "Û", som: "Û longo", fala: "ruach", tts: "רוּחַ", mp3: "" },
        explicacao: "Tipo (Tiberiano): longa, com mater lectionis (o Vav com ponto). Exemplo bíblico: רוּחַ (Ruach = Espírito)."
      },
      {
        id: "qibbuts",
        original: "\u05D1\u05BB", /* ב + qibbuts */
        traducao: "Qibbuts",
        classe: "Classe U • Breve",
        sefardita: { translit: "U", som: "U (igual ao Shureq)", fala: "shulchan", tts: "שֻׁלְחָן", mp3: "" },
        tiberiana: { translit: "U", som: "U breve", fala: "shulchan", tts: "שֻׁלְחָן", mp3: "" },
        explicacao: "Tipo (Tiberiano): breve. Exemplo bíblico: שֻׁלְחָן (Shulchan = Mesa)."
      }
,
      {
        id: "sheva-sonoro",
        original: "\u05D1\u05B0", /* ב + sheva */
        traducao: "Sheva Sonoro",
        classe: "Auxiliar • Semivogal",
        sefardita: { translit: "ə", som: "Som de E muito curto no início da sílaba", fala: "bereshit", tts: "בְּרֵאשִׁית", mp3: "" },
        tiberiana: { translit: "ə", som: "Som de E muito curto no início da sílaba", fala: "bereshit", tts: "בְּרֵאשִׁית", mp3: "" },
        explicacao: "Exemplo bíblico: בְּרֵאשִׁית (Bereshit)."
      },
      {
        id: "sheva-mudo",
        original: "\u05D1\u05B0", /* ב + sheva */
        traducao: "Sheva Mudo",
        classe: "Auxiliar • Divisor",
        sefardita: { translit: "—", som: "Sem som; apenas fecha a sílaba", fala: "malkah", tts: "מַלְכָּה", mp3: "" },
        tiberiana: { translit: "—", som: "Sem som; apenas fecha a sílaba", fala: "malkah", tts: "מַלְכָּה", mp3: "" },
        explicacao: "Exemplo bíblico: מַלְכָּה (Mal-kah)."
      },
      {
        id: "daguesh",
        original: "\u05D1\u05BC", /* ב + dagesh */
        traducao: "Daguesh",
        classe: "Auxiliar • Ponto interno",
        sefardita: { translit: "·", som: "Nas Begadkefat endurece o som; nas demais dobra a consoante", fala: "hammelekh", tts: "הַמֶּלֶךְ", mp3: "" },
        tiberiana: { translit: "·", som: "Nas Begadkefat endurece o som; nas demais dobra a consoante", fala: "hammelekh", tts: "הַמֶּלֶךְ", mp3: "" },
        explicacao: "Exemplo bíblico: הַמֶּלֶךְ (Ham-me-lekh)."
      }
    ]
  },
  {
    "id": "mod-leitura",
    "menuNome": "Lição 2.5 · Divisão Silábica e Tonicidade",
    "grupo": "Nível 1 · Alfabetização e leitura",
    "tag": "Lição 2.5 • Milra e Milel",
    "titulo": "Divisão Silábica e Regras de Tonicidade (Milra e Milel)",
    "descricao": "Oito cartões para fechar a mecânica de leitura do Nível 1: a regra de ouro da sílaba, sílaba aberta e fechada, Milra e Milel, Qamets Hatuf, o Maqqef e a leitura completa de Gênesis 1.1 sílaba por sílaba.",
    "itens": [
      {
        "id": "sil-regra-ouro",
        "original": "דָּבָר",
        "traducao": "Regra de Ouro: a sílaba começa com consoante",
        "classe": "2.5 · Divisão Silábica",
        "sefardita": {
          "translit": "Da-VAR (da-var)",
          "som": "Toda sílaba começa com consoante",
          "fala": "Toda sílaba começa com consoante",
          "tts": "דבר",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Dā-ḇār",
          "som": "Toda sílaba começa com consoante",
          "fala": "Toda sílaba começa com consoante",
          "tts": "דבר",
          "mp3": ""
        },
        "explicacao": "Em hebraico, nenhuma sílaba começa com vogal solta: cada sílaba abre com uma consoante. דָּבָר, palavra, divide-se dā-ḇār, com a tônica na última (Gn 15.1 traz a forma com artigo, הַדָּבָר, ha-da-VAR: “veio a palavra do Senhor a Abrão”). A exceção aparente é a conjunção “e” antes de letra labial (ב, ו, מ, פ) ou de shevá: o Vav vira vogal ū (Shureq) e a palavra começa com som de vogal, como וּבְנֵי, ū-ḇə-nê, “e os filhos de” (Gn 10.23). Nas duas tradições a divisão é a mesma."
      },
      {
        "id": "sil-aberta",
        "original": "שָׁלוֹם",
        "traducao": "Sílaba Aberta (CV)",
        "classe": "2.5 · Divisão Silábica",
        "sefardita": {
          "translit": "Sha-LOM (sha-lom)",
          "som": "Sílaba aberta termina em vogal",
          "fala": "Sílaba aberta termina em vogal",
          "tts": "שלום",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Šā-lôm",
          "som": "Sílaba aberta termina em vogal",
          "fala": "Sílaba aberta termina em vogal",
          "tts": "שלום",
          "mp3": ""
        },
        "explicacao": "Sílaba aberta é consoante + vogal, sem consoante fechando: ela prefere vogal longa. Em שָׁלוֹם, paz, a primeira sílaba é aberta e longa, šā-, e a segunda, fechada e tônica, -lôm. Em Gn 29.6 a forma vem com o ה interrogativo: הֲשָׁלוֹם לוֹ, “vai tudo bem com ele?”. A leitura Sefardita e a Tiberiana coincidem na divisão; muda só a coloração das vogais longas."
      },
      {
        "id": "sil-fechada",
        "original": "מִדְבָּר",
        "traducao": "Sílaba Fechada (CVC)",
        "classe": "2.5 · Divisão Silábica",
        "sefardita": {
          "translit": "Mid-BAR (mid-bar)",
          "som": "Sílaba fechada átona pede vogal curta",
          "fala": "Sílaba fechada átona pede vogal curta",
          "tts": "מדבר",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Miḏ-bār",
          "som": "Sílaba fechada átona pede vogal curta",
          "fala": "Sílaba fechada átona pede vogal curta",
          "tts": "מדבר",
          "mp3": ""
        },
        "explicacao": "Sílaba fechada termina em consoante: consoante + vogal + consoante. Quando ela é átona (sem o acento), a vogal é curta. מִדְבָּר, deserto, divide-se miḏ-bār: a primeira sílaba, fechada e átona, leva o Hireq curto; a tônica cai na última. Em Êx 3.1 a forma vem com artigo: אֶל־הַמִּדְבָּר, “para o deserto”, com Daguesh Forte no Mem depois do artigo. Sefardita e Tiberiana dividem igual."
      },
      {
        "id": "sil-milra",
        "original": "בָּרָא / אֱלֹהִים",
        "traducao": "Milra: tônica na última sílaba",
        "classe": "2.5 · Tonicidade",
        "sefardita": {
          "translit": "Ba-RA / E-lo-HIM",
          "som": "Milra = acento na última sílaba",
          "fala": "Milra = acento na última sílaba",
          "tts": "ברא אלהים",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Bā-rā / ʾĔlōhîm",
          "som": "Milra = acento na última sílaba",
          "fala": "Milra = acento na última sílaba",
          "tts": "ברא אלהים",
          "mp3": ""
        },
        "explicacao": "Milra é a tonicidade padrão do hebraico: o acento cai na última sílaba, como na maioria das palavras. É o caso logo na abertura da Bíblia (Gn 1.1): בָּרָא, bā-RĀ, “criou”, e אֱלֹהִים, ʾĕ-lō-HÎM, “Deus”. Ao ler uma palavra nova, aposte primeiro na última sílaba; só desloque o acento quando a forma for conhecida como Milel. As duas tradições acentuam no mesmo lugar."
      },
      {
        "id": "sil-milel",
        "original": "מֶלֶךְ / הָאָרֶץ",
        "traducao": "Milel: tônica na penúltima sílaba",
        "classe": "2.5 · Tonicidade",
        "sefardita": {
          "translit": "ME-lekh / Ha-A-rets",
          "som": "Milel = acento na penúltima sílaba",
          "fala": "Milel = acento na penúltima sílaba",
          "tts": "מלך הארץ",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Meleḵ / Hā-ʾāreṣ",
          "som": "Milel = acento na penúltima sílaba",
          "fala": "Milel = acento na penúltima sílaba",
          "tts": "מלך הארץ",
          "mp3": ""
        },
        "explicacao": "Milel é o acento na penúltima sílaba. Acontece sobretudo nos substantivos segolados, de duas sílabas com Segol: מֶלֶךְ, ME-lekh, rei (Gn 14.18: מֶלֶךְ שָׁלֵם, “rei de Salém”), e אֶרֶץ, terra, que em Gn 1.1 vem com artigo, הָאָרֶץ, hā-ʾĀ-rets, com a tônica na penúltima. Reconhecer o padrão segolado evita acentuar a última sílaba onde o hebraico não acentua. Sefardita e Tiberiana coincidem."
      },
      {
        "id": "sil-qamets-hatuf",
        "original": "חָכְמָה / כָּל־",
        "traducao": "Qamets × Qamets Hatuf",
        "classe": "2.5 · Tonicidade",
        "sefardita": {
          "translit": "Khokh-MA / Kol-",
          "som": "Sílaba fechada átona: o sinal ָ soa “o” breve",
          "fala": "Sílaba fechada átona: o sinal ָ soa “o” breve",
          "tts": "חכמה כל",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Ḥokh-māh / Kol-",
          "som": "Sílaba fechada átona: o sinal ָ soa “o” breve",
          "fala": "Sílaba fechada átona: o sinal ָ soa “o” breve",
          "tts": "חכמה כל",
          "mp3": ""
        },
        "explicacao": "O mesmo sinal ָ pode soar “a” longo (Qamets) ou “o” breve (Qamets Hatuf), e quem decide é a sílaba: em sílaba fechada e átona, ele é “o” breve. חָכְמָה, sabedoria, lê-se ḥokh-MĀH, não ḥakh-māh (Pv 1.2: לָדַעַת חָכְמָה, “para conhecer a sabedoria”). O mesmo vale para כָּל־, kol-, “todo”, ligado pelo Maqqef à palavra seguinte (Gn 1.21: כָּל־נֶפֶשׁ, kol-NE-fesh, “todo ser vivente”). Nas duas tradições a regra é a mesma."
      },
      {
        "id": "sil-maqqef",
        "original": "וּבְכָל־הָאָרֶץ",
        "traducao": "O Maqqef: uma só unidade de acentuação",
        "classe": "2.5 · Tonicidade",
        "sefardita": {
          "translit": "U-ve-khol-ha-A-rets",
          "som": "Maqqef liga palavras sob um só acento",
          "fala": "Maqqef liga palavras sob um só acento",
          "tts": "ובכל הארץ",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Ū-ḇə-ḵol-hā-ʾāreṣ",
          "som": "Maqqef liga palavras sob um só acento",
          "fala": "Maqqef liga palavras sob um só acento",
          "tts": "ובכל הארץ",
          "mp3": ""
        },
        "explicacao": "O Maqqef (־) é o hífen hebraico: ele liga duas ou mais palavras numa única unidade de acentuação. A palavra antes do Maqqef perde o acento próprio e sua vogal encurta. Em Gn 1.26, וּבְכָל־הָאָרֶץ, ū-ḇə-khol-hā-ʾĀ-rets, “e sobre toda a terra”, o acento principal do conjunto cai em ʾĀ, e כָּל־ fica átono, com o Qamets Hatuf “o” breve do cartão anterior. Leia o conjunto como uma palavra só, sem pausa no hífen."
      },
      {
        "id": "sil-leitura-gn11",
        "original": "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ",
        "traducao": "Leitura Cumulativa: Gênesis 1.1 sílaba por sílaba",
        "classe": "2.5 · Leitura Aplicada",
        "sefardita": {
          "translit": "Be-re-SHIT ba-RA e-lo-HIM ET ha-sha-MA-yim ve-ET ha-A-rets",
          "som": "Leia devagar, acentuando as sílabas em maiúsculas",
          "fala": "Leia devagar, acentuando as sílabas em maiúsculas",
          "tts": "בראשית ברא אלהים את השמים ואת הארץ",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Bə-rēʾ-šît bā-rā ʾĕlōhîm ʾēt haš-šāmayim wəʾēt hā-ʾāreṣ",
          "som": "Leia devagar, acentuando as sílabas em maiúsculas",
          "fala": "Leia devagar, acentuando as sílabas em maiúsculas",
          "tts": "בראשית ברא אלהים את השמים ואת הארץ",
          "mp3": ""
        },
        "explicacao": "Teste de decodificação do Nível 1: o versículo inteiro dividido, com a tônica em maiúsculas. בְּרֵאשִׁית bə-rēʾ-SHÎT, Milra; בָּרָא bā-RĀ, Milra; אֱלֹהִים ʾĕ-lō-HÎM, Milra; אֵת ʾĒT, monossílabo tônico; הַשָּׁמַיִם haš-šā-MA-yim, Milel, com Daguesh Forte no Shin depois do artigo; וְאֵת wə-ʾĒT; הָאָרֶץ hā-ʾĀ-rets, Milel. “No princípio, Deus criou os céus e a terra” (Gn 1.1). Se você leu sem tropeçar, a mecânica de leitura do Nível 1 está de pé."
      }
    ]
  },
  {
    id: "mod-prefixos",
    menuNome: "Aula 04 · Prefixos Inseparáveis",
    grupo: "Nível 2 · Básico",
    tag: "Aula 04 • Prefixos",
    titulo: "Prefixos Inseparáveis",
    descricao: "Artigo definido, conjunção Vav e preposições Be, Ke e Le: pequenas partículas coladas à palavra. Clique em Ouvir ou abra a linha para ler a explicação.",
    itens: [
      {
        id: "artigo",
        original: "הַ־",
        traducao: "Artigo Definido",
        classe: "Prefixo • Artigo",
        sefardita: { translit: "Ha-", som: "O / A / Os / As (+ Daguesh Forte na letra seguinte)", fala: "hammelekh", tts: "הַמֶּלֶךְ", mp3: "" },
        tiberiana: { translit: "Ha-", som: "O / A / Os / As (+ Daguesh Forte na letra seguinte)", fala: "hammelekh", tts: "הַמֶּלֶךְ", mp3: "" },
        explicacao: "Forma: הַ־ (+ Daguesh Forte). Significa: O / A / Os / As. Exemplo: הַמֶּלֶךְ (O rei)."
      },
      {
        id: "conjuncao-vav",
        original: "וְ־",
        traducao: "Conjunção Vav",
        classe: "Prefixo • Conjunção",
        sefardita: { translit: "Ve-", som: "E / Mas", fala: "vehaarets", tts: "וְהָאָרֶץ", mp3: "" },
        tiberiana: { translit: "Ve-", som: "E / Mas", fala: "vehaarets", tts: "וְהָאָרֶץ", mp3: "" },
        explicacao: "Forma: וְ־. Significa: E / Mas. Muda para וּ antes de ב, מ, פ ou Sheva. Exemplo: וְהָאָרֶץ (E a terra)."
      },
      {
        id: "prep-be",
        original: "בְּ־",
        traducao: "Preposição Be",
        classe: "Prefixo • Preposição",
        sefardita: { translit: "Be-", som: "Em / Com / Por", fala: "bereshit", tts: "בְּרֵאשִׁית", mp3: "" },
        tiberiana: { translit: "Be-", som: "Em / Com / Por", fala: "bereshit", tts: "בְּרֵאשִׁית", mp3: "" },
        explicacao: "Forma: בְּ־. Significa: Em / Com / Por. Exemplo: בְּרֵאשִׁית (No princípio)."
      },
      {
        id: "prep-ke",
        original: "כְּ־",
        traducao: "Preposição Ke",
        classe: "Prefixo • Preposição",
        sefardita: { translit: "Ke-", som: "Como / Conforme", fala: "kemelekh", tts: "כְּמֶלֶךְ", mp3: "" },
        tiberiana: { translit: "Ke-", som: "Como / Conforme", fala: "kemelekh", tts: "כְּמֶלֶךְ", mp3: "" },
        explicacao: "Forma: כְּ־. Significa: Como / Conforme. Exemplo: כְּמֶלֶךְ (Como um rei)."
      },
      {
        id: "prep-le",
        original: "לְ־",
        traducao: "Preposição Le",
        classe: "Prefixo • Preposição",
        sefardita: { translit: "Le-", som: "Para / A", fala: "ledavid", tts: "לְדָוִד", mp3: "" },
        tiberiana: { translit: "Le-", som: "Para / A", fala: "ledavid", tts: "לְדָוִד", mp3: "" },
        explicacao: "Forma: לְ־. Significa: Para / A. Exemplo: לְדָוִד (Para Davi)."
      },
      {
        id: "fusao",
        original: "בַּ־ / כַּ־ / לַ־",
        traducao: "Fusão (Preposição + Artigo)",
        classe: "Prefixo • Fusão",
        sefardita: { translit: "Ba- / Ka- / La-", som: "O ה do artigo some e deixa sua vogal na preposição", fala: "babayit", tts: "בַּבַּיִת", mp3: "" },
        tiberiana: { translit: "Ba- / Ka- / La-", som: "O ה do artigo some e deixa sua vogal na preposição", fala: "babayit", tts: "בַּבַּיִת", mp3: "" },
        explicacao: "O ה do artigo desaparece e deixa a sua vogal na preposição. Exemplo: בַּבַּיִת (Na casa)."
      }
    ]
  },
  {
    id: "mod-substantivos",
    menuNome: "Aula 05 · Substantivos",
    grupo: "Nível 2 · Básico",
    tag: "Aula 05 • Substantivos",
    titulo: "Substantivos: Gênero, Número, Dual e Estado Construto",
    descricao: "Veja as terminações de masculino, feminino, plural e dual, e como a posse 'de' é formada pelo estado construto. Exemplos com a palavra סוּס (cavalo).",
    itens: [
      {
        id: "masc-sing",
        original: "סוּס",
        traducao: "Masculino Singular",
        classe: "Gênero e Número",
        sefardita: { translit: "Sus", som: "Sem terminação", tts: "סוּס", mp3: "" },
        tiberiana: { translit: "Sus", som: "Sem terminação", tts: "סוּס", mp3: "" },
        explicacao: "Sem terminação. Exemplo: סוּס (Sus = Cavalo)."
      },
      {
        id: "fem-sing",
        original: "סוּסָה",
        traducao: "Feminino Singular",
        classe: "Gênero e Número",
        sefardita: { translit: "Susah", som: "Terminação ◌ָה ou ◌ֶת", tts: "סוּסָה", mp3: "" },
        tiberiana: { translit: "Susah", som: "Terminação ◌ָה ou ◌ֶת", tts: "סוּסָה", mp3: "" },
        explicacao: "Terminação: ◌ָה ou ◌ֶת. Exemplo: סוּסָה (Susah = Égua)."
      },
      {
        id: "masc-plur",
        original: "סוּסִים",
        traducao: "Masculino Plural",
        classe: "Gênero e Número",
        sefardita: { translit: "Susim", som: "Terminação ◌ִים", tts: "סוּסִים", mp3: "" },
        tiberiana: { translit: "Susim", som: "Terminação ◌ִים", tts: "סוּסִים", mp3: "" },
        explicacao: "Terminação: ◌ִים. Exemplo: סוּסִים (Susim = Cavalos)."
      },
      {
        id: "fem-plur",
        original: "סוּסוֹת",
        traducao: "Feminino Plural",
        classe: "Gênero e Número",
        sefardita: { translit: "Susot", som: "Terminação ◌וֹת", tts: "סוּסוֹת", mp3: "" },
        tiberiana: { translit: "Susot", som: "Terminação ◌וֹת", tts: "סוּסוֹת", mp3: "" },
        explicacao: "Terminação: ◌וֹת. Exemplo: סוּסוֹת (Susot = Éguas)."
      },
      {
        id: "dual",
        original: "יָדַיִם",
        traducao: "Dual (Pares)",
        classe: "Número",
        sefardita: { translit: "Yadayim", som: "Terminação ◌ַיִם", tts: "יָדַיִם", mp3: "" },
        tiberiana: { translit: "Yadayim", som: "Terminação ◌ַיִם", tts: "יָדַיִם", mp3: "" },
        explicacao: "Terminação: ◌ַיִם. Exemplo: יָדַיִם (Yadayim = Duas mãos)."
      },
      {
        id: "construto",
        original: "דְּבַר אֱלֹהִים",
        traducao: "Estado Construto (Posse 'de')",
        classe: "Posse",
        sefardita: { translit: "Devar Elohim", som: "Redução vocálica na primeira palavra", tts: "דְּבַר אֱלֹהִים", mp3: "" },
        tiberiana: { translit: "Devar Elohim", som: "Redução vocálica na primeira palavra", tts: "דְּבַר אֱלֹהִים", mp3: "" },
        explicacao: "Posse 'de': a primeira palavra sofre redução vocálica. Exemplo: דְּבַר אֱלֹהִים (Palavra de Deus)."
      }
    ]
  },
  {
    id: "mod-pronomes",
    menuNome: "Aula 06 · Pronomes e Sufixos",
    grupo: "Nível 2 · Básico",
    tag: "Aula 06 • Pronomes",
    titulo: "Pronomes Pessoais e Sufixos Possessivos",
    descricao: "Cada pronome com o sufixo possessivo correspondente. Base de todos os exemplos: סוּס (cavalo).",
    itens: [
      {
        id: "pron-1-sing",
        original: "אֲנִי / אָנֹכִי",
        traducao: "Eu (1ª Singular)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Susi", som: "Sufixo ◌ִי • Meu cavalo", tts: "סוּסִי", mp3: "" },
        tiberiana: { translit: "Susi", som: "Sufixo ◌ִי • Meu cavalo", tts: "סוּסִי", mp3: "" },
        explicacao: "Pronome: אֲנִי / אָנֹכִי (Eu). Sufixo: ◌ִי. Exemplo: סוּסִי (Meu cavalo)."
      },
      {
        id: "pron-2-masc-sing",
        original: "אַתָּה",
        traducao: "Tu, masculino (2ª Masc. Singular)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Suseḵa", som: "Sufixo ◌ְךָ • Teu cavalo", tts: "סוּסְךָ", mp3: "" },
        tiberiana: { translit: "Suseḵa", som: "Sufixo ◌ְךָ • Teu cavalo", tts: "סוּסְךָ", mp3: "" },
        explicacao: "Pronome: אַתָּה (Tu, masc.). Sufixo: ◌ְךָ. Exemplo: סוּסְךָ (Teu cavalo)."
      },
      {
        id: "pron-2-fem-sing",
        original: "אַתְּ",
        traducao: "Tu, feminino (2ª Fem. Singular)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Susech", som: "Sufixo ◌ֵךְ • Teu cavalo", tts: "סוּסֵךְ", mp3: "" },
        tiberiana: { translit: "Susech", som: "Sufixo ◌ֵךְ • Teu cavalo", tts: "סוּסֵךְ", mp3: "" },
        explicacao: "Pronome: אַתְּ (Tu, fem.). Sufixo: ◌ֵךְ. Exemplo: סוּסֵךְ (Teu cavalo)."
      },
      {
        id: "pron-3-masc-sing",
        original: "הוּא",
        traducao: "Ele (3ª Masc. Singular)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Suso", som: "Sufixo ◌וֹ • Cavalo dele", tts: "סוּסוֹ", mp3: "" },
        tiberiana: { translit: "Suso", som: "Sufixo ◌וֹ • Cavalo dele", tts: "סוּסוֹ", mp3: "" },
        explicacao: "Pronome: הוּא (Ele). Sufixo: ◌וֹ. Exemplo: סוּסוֹ (Cavalo dele)."
      },
      {
        id: "pron-3-fem-sing",
        original: "הִיא",
        traducao: "Ela (3ª Fem. Singular)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Susah", som: "Sufixo ◌ָהּ • Cavalo dela", tts: "סוּסָהּ", mp3: "" },
        tiberiana: { translit: "Susah", som: "Sufixo ◌ָהּ • Cavalo dela", tts: "סוּסָהּ", mp3: "" },
        explicacao: "Pronome: הִיא (Ela). Sufixo: ◌ָהּ. Exemplo: סוּסָהּ (Cavalo dela)."
      },
      {
        id: "pron-1-plur",
        original: "אֲנַחְנוּ",
        traducao: "Nós (1ª Plural)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Susenu", som: "Sufixo ◌ֵנוּ • Nosso cavalo", tts: "סוּסֵנוּ", mp3: "" },
        tiberiana: { translit: "Susenu", som: "Sufixo ◌ֵנוּ • Nosso cavalo", tts: "סוּסֵנוּ", mp3: "" },
        explicacao: "Pronome: אֲנַחְנוּ (Nós). Sufixo: ◌ֵנוּ. Exemplo: סוּסֵנוּ (Nosso cavalo)."
      },
      {
        id: "pron-2-masc-plur",
        original: "אַתֶּם",
        traducao: "Vós, masculino (2ª Masc. Plural)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Susechem", som: "Sufixo ◌ְכֶם • Vosso cavalo", tts: "סוּסְכֶם", mp3: "" },
        tiberiana: { translit: "Susechem", som: "Sufixo ◌ְכֶם • Vosso cavalo", tts: "סוּסְכֶם", mp3: "" },
        explicacao: "Pronome: אַתֶּם (Vós, masc.). Sufixo: ◌ְכֶם. Exemplo: סוּסְכֶם (Vosso cavalo)."
      },
      {
        id: "pron-3-masc-plur",
        original: "הֵם / הֵמָּה",
        traducao: "Eles (3ª Masc. Plural)",
        classe: "Pronome + Sufixo • Base סוּס",
        sefardita: { translit: "Susam", som: "Sufixo ◌ָם • Cavalo deles", tts: "סוּסָם", mp3: "" },
        tiberiana: { translit: "Susam", som: "Sufixo ◌ָם • Cavalo deles", tts: "סוּסָם", mp3: "" },
        explicacao: "Pronome: הֵם / הֵמָּה (Eles). Sufixo: ◌ָם. Exemplo: סוּסָם (Cavalo deles)."
      }
    ]
  },
  {
    id: "mod-verbos",
    menuNome: "Aula 07 · Verbos no Qal",
    grupo: "Nível 2 · Básico",
    tag: "Aula 07 • Verbos",
    titulo: "Verbos: Tronco Qal, Perfeito e Imperfeito",
    descricao: "O verbo hebraico não marca tempo (passado/futuro) como o português, mas ASPECTO: ação concluída ou ação incompleta. Exemplos com a raiz ק־ט־ל (matar). No fim, a regra de ouro da narrativa: o Vav conversivo.",
    itens: [
      {
        id: "perf-3ms",
        original: "קָטַל",
        traducao: "Ele matou",
        classe: "Qal Perfeito • 3ª Masc. Singular",
        sefardita: { translit: "Qatal", som: "Sem sufixo", tts: "קָטַל", mp3: "" },
        tiberiana: { translit: "Qatal", som: "Sem sufixo", tts: "קָטַל", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 3ª Masc. Singular. Sem sufixo."
      },
      {
        id: "perf-3fs",
        original: "קָטְלָה",
        traducao: "Ela matou",
        classe: "Qal Perfeito • 3ª Fem. Singular",
        sefardita: { translit: "Qatlah", som: "Sufixo: ◌ָה", tts: "קָטְלָה", mp3: "" },
        tiberiana: { translit: "Qatlah", som: "Sufixo: ◌ָה", tts: "קָטְלָה", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 3ª Fem. Singular. Sufixo: ◌ָה."
      },
      {
        id: "perf-2ms",
        original: "קָטַלְתָּ",
        traducao: "Tu (m.) mataste",
        classe: "Qal Perfeito • 2ª Masc. Singular",
        sefardita: { translit: "Qatalta", som: "Sufixo: ◌תָּ", tts: "קָטַלְתָּ", mp3: "" },
        tiberiana: { translit: "Qatalta", som: "Sufixo: ◌תָּ", tts: "קָטַלְתָּ", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 2ª Masc. Singular. Sufixo: ◌תָּ."
      },
      {
        id: "perf-2fs",
        original: "קָטַלְתְּ",
        traducao: "Tu (f.) mataste",
        classe: "Qal Perfeito • 2ª Fem. Singular",
        sefardita: { translit: "Qatalt", som: "Sufixo: ◌תְּ", tts: "קָטַלְתְּ", mp3: "" },
        tiberiana: { translit: "Qatalt", som: "Sufixo: ◌תְּ", tts: "קָטַלְתְּ", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 2ª Fem. Singular. Sufixo: ◌תְּ."
      },
      {
        id: "perf-1cs",
        original: "קָטַלְתִּי",
        traducao: "Eu matei",
        classe: "Qal Perfeito • 1ª Comum Singular",
        sefardita: { translit: "Qatalti", som: "Sufixo: ◌תִּי", tts: "קָטַלְתִּי", mp3: "" },
        tiberiana: { translit: "Qatalti", som: "Sufixo: ◌תִּי", tts: "קָטַלְתִּי", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 1ª Comum Singular. Sufixo: ◌תִּי."
      },
      {
        id: "perf-3cp",
        original: "קָטְלוּ",
        traducao: "Eles/Elas mataram",
        classe: "Qal Perfeito • 3ª Comum Plural",
        sefardita: { translit: "Qatlu", som: "Sufixo: ◌וּ", tts: "קָטְלוּ", mp3: "" },
        tiberiana: { translit: "Qatlu", som: "Sufixo: ◌וּ", tts: "קָטְלוּ", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 3ª Comum Plural. Sufixo: ◌וּ."
      },
      {
        id: "perf-2mp",
        original: "קְטַלְתֶּם",
        traducao: "Vós (m.) matastes",
        classe: "Qal Perfeito • 2ª Masc. Plural",
        sefardita: { translit: "Qetaltem", som: "Sufixo: ◌תֶּם", tts: "קְטַלְתֶּם", mp3: "" },
        tiberiana: { translit: "Qetaltem", som: "Sufixo: ◌תֶּם", tts: "קְטַלְתֶּם", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 2ª Masc. Plural. Sufixo: ◌תֶּם."
      },
      {
        id: "perf-2fp",
        original: "קְטַלְתֶּן",
        traducao: "Vós (f.) matastes",
        classe: "Qal Perfeito • 2ª Fem. Plural",
        sefardita: { translit: "Qetalten", som: "Sufixo: ◌תֶּן", tts: "קְטַלְתֶּן", mp3: "" },
        tiberiana: { translit: "Qetalten", som: "Sufixo: ◌תֶּן", tts: "קְטַלְתֶּן", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 2ª Fem. Plural. Sufixo: ◌תֶּן."
      },
      {
        id: "perf-1cp",
        original: "קָטַלְנוּ",
        traducao: "Nós matamos",
        classe: "Qal Perfeito • 1ª Comum Plural",
        sefardita: { translit: "Qatalnu", som: "Sufixo: ◌נוּ", tts: "קָטַלְנוּ", mp3: "" },
        tiberiana: { translit: "Qatalnu", som: "Sufixo: ◌נוּ", tts: "קָטַלְנוּ", mp3: "" },
        explicacao: "Perfeito: ação concluída, geralmente traduzida no passado; usa SUFIXOS. Raiz ק־ט־ל (matar). Forma: 1ª Comum Plural. Sufixo: ◌נוּ."
      },
      {
        id: "imp-3ms",
        original: "יִקְטֹל",
        traducao: "Ele matará",
        classe: "Qal Imperfeito • 3ª Masc. Singular",
        sefardita: { translit: "Yiqtol", som: "Prefixo: יִ־", tts: "יִקְטֹל", mp3: "" },
        tiberiana: { translit: "Yiqtol", som: "Prefixo: יִ־", tts: "יִקְטֹל", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 3ª Masc. Singular. Prefixo: יִ־."
      },
      {
        id: "imp-3fs",
        original: "תִּקְטֹל",
        traducao: "Ela matará",
        classe: "Qal Imperfeito • 3ª Fem. Singular",
        sefardita: { translit: "Tiqtol", som: "Prefixo: תִּ־", tts: "תִּקְטֹל", mp3: "" },
        tiberiana: { translit: "Tiqtol", som: "Prefixo: תִּ־", tts: "תִּקְטֹל", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 3ª Fem. Singular. Prefixo: תִּ־."
      },
      {
        id: "imp-2ms",
        original: "תִּקְטֹל",
        traducao: "Tu (m.) matarás",
        classe: "Qal Imperfeito • 2ª Masc. Singular",
        sefardita: { translit: "Tiqtol", som: "Prefixo: תִּ־", tts: "תִּקְטֹל", mp3: "" },
        tiberiana: { translit: "Tiqtol", som: "Prefixo: תִּ־", tts: "תִּקְטֹל", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 2ª Masc. Singular. Prefixo: תִּ־."
      },
      {
        id: "imp-2fs",
        original: "תִּקְטְלִי",
        traducao: "Tu (f.) matarás",
        classe: "Qal Imperfeito • 2ª Fem. Singular",
        sefardita: { translit: "Tiqteli", som: "Prefixo/Sufixo: תִּ־ ... ◌ִי", tts: "תִּקְטְלִי", mp3: "" },
        tiberiana: { translit: "Tiqteli", som: "Prefixo/Sufixo: תִּ־ ... ◌ִי", tts: "תִּקְטְלִי", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 2ª Fem. Singular. Prefixo/Sufixo: תִּ־ ... ◌ִי."
      },
      {
        id: "imp-1cs",
        original: "אֶקְטֹל",
        traducao: "Eu matarei",
        classe: "Qal Imperfeito • 1ª Comum Singular",
        sefardita: { translit: "Eqtol", som: "Prefixo: אֶ־", tts: "אֶקְטֹל", mp3: "" },
        tiberiana: { translit: "Eqtol", som: "Prefixo: אֶ־", tts: "אֶקְטֹל", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 1ª Comum Singular. Prefixo: אֶ־."
      },
      {
        id: "imp-3mp",
        original: "יִקְטְלוּ",
        traducao: "Eles matarão",
        classe: "Qal Imperfeito • 3ª Masc. Plural",
        sefardita: { translit: "Yiqtlu", som: "Prefixo/Sufixo: יִ־ ... ◌וּ", tts: "יִקְטְלוּ", mp3: "" },
        tiberiana: { translit: "Yiqtlu", som: "Prefixo/Sufixo: יִ־ ... ◌וּ", tts: "יִקְטְלוּ", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 3ª Masc. Plural. Prefixo/Sufixo: יִ־ ... ◌וּ."
      },
      {
        id: "imp-3fp",
        original: "תִּקְטֹלְנָה",
        traducao: "Elas matarão",
        classe: "Qal Imperfeito • 3ª Fem. Plural",
        sefardita: { translit: "Tiqtolnah", som: "Prefixo/Sufixo: תִּ־ ... ◌נָה", tts: "תִּקְטֹלְנָה", mp3: "" },
        tiberiana: { translit: "Tiqtolnah", som: "Prefixo/Sufixo: תִּ־ ... ◌נָה", tts: "תִּקְטֹלְנָה", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 3ª Fem. Plural. Prefixo/Sufixo: תִּ־ ... ◌נָה."
      },
      {
        id: "imp-2mp",
        original: "תִּקְטְלוּ",
        traducao: "Vós (m.) matareis",
        classe: "Qal Imperfeito • 2ª Masc. Plural",
        sefardita: { translit: "Tiqtlu", som: "Prefixo/Sufixo: תִּ־ ... ◌וּ", tts: "תִּקְטְלוּ", mp3: "" },
        tiberiana: { translit: "Tiqtlu", som: "Prefixo/Sufixo: תִּ־ ... ◌וּ", tts: "תִּקְטְלוּ", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 2ª Masc. Plural. Prefixo/Sufixo: תִּ־ ... ◌וּ."
      },
      {
        id: "imp-1cp",
        original: "נִקְטֹל",
        traducao: "Nós mataremos",
        classe: "Qal Imperfeito • 1ª Comum Plural",
        sefardita: { translit: "Niqtol", som: "Prefixo: נִ־", tts: "נִקְטֹל", mp3: "" },
        tiberiana: { translit: "Niqtol", som: "Prefixo: נִ־", tts: "נִקְטֹל", mp3: "" },
        explicacao: "Imperfeito: ação incompleta, geralmente traduzida no futuro; usa PREFIXOS. Raiz ק־ט־ל (matar). Forma: 1ª Comum Plural. Prefixo: נִ־."
      },
      {
        id: "vav-imperfeito",
        original: "וַיִּקְטֹל",
        traducao: "Vav + Imperfeito — E ele matou",
        classe: "Vav Conversivo • Regra de Ouro da Narrativa",
        sefardita: { translit: "Vayiqtol", som: "Converte ação incompleta (futuro) em narrativa passada", tts: "וַיִּקְטֹל", mp3: "" },
        tiberiana: { translit: "Vayiqtol", som: "Converte ação incompleta (futuro) em narrativa passada", tts: "וַיִּקְטֹל", mp3: "" },
        explicacao: "Vav + Imperfeito (Vayiqtol): converte uma ação incompleta (futuro) em NARRATIVA PASSADA ('E ele matou'). É a forma mais comum nas histórias do Antigo Testamento. Exemplo: וַיֹּאמֶר אֱלֹהִים = 'E disse Deus'."
      },
      {
        id: "vav-perfeito",
        original: "וְקָטַל",
        traducao: "Vav + Perfeito — E ele matará",
        classe: "Vav Conversivo • Regra de Ouro da Narrativa",
        sefardita: { translit: "Veqatal", som: "Converte ação concluída (passado) em sequência futura", tts: "וְקָטַל", mp3: "" },
        tiberiana: { translit: "Veqatal", som: "Converte ação concluída (passado) em sequência futura", tts: "וְקָטַל", mp3: "" },
        explicacao: "Vav + Perfeito (Veqatal): converte uma ação concluída (passado) em SEQUÊNCIA FUTURA ('E ele matará')."
      }
    ]
  },
  {
    id: "mod-laboratorio",
    menuNome: "Laboratório de Tradução",
    grupo: "Ferramentas e leitura",
    tag: "Ferramentas • Tradução",
    titulo: "Laboratório de Tradução: Palavra por Palavra",
    descricao: "Aplique o que viu nas Aulas 01 a 08 em versículos reais. Cada versículo aparece completo e, em seguida, cada palavra numerada (da direita para a esquerda) com transliteração Sefardita e Tiberiana, anatomia gramatical e tradução.",
    itens: [
      {
        id: "gn1-1-verso",
        original: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ",
        traducao: "Gênesis 1:1 — A Criação",
        classe: "Versículo completo",
        sefardita: { translit: "Bereshit bara Elohim et hashamayim ve'et ha'arets", som: "Versículo completo", tts: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ", mp3: "" },
        tiberiana: { translit: "Bərêšîṯ bārā' 'Ĕlōhîm 'Ēṯ Haššāmayim Wə'ēṯ Hā'āreṣ", som: "Versículo completo", tts: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ", mp3: "" },
        explicacao: "Tradução literal: No princípio criou Deus [obj. direto] os céus e [obj. direto] a terra. Leia da direita para a esquerda; abaixo, cada palavra é analisada."
      },
      {
        id: "gn1-1-p1",
        original: "בְּרֵאשִׁית",
        traducao: "1 • No princípio",
        classe: "Gênesis 1:1 • Palavra 1 de 7",
        sefardita: { translit: "Bereshit", som: "Leitura Sefardita", tts: "בְּרֵאשִׁית", mp3: "" },
        tiberiana: { translit: "Bərêšîṯ", som: "Leitura Tiberiana", tts: "בְּרֵאשִׁית", mp3: "" },
        explicacao: "Anatomia: Preposição בְּ (Em/No) + Substantivo רֵאשִׁית (princípio)"
      },
      {
        id: "gn1-1-p2",
        original: "בָּרָא",
        traducao: "2 • criou",
        classe: "Gênesis 1:1 • Palavra 2 de 7",
        sefardita: { translit: "Bara", som: "Leitura Sefardita", tts: "בָּרָא", mp3: "" },
        tiberiana: { translit: "Bārā'", som: "Leitura Tiberiana", tts: "בָּרָא", mp3: "" },
        explicacao: "Anatomia: Verbo Qal Perfeito, 3ª Masc. Sing. (Raiz ב־ר־א = criar)"
      },
      {
        id: "gn1-1-p3",
        original: "אֱלֹהִים",
        traducao: "3 • Deus",
        classe: "Gênesis 1:1 • Palavra 3 de 7",
        sefardita: { translit: "Elohim", som: "Leitura Sefardita", tts: "אֱלֹהִים", mp3: "" },
        tiberiana: { translit: "'Ĕlōhîm", som: "Leitura Tiberiana", tts: "אֱלֹהִים", mp3: "" },
        explicacao: "Anatomia: Substantivo Masc. Plural de majestade (com Chatef Segol na gutural א)"
      },
      {
        id: "gn1-1-p4",
        original: "אֵת",
        traducao: "4 • [Marcador de Objeto]",
        classe: "Gênesis 1:1 • Palavra 4 de 7",
        sefardita: { translit: "Et", som: "Leitura Sefardita", tts: "אֵת", mp3: "" },
        tiberiana: { translit: "'Ēṯ", som: "Leitura Tiberiana", tts: "אֵת", mp3: "" },
        explicacao: "Anatomia: Partícula marcadora de Objeto Direto Definido (não tem tradução em português; aponta quem sofre a ação)"
      },
      {
        id: "gn1-1-p5",
        original: "הַשָּׁמַיִם",
        traducao: "5 • os céus",
        classe: "Gênesis 1:1 • Palavra 5 de 7",
        sefardita: { translit: "Hashamayim", som: "Leitura Sefardita", tts: "הַשָּׁמַיִם", mp3: "" },
        tiberiana: { translit: "Haššāmayim", som: "Leitura Tiberiana", tts: "הַשָּׁמַיִם", mp3: "" },
        explicacao: "Anatomia: Artigo הַ + Daguesh Forte no שׁ + Substantivo Dual שָׁמַיִם (céus)"
      },
      {
        id: "gn1-1-p6",
        original: "וְאֵת",
        traducao: "6 • e [Marcador de Objeto]",
        classe: "Gênesis 1:1 • Palavra 6 de 7",
        sefardita: { translit: "Ve'et", som: "Leitura Sefardita", tts: "וְאֵת", mp3: "" },
        tiberiana: { translit: "Wə'ēṯ", som: "Leitura Tiberiana", tts: "וְאֵת", mp3: "" },
        explicacao: "Anatomia: Conjunção וְ (E) + Marcador de Objeto Direto אֵת"
      },
      {
        id: "gn1-1-p7",
        original: "הָאָרֶץ",
        traducao: "7 • a terra",
        classe: "Gênesis 1:1 • Palavra 7 de 7",
        sefardita: { translit: "Ha'arets", som: "Leitura Sefardita", tts: "הָאָרֶץ", mp3: "" },
        tiberiana: { translit: "Hā'āreṣ", som: "Leitura Tiberiana", tts: "הָאָרֶץ", mp3: "" },
        explicacao: "Anatomia: Artigo הָ (alongado diante da gutural א) + Substantivo אֶרֶץ (terra)"
      },
      {
        id: "sl23-1-verso",
        original: "מִזְמוֹר לְדָוִד יְהוָה רֹעִי לֹא אֶחְסָר",
        traducao: "Salmo 23:1 — O Bom Pastor",
        classe: "Versículo completo",
        sefardita: { translit: "Mizmor Ledavid Adonai Ro'i Lo Echsar", som: "Versículo completo", tts: "מִזְמוֹר לְדָוִד יְהוָה רֹעִי לֹא אֶחְסָר", mp3: "" },
        tiberiana: { translit: "Mizmôr Ləḏāwiḏ YHWH Rō'î Lō' 'Eḥsār", som: "Versículo completo", tts: "מִזְמוֹר לְדָוִד יְהוָה רֹעִי לֹא אֶחְסָר", mp3: "" },
        explicacao: "Tradução literal: Salmo de Davi. O SENHOR [é] meu pastor; não terei falta. Leia da direita para a esquerda; abaixo, cada palavra é analisada."
      },
      {
        id: "sl23-1-p1",
        original: "מִזְמוֹר",
        traducao: "1 • Salmo",
        classe: "Salmo 23:1 • Palavra 1 de 6",
        sefardita: { translit: "Mizmor", som: "Leitura Sefardita", tts: "מִזְמוֹר", mp3: "" },
        tiberiana: { translit: "Mizmôr", som: "Leitura Tiberiana", tts: "מִזְמוֹר", mp3: "" },
        explicacao: "Anatomia: Substantivo Masc. Sing. (com Sheva mudo no ז fechando a primeira sílaba)"
      },
      {
        id: "sl23-1-p2",
        original: "לְדָוִד",
        traducao: "2 • de Davi",
        classe: "Salmo 23:1 • Palavra 2 de 6",
        sefardita: { translit: "Ledavid", som: "Leitura Sefardita", tts: "לְדָוִד", mp3: "" },
        tiberiana: { translit: "Ləḏāwiḏ", som: "Leitura Tiberiana", tts: "לְדָוִד", mp3: "" },
        explicacao: "Anatomia: Preposição לְ (Para / De autoria de) + Nome próprio דָּוִד (Davi)"
      },
      {
        id: "sl23-1-p3",
        original: "יְהוָה",
        traducao: "3 • O SENHOR [é]",
        classe: "Salmo 23:1 • Palavra 3 de 6",
        sefardita: { translit: "Adonai [leitura tradicional]", som: "Leitura Sefardita", tts: "אֲדֹנָי", mp3: "" },
        tiberiana: { translit: "YHWH", som: "Leitura Tiberiana", tts: "אֲדֹנָי", mp3: "" },
        explicacao: "Anatomia: Tetragrama Sagrado (Nome próprio de Deus; verbo 'ser/estar' oculto na frase)"
      },
      {
        id: "sl23-1-p4",
        original: "רֹעִי",
        traducao: "4 • meu pastor",
        classe: "Salmo 23:1 • Palavra 4 de 6",
        sefardita: { translit: "Ro'i", som: "Leitura Sefardita", tts: "רֹעִי", mp3: "" },
        tiberiana: { translit: "Rō'î", som: "Leitura Tiberiana", tts: "רֹעִי", mp3: "" },
        explicacao: "Anatomia: Particípio רֹעֶה (pastor) + Sufixo Possessivo 1ª Sing. ◌ִי (meu)"
      },
      {
        id: "sl23-1-p5",
        original: "לֹא",
        traducao: "5 • não",
        classe: "Salmo 23:1 • Palavra 5 de 6",
        sefardita: { translit: "Lo", som: "Leitura Sefardita", tts: "לֹא", mp3: "" },
        tiberiana: { translit: "Lō'", som: "Leitura Tiberiana", tts: "לֹא", mp3: "" },
        explicacao: "Anatomia: Advérbio de negação absoluta (com Cholem sem Vav)"
      },
      {
        id: "sl23-1-p6",
        original: "אֶחְסָר",
        traducao: "6 • terei falta / nada me faltará",
        classe: "Salmo 23:1 • Palavra 6 de 6",
        sefardita: { translit: "Echsar", som: "Leitura Sefardita", tts: "אֶחְסָר", mp3: "" },
        tiberiana: { translit: "'Eḥsār", som: "Leitura Tiberiana", tts: "אֶחְסָר", mp3: "" },
        explicacao: "Anatomia: Verbo Qal Imperfeito, 1ª Comum Sing. (Prefixo אֶ = Eu; Raiz ח־ס־ר = faltar)"
      },
      {
        id: "dt6-4-verso",
        original: "שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד",
        traducao: "Deuteronômio 6:4 — O Shemá",
        classe: "Versículo completo",
        sefardita: { translit: "Shema Yisra'el Adonai Eloheinu Adonai Echad", som: "Versículo completo", tts: "שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד", mp3: "" },
        tiberiana: { translit: "Šəma' Yiśrā'ēl YHWH 'Ĕlōhênû YHWH 'Eḥāḏ", som: "Versículo completo", tts: "שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד", mp3: "" },
        explicacao: "Tradução literal: Ouve, ó Israel: o SENHOR nosso Deus, o SENHOR [é] um. Leia da direita para a esquerda; abaixo, cada palavra é analisada."
      },
      {
        id: "dt6-4-p1",
        original: "שְׁמַע",
        traducao: "1 • Ouve",
        classe: "Deuteronômio 6:4 • Palavra 1 de 6",
        sefardita: { translit: "Shema", som: "Leitura Sefardita", tts: "שְׁמַע", mp3: "" },
        tiberiana: { translit: "Šəma'", som: "Leitura Tiberiana", tts: "שְׁמַע", mp3: "" },
        explicacao: "Anatomia: Verbo Qal Imperativo, 2ª Masc. Sing. (Raiz שׁ־מ־ע = ouvir/obedecer)"
      },
      {
        id: "dt6-4-p2",
        original: "יִשְׂרָאֵל",
        traducao: "2 • ó Israel",
        classe: "Deuteronômio 6:4 • Palavra 2 de 6",
        sefardita: { translit: "Yisra'el", som: "Leitura Sefardita", tts: "יִשְׂרָאֵל", mp3: "" },
        tiberiana: { translit: "Yiśrā'ēl", som: "Leitura Tiberiana", tts: "יִשְׂרָאֵל", mp3: "" },
        explicacao: "Anatomia: Nome próprio (nota: שׂ com ponto à esquerda tem som de S)"
      },
      {
        id: "dt6-4-p3",
        original: "יְהוָה",
        traducao: "3 • o SENHOR",
        classe: "Deuteronômio 6:4 • Palavra 3 de 6",
        sefardita: { translit: "Adonai", som: "Leitura Sefardita", tts: "אֲדֹנָי", mp3: "" },
        tiberiana: { translit: "YHWH", som: "Leitura Tiberiana", tts: "אֲדֹנָי", mp3: "" },
        explicacao: "Anatomia: Tetragrama Sagrado"
      },
      {
        id: "dt6-4-p4",
        original: "אֱלֹהֵינוּ",
        traducao: "4 • nosso Deus",
        classe: "Deuteronômio 6:4 • Palavra 4 de 6",
        sefardita: { translit: "Eloheinu", som: "Leitura Sefardita", tts: "אֱלֹהֵינוּ", mp3: "" },
        tiberiana: { translit: "'Ĕlōhênû", som: "Leitura Tiberiana", tts: "אֱלֹהֵינוּ", mp3: "" },
        explicacao: "Anatomia: Substantivo אֱלֹהִים (Deus) + Sufixo Possessivo 1ª Plural ◌ֵנוּ (nosso)"
      },
      {
        id: "dt6-4-p5",
        original: "יְהוָה",
        traducao: "5 • o SENHOR",
        classe: "Deuteronômio 6:4 • Palavra 5 de 6",
        sefardita: { translit: "Adonai", som: "Leitura Sefardita", tts: "אֲדֹנָי", mp3: "" },
        tiberiana: { translit: "YHWH", som: "Leitura Tiberiana", tts: "אֲדֹנָי", mp3: "" },
        explicacao: "Anatomia: Tetragrama Sagrado"
      },
      {
        id: "dt6-4-p6",
        original: "אֶחָד",
        traducao: "6 • [é] um / único",
        classe: "Deuteronômio 6:4 • Palavra 6 de 6",
        sefardita: { translit: "Echad", som: "Leitura Sefardita", tts: "אֶחָד", mp3: "" },
        tiberiana: { translit: "'Eḥāḏ", som: "Leitura Tiberiana", tts: "אֶחָד", mp3: "" },
        explicacao: "Anatomia: Numeral / Adjetivo Masc. Sing. (com ח gutural forte)"
      }
    ]
  },
  {
    "id": "mod-letras-semelhantes",
    "menuNome": "Lição 1.3 · Letras Semelhantes",
    "grupo": "Nível 1 · Alfabetização e leitura",
    "tag": "Lição 1.3 • Distinção Visual",
    "titulo": "Distinção Visual de Letras Semelhantes",
    "descricao": "Sete cartões contrastando pares e trios de letras parecidas pelo detalhe do traço, com exemplos bíblicos reais. Abra cada cartão e repare onde olhar para não confundir uma letra com outra.",
    "itens": [
      {
        "id": "sem-bet-kaf",
        "original": "בּ / כּ",
        "traducao": "Bet vs. Kaf",
        "classe": "1.3 · Par Semelhante",
        "sefardita": {
          "translit": "Bet / Kaf",
          "som": "B / K (com ponto)",
          "fala": "B / K (com ponto)",
          "tts": "בן",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Bêt / Kapp̄",
          "som": "B / K",
          "fala": "B / K",
          "tts": "בן",
          "mp3": ""
        },
        "explicacao": "Olhe a base: Bet tem canto e prolongamento reto à direita; Kaf é arredondado, como uma colher. Par mínimo real: בֵּן, filho, e כֵּן, assim (Gn 1.7: “e assim foi”). Trocar a primeira letra muda a palavra inteira."
      },
      {
        "id": "sem-guimel-nun",
        "original": "ג / נ",
        "traducao": "Guimel vs. Nun",
        "classe": "1.3 · Par Semelhante",
        "sefardita": {
          "translit": "Guímel / Nun",
          "som": "G / N",
          "fala": "G / N",
          "tts": "גן",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Gîmel / Nûn",
          "som": "G / N",
          "fala": "G / N",
          "tts": "גן",
          "mp3": ""
        },
        "explicacao": "Guimel desce com um pé aberto para a esquerda; Nun tem base reta e contínua. Não há par mínimo limpo e comum para este contraste, por isso os exemplos são palavras reais distintas: גַּן, jardim (Gn 2.8), e נֵר, lâmpada (Sl 119.105)."
      },
      {
        "id": "sem-dalet-resh",
        "original": "ד / ר",
        "traducao": "Dalet vs. Resh",
        "classe": "1.3 · Par Semelhante",
        "sefardita": {
          "translit": "Dálet / Resh",
          "som": "D / R",
          "fala": "D / R",
          "tts": "דם",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Dālet / Rêš",
          "som": "D / R",
          "fala": "D / R",
          "tts": "דם",
          "mp3": ""
        },
        "explicacao": "A diferença está no canto superior direito: Dalet é pontiagudo; Resh é arredondado. Par mínimo real: דָּם, sangue (Gn 9.4), e רָם, alto, exaltado (Sl 138.6)."
      },
      {
        "id": "sem-he-chet-tav",
        "original": "ה / ח / ת",
        "traducao": "He vs. Chet vs. Tav",
        "classe": "1.3 · Trio Semelhante",
        "sefardita": {
          "translit": "He / Chet / Tav",
          "som": "H suave / CH gutural / T",
          "fala": "H suave / CH gutural / T",
          "tts": "הוד",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Hê / Ḥêt / Tāw",
          "som": "H / Ḥ / T",
          "fala": "H / Ḥ / T",
          "tts": "הוד",
          "mp3": ""
        },
        "explicacao": "He tem a perna esquerda solta, sem tocar o teto; Chet fecha os dois lados; Tav fecha e ainda tem um pé voltado para dentro à esquerda. Não há trio mínimo limpo; exemplos reais distintos: הוֹד, esplendor, חַיִל, força, e תּוֹךְ, meio (Gn 2.9)."
      },
      {
        "id": "sem-vav-zayin-nunsofit",
        "original": "ו / ז / ן",
        "traducao": "Vav vs. Zayin vs. Nun Sofit",
        "classe": "1.3 · Trio Semelhante",
        "sefardita": {
          "translit": "Vav / Zayin / Nun Sofit",
          "som": "V / Z / N final",
          "fala": "V / Z / N final",
          "tts": "וו",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Wāw / Zayin / Nûn Sôp̄ît",
          "som": "W / Z / N final",
          "fala": "W / Z / N final",
          "tts": "וו",
          "mp3": ""
        },
        "explicacao": "Vav é uma haste simples que para na linha; Zayin tem topo mais largo, como uma cabeça sobre a haste; Nun Sofit é a forma final do Nun e desce abaixo da linha. Exemplos reais distintos: וָו, gancho (Êx 26.32), זָהָב, ouro (Gn 2.11), e בֵּן, filho, com Nun final."
      },
      {
        "id": "sem-memsofit-samekh",
        "original": "ם / ס",
        "traducao": "Mem Sofit vs. Samekh",
        "classe": "1.3 · Par Semelhante",
        "sefardita": {
          "translit": "Mem Sofit / Sámech",
          "som": "M final / S",
          "fala": "M final / S",
          "tts": "שלום",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Mêm Sôp̄ît / Sāmek̄",
          "som": "M final / S",
          "fala": "M final / S",
          "tts": "שלום",
          "mp3": ""
        },
        "explicacao": "Mem Sofit é quadrado e só aparece no fim da palavra; Samekh é arredondado embaixo e mantém a mesma forma em qualquer posição. Exemplos reais: שָׁלוֹם, paz, termina em Mem Sofit; סוֹד, conselho, segredo (Sl 25.14), começa com Samekh."
      },
      {
        "id": "sem-ayin-tsade",
        "original": "ע / צ",
        "traducao": "Ayin vs. Tsade",
        "classe": "1.3 · Par Semelhante",
        "sefardita": {
          "translit": "Áyin / Tsade",
          "som": "som gutural / TS",
          "fala": "som gutural / TS",
          "tts": "עם",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "ʿAyin / Ṣādê",
          "som": "ʿ / Ṣ",
          "fala": "ʿ / Ṣ",
          "tts": "עם",
          "mp3": ""
        },
        "explicacao": "Ayin tem dois braços que se encontram numa base inclinada; Tsade tem uma cabeça menor à direita e base mais horizontal. Exemplos reais distintos: עַם, povo (Êx 3.7), e צֶדֶק, justiça. Repare primeiro na base: inclinada no Ayin, reta no Tsade."
      }
    ]
  },
  {
    "id": "mod-distincao-fonetica",
    "menuNome": "Lição 1.5 · Sons Parecidos",
    "grupo": "Nível 1 · Alfabetização e leitura",
    "tag": "Lição 1.5 • Distinção Fonética",
    "titulo": "Distinção Fonética (Pares de Sons Parecidos)",
    "descricao": "Sete cartões contrastando sons que parecem iguais em português, mas têm letras e significados diferentes no texto massorético, com palavras bíblicas reais e códigos Strong. Ouça a diferença entre a leitura Sefardita e a Tiberiana em cada cartão.",
    "itens": [
      {
        "id": "fon-alef-ayin",
        "original": "אֵל / עַל",
        "traducao": "Alef vs. Ayin — Deus / sobre",
        "classe": "1.5 · Par Gutural",
        "sefardita": { "translit": "El / Al", "som": "ambas assumem a vogal", "fala": "El / Al", "tts": "אל על", "mp3": "" },
        "tiberiana": { "translit": "ʾĒl / ʿAl", "som": "trava glotal leve / faríngea sonora profunda", "fala": "ʾĒl / ʿAl", "tts": "אל על", "mp3": "" },
        "explicacao": "No hebraico moderno as duas soam iguais, só a vogal. Na fonologia tiberiana o Alef (א) é um corte leve de ar na glote, e o Ayin (ע) é vibrado no fundo da faringe. Exemplos reais: אֵל עֶלְיוֹן, Deus Altíssimo (Gn 14.18, H410), e עַל־פְּנֵי תְהוֹם, sobre a face do abismo (Gn 1.2, H5921)."
      },
      {
        "id": "fon-he-chet-khaf",
        "original": "הוֹד / חֹק / מֶלֶךְ",
        "traducao": "He vs. Chet vs. Khaf — esplendor / estatuto / rei",
        "classe": "1.5 · Trio Gutural/Velar",
        "sefardita": { "translit": "Hod / Chok / Melekh", "som": "sopro leve / rr forte / rr forte", "fala": "Hod / Chok / Melekh", "tts": "הוד חק מלך", "mp3": "" },
        "tiberiana": { "translit": "Hôd / Ḥōq / Melek̄", "som": "[h] glotal / [ħ] faríngeo / [x] velar", "fala": "Hôd / Ḥōq / Melek̄", "tts": "הוד חק מלך", "mp3": "" },
        "explicacao": "Três sons aspirados diferentes: He (ה) é só um sopro suave, como o h inglês; Chet (ח) raspa bem fundo, na faringe; Khaf sem daguesh (כ) raspa mais acima, no céu da boca. Exemplos reais: הוֹד, esplendor, majestade (1Cr 29.11, H1935); חֹק, estatuto, decreto (Sl 2.7, H2706); e מֶלֶךְ, rei (Gn 14.18, H4428), com Khaf final sem ponto. Atenção: כֹּל, todo, tem Kaf com daguesh e soa K, por isso não serve de exemplo de Khaf."
      },
      {
        "id": "fon-tav-tet",
        "original": "תּוֹרָה / טוֹב",
        "traducao": "Tav vs. Tet — lei, instrução / bom",
        "classe": "1.5 · Par Dental/Enfático",
        "sefardita": { "translit": "Torá / Tov", "som": "T comum nos dois", "fala": "Torá / Tov", "tts": "תורה טוב", "mp3": "" },
        "tiberiana": { "translit": "Tôrâ / Ṭôb̄", "som": "[t] dental leve / [tˤ] enfático pesado", "fala": "Tôrâ / Ṭôb̄", "tts": "תורה טוב", "mp3": "" },
        "explicacao": "Dois sons de T: o Tav com daguesh (תּ) é dental leve, ponta da língua nos dentes; o Tet (ט) é enfático, articulado com tensão na faringe. Exemplos reais: בְּתוֹרַת יְהוָה, na lei do Senhor (Sl 1.2, H8451), e כִּי־טוֹב, que era bom (Gn 1.4, H2896)."
      },
      {
        "id": "fon-kaf-qof",
        "original": "כֹּל / קוֹל",
        "traducao": "Kaf vs. Qof — todo / voz",
        "classe": "1.5 · Par Velar/Uvular",
        "sefardita": { "translit": "Kol / Qol", "som": "K comum nos dois", "fala": "Kol / Qol", "tts": "כל קול", "mp3": "" },
        "tiberiana": { "translit": "Kōl / Qôl", "som": "[k] velar / [q] uvular profundo", "fala": "Kōl / Qôl", "tts": "כל קול", "mp3": "" },
        "explicacao": "Dois sons de K: o Kaf com daguesh (כּ) é velar, como o c de casa; o Qof (ק) é uvular, articulado bem atrás, na úvula. Par quase mínimo real: כָּל־נֶפֶשׁ הַחַיָּה, todo ser vivente (Gn 1.21, H3605), e קוֹל יְהוָה אֱלֹהִים, a voz do Senhor Deus (Gn 3.8, H6963). Ouvir Kol e Qol como iguais apaga a diferença entre todo e voz."
      },
      {
        "id": "fon-samekh-sin-tsade",
        "original": "סוּס / שַׂר / צַדִּיק",
        "traducao": "Samekh vs. Sin vs. Tsade — cavalo / príncipe / justo",
        "classe": "1.5 · Trio Sibilante",
        "sefardita": { "translit": "Sus / Sar / Tsaddiq", "som": "S / S / TS", "fala": "Sus / Sar / Tsaddiq", "tts": "סוס שר צדיק", "mp3": "" },
        "tiberiana": { "translit": "Sûs / Śar / Ṣaddîq", "som": "[s] / [s] (lateral histórico) / [sˤ] enfático", "fala": "Sûs / Śar / Ṣaddîq", "tts": "סוס שר צדיק", "mp3": "" },
        "explicacao": "Samekh (ס) e Sin (שׂ, ponto à esquerda) soam hoje o mesmo S puro; a reconstrução histórica atribui ao Sin um sibilante lateral, som que se perdeu e é declarado como reconstrução, não certeza. O Tsade (צ) é sibilante enfático, ouvido como TS. Exemplos reais: סוּס, cavalo (Gn 49.17, H5483); שַׂר־הַצָּבָא, comandante do exército (Gn 21.22, H8269); e צַדִּיק, justo, dito de Noé (Gn 6.9, H6662)."
      },
      {
        "id": "fon-vet-vav",
        "original": "אָב / וָו",
        "traducao": "Vet vs. Vav — pai / gancho",
        "classe": "1.5 · Par Labial",
        "sefardita": { "translit": "Av / Vav", "som": "V nos dois", "fala": "Av / Vav", "tts": "אב וו", "mp3": "" },
        "tiberiana": { "translit": "ʾĀb̄ / Wāw", "som": "[v] fricativa / [w] semivogal", "fala": "ʾĀb̄ / Wāw", "tts": "אב וו", "mp3": "" },
        "explicacao": "Na leitura moderna e sefardita, o Vet sem daguesh (ב) e o Vav (ו) fundiram-se no som de V. Na tradição tiberiana o Vav mantinha o som de W, u consonantal, como o w inglês. Exemplos reais: אָב, pai (Gn 17.4, H1), e וָו, gancho das colunas do tabernáculo (Êx 26.32, H2053)."
      },
      {
        "id": "fon-begadkefat",
        "original": "דָּבָר / עֶבֶד / בְּרֵאשִׁית",
        "traducao": "Begadkefat — oclusiva vs. fricativa",
        "classe": "1.5 · Contraste Begadkefat",
        "sefardita": { "translit": "Davar / Éved / Bereshit", "som": "só ב, כ, פ mudam com o ponto", "fala": "Davar / Éved / Bereshit", "tts": "דבר עבד בראשית", "mp3": "" },
        "tiberiana": { "translit": "Dāb̄ār / ʿEb̄ed̄ / Bərēʾšît", "som": "as seis mudam: ג ד ת também", "fala": "Dāb̄ār / ʿEb̄ed̄ / Bərēʾšît", "tts": "דבר עבד בראשית", "mp3": "" },
        "explicacao": "O daguesh lene endurece a letra no início da sílaba; sem ele, após vogal, a consoante suaviza. Na leitura sefardita só Bet, Kaf e Pe mudam de som com o ponto (b/v, k/kh, p/f); na tiberiana as seis Begadkefat mudam, incluindo Guimel, Dalet e Tav. Exemplos reais: דָּבָר, palavra, com Dalet inicial endurecido (H1697); עֶבֶד, servo, com Bet fricativo após vogal (H5650); e בְּרֵאשִׁית, no princípio (Gn 1.1), com Bet inicial oclusivo e Tav final fricativo na tradição tiberiana."
      }
    ]
  },
  {
    "id": "mod-numerais",
    "menuNome": "Lição 3.7 · Numerais",
    "grupo": "Nível 2 · Morfologia Nominal e Verbo Regular",
    "tag": "Lição 3.7 • Numerais",
    "titulo": "Numerais e Polaridade de Gênero",
    "descricao": "Doze cartões: a regra da polaridade de gênero, os cardinais de 1 a 10 nas formas para substantivo masculino e para substantivo feminino, e os ordinais do 1º ao 10º.",
    "itens": [
      {
        "id": "num-regra",
        "original": "שְׁלֹשָׁה בָּנִים / שָׁלֹשׁ בָּנוֹת",
        "traducao": "Regra geral: polaridade de gênero",
        "classe": "3.7 · Regra dos numerais 3–10",
        "sefardita": {
          "translit": "Sheloshá banim / Shalósh banot",
          "som": "três filhos / três filhas",
          "fala": "três filhos / três filhas",
          "tts": "שלשה בנים",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Šəlōšāh bānîm / Šālōš bānôt",
          "som": "três filhos / três filhas",
          "fala": "três filhos / três filhas",
          "tts": "שלשה בנים",
          "mp3": ""
        },
        "explicacao": "De 3 a 10 vale a polaridade: a forma do numeral parece do gênero oposto ao do substantivo contado. Com substantivo masculino usa-se a forma terminada em -á, como שְׁלֹשָׁה בָּנִים, três filhos; com substantivo feminino usa-se a forma sem essa terminação, como שָׁלֹשׁ בָּנוֹת, três filhas. O gênero decisivo é o do substantivo contado, não o da aparência do numeral."
      },
      {
        "id": "num-1",
        "original": "אֶחָד / אַחַת",
        "traducao": "Número 1 (um / uma)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Echad / Achat",
          "som": "e-CHAD / a-CHAT",
          "fala": "e-CHAD / a-CHAT",
          "tts": "אחד",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "ʾEḥāḏ / ʾAḥat",
          "som": "ʾe-ḤĀḎ / ʾa-ḤAT",
          "fala": "ʾe-ḤĀḎ / ʾa-ḤAT",
          "tts": "אחד",
          "mp3": ""
        },
        "explicacao": "O número 1 concorda normalmente com o substantivo, como adjetivo: אֶחָד com masculino e אַחַת com feminino. É a palavra do Shemá: “o Senhor é um” (Dt 6.4), e de Gênesis 1.5, יוֹם אֶחָד, dia um."
      },
      {
        "id": "num-2",
        "original": "שְׁנַיִם / שְׁתַּיִם",
        "traducao": "Número 2 (dois / duas)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Shenáyim / Shtáyim",
          "som": "she-NÁ-yim / SHTÁ-yim",
          "fala": "she-NÁ-yim / SHTÁ-yim",
          "tts": "שנים",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Šənayim / Štayim",
          "som": "šə-NA-yim / ŠTA-yim",
          "fala": "šə-NA-yim / ŠTA-yim",
          "tts": "שנים",
          "mp3": ""
        },
        "explicacao": "O número 2 também concorda com o substantivo e tem forma dual: שְׁנַיִם com masculino e שְׁתַּיִם com feminino. No estado construto aparecem שְׁנֵי e שְׁתֵּי, como em “dois filhos” e “duas mulheres”."
      },
      {
        "id": "num-3",
        "original": "שְׁלֹשָׁה / שָׁלֹשׁ",
        "traducao": "Número 3 (três)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Sheloshá / Shalósh",
          "som": "she-lo-SHÁ / sha-LÓSH",
          "fala": "she-lo-SHÁ / sha-LÓSH",
          "tts": "שלשה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Šəlōšāh / Šālōš",
          "som": "šə-lō-ŠĀH / šā-LŌŠ",
          "fala": "šə-lō-ŠĀH / šā-LŌŠ",
          "tts": "שלשה",
          "mp3": ""
        },
        "explicacao": "Aqui começa a polaridade: שְׁלֹשָׁה conta substantivo masculino, como os três filhos de Noé (Gn 6.10); שָׁלֹשׁ conta substantivo feminino, como três filhas (Jó 1.2)."
      },
      {
        "id": "num-4",
        "original": "אַרְבָּעָה / אַרְבַּע",
        "traducao": "Número 4 (quatro)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Arbaá / Arbá",
          "som": "ar-ba-Á / ar-BÁ",
          "fala": "ar-ba-Á / ar-BÁ",
          "tts": "ארבעה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "ʾArbāʿāh / ʾArbaʿ",
          "som": "ʾar-bā-ʿĀH / ʾAR-baʿ",
          "fala": "ʾar-bā-ʿĀH / ʾAR-baʿ",
          "tts": "ארבעה",
          "mp3": ""
        },
        "explicacao": "אַרְבָּעָה conta substantivo masculino, como os quatro reis de Gênesis 14.9; אַרְבַּע conta substantivo feminino, como os quatro ventos em Ezequiel 37.9, porque רוּחַ é feminino."
      },
      {
        "id": "num-5",
        "original": "חֲמִשָּׁה / חָמֵשׁ",
        "traducao": "Número 5 (cinco)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Chamishá / Chamésh",
          "som": "cha-mi-SHÁ / cha-MÉSH",
          "fala": "cha-mi-SHÁ / cha-MÉSH",
          "tts": "חמשה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Ḥămiššāh / Ḥāmēš",
          "som": "ḥă-miš-ŠĀH / ḥā-MĒŠ",
          "fala": "ḥă-miš-ŠĀH / ḥā-MĒŠ",
          "tts": "חמשה",
          "mp3": ""
        },
        "explicacao": "חֲמִשָּׁה conta substantivo masculino; חָמֵשׁ conta substantivo feminino, como חָמֵשׁ שָׁנִים, cinco anos (Gn 45.6), porque שָׁנָה, ano, é feminino."
      },
      {
        "id": "num-6",
        "original": "שִׁשָּׁה / שֵׁשׁ",
        "traducao": "Número 6 (seis)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Shishá / Shesh",
          "som": "shi-SHÁ / SHESH",
          "fala": "shi-SHÁ / SHESH",
          "tts": "ששה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Šiššāh / Šēš",
          "som": "šiš-ŠĀH / ŠĒŠ",
          "fala": "šiš-ŠĀH / ŠĒŠ",
          "tts": "ששה",
          "mp3": ""
        },
        "explicacao": "שִׁשָּׁה conta substantivo masculino, como שִׁשָּׁה יָמִים, seis dias (Êx 20.9); שֵׁשׁ conta substantivo feminino, como seis anos em Êxodo 21.2."
      },
      {
        "id": "num-7",
        "original": "שִׁבְעָה / שֶׁבַע",
        "traducao": "Número 7 (sete)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Shivá / Shéva",
          "som": "shi-VÁ / SHÉ-va",
          "fala": "shi-VÁ / SHÉ-va",
          "tts": "שבעה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Šibʿāh / Šebaʿ",
          "som": "šib-ʿĀH / ŠE-baʿ",
          "fala": "šib-ʿĀH / ŠE-baʿ",
          "tts": "שבעה",
          "mp3": ""
        },
        "explicacao": "שִׁבְעָה conta substantivo masculino, como sete cordeiros em Números 28.11; שֶׁבַע conta substantivo feminino, como שֶׁבַע שָׁנִים, sete anos (Gn 41.29)."
      },
      {
        "id": "num-8",
        "original": "שְׁמֹנָה / שְׁמֹנֶה",
        "traducao": "Número 8 (oito)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Shemoná / Shemoné",
          "som": "she-mo-NÁ / she-mo-NÉ",
          "fala": "she-mo-NÁ / she-mo-NÉ",
          "tts": "שמנה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Šəmōnāh / Šəmōneh",
          "som": "šə-mō-NĀH / šə-mō-NEH",
          "fala": "šə-mō-NĀH / šə-mō-NEH",
          "tts": "שמנה",
          "mp3": ""
        },
        "explicacao": "Atenção a este par: שְׁמֹנָה conta substantivo masculino e שְׁמֹנֶה conta substantivo feminino, como שְׁמֹנֶה שָׁנִים, oito anos (Jz 3.8). A vogal final é o sinal que separa as duas formas."
      },
      {
        "id": "num-9",
        "original": "תִּשְׁעָה / תֵּשַׁע",
        "traducao": "Número 9 (nove)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Tishá / Tésha",
          "som": "ti-SHÁ / TÉ-sha",
          "fala": "ti-SHÁ / TÉ-sha",
          "tts": "תשעה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Tišʿāh / Tēšaʿ",
          "som": "tiš-ʿĀH / TĒ-šaʿ",
          "fala": "tiš-ʿĀH / TĒ-šaʿ",
          "tts": "תשעה",
          "mp3": ""
        },
        "explicacao": "תִּשְׁעָה conta substantivo masculino, como nove meses em 2 Samuel 24.8; תֵּשַׁע conta substantivo feminino."
      },
      {
        "id": "num-10",
        "original": "עֲשָׂרָה / עֶשֶׂר",
        "traducao": "Número 10 (dez)",
        "classe": "3.7 · Cardinal com subst. masc. / fem.",
        "sefardita": {
          "translit": "Asará / Éser",
          "som": "a-sa-RÁ / É-ser",
          "fala": "a-sa-RÁ / É-ser",
          "tts": "עשרה",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "ʿĂśārāh / ʿEśer",
          "som": "ʿă-śā-RĀH / ʿE-śer",
          "fala": "ʿă-śā-RĀH / ʿE-śer",
          "tts": "עשרה",
          "mp3": ""
        },
        "explicacao": "עֲשָׂרָה conta substantivo masculino, como os dez homens de Rute 4.2; עֶשֶׂר conta substantivo feminino, como dez anos em Gênesis 16.3. No estado construto masculino aparece עֲשֶׂרֶת, como em עֲשֶׂרֶת הַדְּבָרִים, as dez palavras, os Dez Mandamentos (Êx 34.28)."
      },
      {
        "id": "num-ordinais",
        "original": "רִאשׁוֹן · שֵׁנִי · שְׁלִישִׁי · רְבִיעִי · חֲמִישִׁי · שִׁשִּׁי · שְׁבִיעִי · שְׁמִינִי · תְּשִׁיעִי · עֲשִׂירִי",
        "traducao": "Numerais ordinais (1º ao 10º)",
        "classe": "3.7 · Ordinais masc. / fem.",
        "sefardita": {
          "translit": "Rishon, Sheni, Shelishi, Revií, Chamishi, Shishi, Shevií, Shemini, Teshií, Asirí",
          "som": "primeiro ao décimo",
          "fala": "primeiro ao décimo",
          "tts": "ראשון",
          "mp3": ""
        },
        "tiberiana": {
          "translit": "Rîʾšôn, Šēnî, Šəlîšî, Rəbîʿî, Ḥămîšî, Šiššî, Šəbîʿî, Šəmînî, Təšîʿî, ʿĂśîrî",
          "som": "primeiro ao décimo",
          "fala": "primeiro ao décimo",
          "tts": "ראשון",
          "mp3": ""
        },
        "explicacao": "Os ordinais concordam normalmente em gênero e número com o substantivo, sem polaridade. Masculinos: רִאשׁוֹן, שֵׁנִי, שְׁלִישִׁי, רְבִיעִי, חֲמִישִׁי, שִׁשִּׁי, שְׁבִיעִי, שְׁמִינִי, תְּשִׁיעִי, עֲשִׂירִי. Femininos: רִאשׁוֹנָה, שֵׁנִית, שְׁלִישִׁית, רְבִיעִית, חֲמִישִׁית, שִׁשִּׁית, שְׁבִיעִית, שְׁמִינִית, תְּשִׁיעִית, עֲשִׂירִית. Em Gênesis 1.5 o primeiro dia é יוֹם אֶחָד, dia um, com o cardinal; רִאשׁוֹן aparece em outros contextos, como o primeiro mês."
      }
    ]
  }
];

// MÓDULO 4 — lições 4.1, 4.3, 4.4, 4.5, 4.6 e 4.7 (prévia, nada publicado)
MODULOS_ESTUDO.push(
{
  "id": "mod-raiz-troncos",
  "menuNome": "Lição 4.1 · Raiz e Troncos",
  "grupo": "Nível 2 · Básico",
  "tag": "Lição 4.1 • Shoresh e Binyanim",
  "titulo": "A Raiz Triliteral e os 7 Troncos Verbais",
  "descricao": "O esqueleto de três consoantes da raiz e o mapa dos sete troncos (Binyanim), com um exemplo bíblico real de cada tronco.",
  "itens": [
    {
      "id": "raiz-shoresh",
      "original": "כ־ת־ב",
      "traducao": "Raiz Triliteral (Shoresh)",
      "classe": "4.1 · Conceito de raiz",
      "sefardita": {
        "translit": "K-T-V",
        "som": "ka-TÁV (escrever)",
        "fala": "ka-TÁV (escrever)",
        "tts": "כתב",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "K-T-B",
        "som": "kā-ṯaḇ",
        "fala": "kā-ṯaḇ",
        "tts": "כתב",
        "mp3": ""
      },
      "explicacao": "A raiz (shoresh) é o esqueleto consonantal que carrega o sentido básico. כ־ת־ב significa escrever: dela nascem כָּתַב, ele escreveu (2Rs 17.37), e כְּתָב, escrito/documento. Vogais e afixos vestem a raiz e dizem quem fez, como e em que tronco."
    },
    {
      "id": "tronco-qal",
      "original": "כָּתַב",
      "traducao": "Qal — simples ativo",
      "classe": "4.1 · Binyan Qal",
      "sefardita": {
        "translit": "Katáv",
        "som": "ka-TÁV",
        "fala": "ka-TÁV",
        "tts": "כתב",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Kāṯaḇ",
        "som": "kā-ṮAḆ",
        "fala": "kā-ṮAḆ",
        "tts": "כתב",
        "mp3": ""
      },
      "explicacao": "O Qal é o tronco básico, ação simples e ativa: כָּתַב, ele escreveu. Em 2Rs 17.37, a lei é a que o Senhor כָּתַב, escreveu, para o povo. É o ponto de partida para entender os outros troncos."
    },
    {
      "id": "tronco-niphal",
      "original": "וַיִּכָּתֵב",
      "traducao": "Niphal — passivo/reflexivo simples",
      "classe": "4.1 · Binyan Niphal",
      "sefardita": {
        "translit": "Vaikkatév",
        "som": "vai-ka-TÉV",
        "fala": "vai-ka-TÉV",
        "tts": "ויכתב",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyikkāṯēḇ",
        "som": "vai-yik-kā-ṮĒḆ",
        "fala": "vai-yik-kā-ṮĒḆ",
        "tts": "ויכתב",
        "mp3": ""
      },
      "explicacao": "O Niphal costuma ser passivo ou reflexivo do Qal. Em Et 3.12, וַיִּכָּתֵב, foi escrito, o decreto de Hamã: ninguém nomeia o escriba, a ação recai sobre o texto. Repare o daguesh na primeira radical, marca do Niphal no imperfeito."
    },
    {
      "id": "tronco-piel",
      "original": "וַיְשַׁבֵּר",
      "traducao": "Piel — intensivo/factitivo ativo",
      "classe": "4.1 · Binyan Piel",
      "sefardita": {
        "translit": "Vaishabér",
        "som": "vai-sha-BÉR",
        "fala": "vai-sha-BÉR",
        "tts": "וישבר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayšabbēr",
        "som": "vai-shab-BĒR",
        "fala": "vai-shab-BĒR",
        "tts": "וישבר",
        "mp3": ""
      },
      "explicacao": "O Piel intensifica ou torna factitiva a ação, com daguesh forte na segunda radical. Em Êx 32.19, Moisés וַיְשַׁבֵּר, despedaçou, as tábuas ao pé do monte: não quebrou de leve, fez em pedaços."
    },
    {
      "id": "tronco-pual",
      "original": "צֻוָּה",
      "traducao": "Pual — intensivo/factitivo passivo",
      "classe": "4.1 · Binyan Pual",
      "sefardita": {
        "translit": "Tsuvá",
        "som": "tsu-VÁ",
        "fala": "tsu-VÁ",
        "tts": "צוה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Ṣuwwāh",
        "som": "tsuw-WĀH",
        "fala": "tsuw-WĀH",
        "tts": "צוה",
        "mp3": ""
      },
      "explicacao": "O Pual é o passivo do Piel: vogal u na primeira radical e daguesh na segunda. Em Nm 36.2, meu senhor צֻוָּה, foi ordenado, pelo Senhor: alguém recebeu a ordem, o agente é Deus. O cartão usa este exemplo real no lugar de uma forma de שבר que não ocorre assim no texto."
    },
    {
      "id": "tronco-hiphil",
      "original": "הִמְלִיךְ",
      "traducao": "Hiphil — causativo ativo",
      "classe": "4.1 · Binyan Hiphil",
      "sefardita": {
        "translit": "Himlích",
        "som": "him-LÍCH",
        "fala": "him-LÍCH",
        "tts": "המליך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Himlîḵ",
        "som": "him-LÎḴ",
        "fala": "him-LÎḴ",
        "tts": "המליך",
        "mp3": ""
      },
      "explicacao": "O Hiphil faz alguém praticar a ação: da raiz מלך, reinar, vem הִמְלִיךְ, fez reinar, coroou. Em 1Rs 1.43, anunciam que Davi הִמְלִיךְ, fez reinar, a Salomão."
    },
    {
      "id": "tronco-hophal",
      "original": "הָמְלַךְ",
      "traducao": "Hophal — causativo passivo",
      "classe": "4.1 · Binyan Hophal",
      "sefardita": {
        "translit": "Homlách",
        "som": "hom-LÁCH",
        "fala": "hom-LÁCH",
        "tts": "המלך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Homlaḵ",
        "som": "hom-LAḴ",
        "fala": "hom-LAḴ",
        "tts": "המלך",
        "mp3": ""
      },
      "explicacao": "O Hophal é o passivo do Hiphil: הָמְלַךְ, foi feito rei. Em Dn 9.1, Dario é o que הָמְלַךְ, foi constituído rei, sobre o reino dos caldeus. O prefixo הָ com som de o é a marca visual."
    },
    {
      "id": "tronco-hitpael",
      "original": "וְהִתְקַדִּשְׁתֶּם",
      "traducao": "Hitpael — reflexivo/recíproco",
      "classe": "4.1 · Binyan Hitpael",
      "sefardita": {
        "translit": "Vehitkadishtém",
        "som": "ve-hit-ka-dish-TÉM",
        "fala": "ve-hit-ka-dish-TÉM",
        "tts": "והתקדשתם",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəhiṯqaddištēm",
        "som": "ve-hit-qad-dish-TĒM",
        "fala": "ve-hit-qad-dish-TĒM",
        "tts": "והתקדשתם",
        "mp3": ""
      },
      "explicacao": "O Hitpael é reflexivo: a ação volta para o sujeito. Em Lv 11.44, Deus ordena וְהִתְקַדִּשְׁתֶּם, santificai-vos, e sede santos. A forma do versículo é imperativo plural com vav, não um perfeito singular isolado."
    }
  ]
},
{
  "id": "mod-vav-conversivo",
  "menuNome": "Lição 4.3 · Vav Conversivo",
  "grupo": "Nível 2 · Básico",
  "tag": "Lição 4.3 • Wayyiqtol e Weqatal",
  "titulo": "Sintaxe Narrativa: o Vav Conversivo",
  "descricao": "Como o vav colado ao verbo conduz a narrativa bíblica: Wayyiqtol para o passado narrado e Weqatal para a sequência futura ou lógica.",
  "itens": [
    {
      "id": "vav-conceito",
      "original": "וַ / וְ",
      "traducao": "O que é o Vav Conversivo",
      "classe": "4.3 · Conceito",
      "sefardita": {
        "translit": "Va / Ve",
        "som": "VÁ / VE",
        "fala": "VÁ / VE",
        "tts": "וו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wa / Wə",
        "som": "WA / ve",
        "fala": "WA / ve",
        "tts": "וו",
        "mp3": ""
      },
      "explicacao": "Na narrativa, o vav colado ao verbo muda a leitura do aspecto: vav + imperfeito (Wayyiqtol) narra passado, e vav + perfeito (Weqatal) projeta futuro ou sequência. Não é só a conjunção e: é a engrenagem que faz a história andar, como em Gn 1.3."
    },
    {
      "id": "vav-wayyiqtol",
      "original": "וַיֹּאמֶר",
      "traducao": "Wayyiqtol — e disse",
      "classe": "4.3 · Wayyiqtol",
      "sefardita": {
        "translit": "Vaiómer",
        "som": "vai-Ó-mer",
        "fala": "vai-Ó-mer",
        "tts": "ויאמר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyōʾmer",
        "som": "vai-YŌ-mer",
        "fala": "vai-YŌ-mer",
        "tts": "ויאמר",
        "mp3": ""
      },
      "explicacao": "Formação: וַ com daguesh forte no prefixo do imperfeito. וַיֹּאמֶר אֱלֹהִים, e disse Deus (Gn 1.3), é o Wayyiqtol mais famoso da Bíblia: imperfeito na forma, passado na narrativa."
    },
    {
      "id": "vav-primeira-pessoa",
      "original": "וָאֶרְאֶה",
      "traducao": "Wayyiqtol na 1ª pessoa — e eu vi",
      "classe": "4.3 · Wayyiqtol 1ª pessoa",
      "sefardita": {
        "translit": "Vaeré",
        "som": "va-e-RÉ",
        "fala": "va-e-RÉ",
        "tts": "ואראה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wāʾerʾeh",
        "som": "vā-er-ʾEH",
        "fala": "vā-er-ʾEH",
        "tts": "ואראה",
        "mp3": ""
      },
      "explicacao": "Na 1ª pessoa, o prefixo é alef, que não aceita daguesh; a vogal alonga para וָ. Em Is 6.1, וָאֶרְאֶה, e eu vi, o Senhor assentado no trono. A forma longa do vav denuncia o Wayyiqtol mesmo sem daguesh."
    },
    {
      "id": "vav-apocopado",
      "original": "וַיְהִי",
      "traducao": "Wayyiqtol apocopado — e houve",
      "classe": "4.3 · Wayyiqtol apocopado",
      "sefardita": {
        "translit": "Vaihi",
        "som": "vai-HÍ",
        "fala": "vai-HÍ",
        "tts": "ויהי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayhî",
        "som": "vai-HÎ",
        "fala": "vai-HÎ",
        "tts": "ויהי",
        "mp3": ""
      },
      "explicacao": "Alguns verbos encurtam no Wayyiqtol, a apócope. וַיְהִי, e houve, e aconteceu, abre cenas em toda a narrativa: וַיְהִי אוֹר, e houve luz (Gn 1.3). A forma curta é sinal de narrativa, não de futuro."
    },
    {
      "id": "vav-weqatal",
      "original": "וְאָהַבְתָּ",
      "traducao": "Weqatal — e amarás",
      "classe": "4.3 · Weqatal",
      "sefardita": {
        "translit": "Veahavtá",
        "som": "ve-a-hav-TÁ",
        "fala": "ve-a-hav-TÁ",
        "tts": "ואהבת",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəʾāhaḇtā",
        "som": "ve-ā-hav-TĀ",
        "fala": "ve-ā-hav-TĀ",
        "tts": "ואהבת",
        "mp3": ""
      },
      "explicacao": "Formação: וְ + perfeito, lido como futuro ou ordem em sequência. Em Dt 6.5, וְאָהַבְתָּ, e amarás, ao Senhor teu Deus, continua o imperativo ouve de Dt 6.4 com força de mandamento."
    },
    {
      "id": "vav-tonicidade",
      "original": "וְשָׁמַרְתָּ",
      "traducao": "Tonicidade no Weqatal — e guardarás",
      "classe": "4.3 · Weqatal e acento",
      "sefardita": {
        "translit": "Veshamartá",
        "som": "ve-sha-mar-TÁ",
        "fala": "ve-sha-mar-TÁ",
        "tts": "ושמרת",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəšāmarṯā",
        "som": "ve-shā-mar-TĀ",
        "fala": "ve-shā-mar-TĀ",
        "tts": "ושמרת",
        "mp3": ""
      },
      "explicacao": "No Weqatal de 1ª e 2ª pessoa singular, o acento desce para a última sílaba (milra), marcando a leitura futura. Em Dt 5.12, וְשָׁמַרְתָּ, e guardarás, o dia de sábado: o acento final separa do perfeito comum, que acentuaria antes."
    }
  ]
},
{
  "id": "mod-formas-vontade",
  "menuNome": "Lição 4.4 · Formas de Vontade",
  "grupo": "Nível 2 · Básico",
  "tag": "Lição 4.4 • Imperativo, Infinitivos e Particípios",
  "titulo": "Imperativo, Jussivo, Coortativo, Infinitivos e Particípios",
  "descricao": "As formas que mandam, desejam, nomeiam a ação e descrevem quem age, cada uma com exemplo bíblico real.",
  "itens": [
    {
      "id": "imp-direto",
      "original": "שְׁמַע",
      "traducao": "Imperativo — ouve!",
      "classe": "4.4 · Imperativo",
      "sefardita": {
        "translit": "Shemá",
        "som": "she-MÁ",
        "fala": "she-MÁ",
        "tts": "שמע",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šəmaʿ",
        "som": "she-MAʿ",
        "fala": "she-MAʿ",
        "tts": "שמע",
        "mp3": ""
      },
      "explicacao": "O imperativo é ordem direta à 2ª pessoa, formado do imperfeito sem o prefixo. שְׁמַע, ouve, abre a confissão de Israel em Dt 6.4: Ouve, Israel, o Senhor nosso Deus é o único Senhor."
    },
    {
      "id": "imp-paragogico",
      "original": "שִׁמְעָה",
      "traducao": "Imperativo paragógico — ouve, por favor",
      "classe": "4.4 · Imperativo com he final",
      "sefardita": {
        "translit": "Shimeá",
        "som": "shi-me-Á",
        "fala": "shi-me-Á",
        "tts": "שמעה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šimʿāh",
        "som": "shim-ʿĀH",
        "fala": "shim-ʿĀH",
        "tts": "שמעה",
        "mp3": ""
      },
      "explicacao": "O he paragógico no fim do imperativo acrescenta ênfase ou súplica. Em Sl 17.1, שִׁמְעָה יְהוָה צֶדֶק, ouve, Senhor, a justiça: Davi não ordena a Deus, suplica com urgência."
    },
    {
      "id": "proibicao",
      "original": "אַל־תִּירָא / לֹא תִרְצָח",
      "traducao": "Proibição: imediata × permanente",
      "classe": "4.4 · אַל e לֹא",
      "sefardita": {
        "translit": "Al-tirá / Lo tirtsách",
        "som": "al-ti-RÁ / lo tir-TSÁCH",
        "fala": "al-ti-RÁ / lo tir-TSÁCH",
        "tts": "אלתיראלאתרצח",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʾAl-tîrāʾ / Lōʾ tirṣāḥ",
        "som": "al-tî-RĀ / lō tir-TSĀḤ",
        "fala": "al-tî-RĀ / lō tir-TSĀḤ",
        "tts": "אלתיראלאתרצח",
        "mp3": ""
      },
      "explicacao": "אַל + jussivo proíbe a situação imediata: אַל־תִּירָא, não temas, diz Deus a Abrão em Gn 15.1. לֹא + imperfeito proíbe de modo permanente: לֹא תִרְצָח, não matarás (Êx 20.13)."
    },
    {
      "id": "jussivo",
      "original": "יְהִי אוֹר",
      "traducao": "Jussivo — haja luz",
      "classe": "4.4 · Jussivo 3ª pessoa",
      "sefardita": {
        "translit": "Iehi or",
        "som": "ie-HÍ OR",
        "fala": "ie-HÍ OR",
        "tts": "יהיאור",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yəhî ʾôr",
        "som": "ye-HÎ ÔR",
        "fala": "ye-HÎ ÔR",
        "tts": "יהיאור",
        "mp3": ""
      },
      "explicacao": "O jussivo expressa desejo ou ordem indireta, sobretudo na 3ª pessoa, muitas vezes em forma curta. יְהִי אוֹר, haja luz (Gn 1.3), é a palavra criadora de Deus: não é futuro comum, é vontade que se cumpre."
    },
    {
      "id": "coortativo",
      "original": "נֵלְכָה",
      "traducao": "Coortativo — vamos!",
      "classe": "4.4 · Coortativo 1ª pessoa",
      "sefardita": {
        "translit": "Nelchá",
        "som": "nel-CHÁ",
        "fala": "nel-CHÁ",
        "tts": "נלכה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Nēlḵāh",
        "som": "nēl-ḴĀH",
        "fala": "nēl-ḴĀH",
        "tts": "נלכה",
        "mp3": ""
      },
      "explicacao": "O coortativo é a 1ª pessoa do desejo e da resolução, com he final. Em Êx 3.18, נֵלְכָה־נָּא, vamos, pois, pede Moisés a Faraó em nome do povo: decisão e súplica juntas."
    },
    {
      "id": "inf-construto",
      "original": "לִשְׁמֹר / בְּהִבָּרְאָם",
      "traducao": "Infinitivo construto — para guardar",
      "classe": "4.4 · Infinitivo construto",
      "sefardita": {
        "translit": "Lishmór / Behibbareám",
        "som": "lish-MÓR / be-hib-ba-re-ÁM",
        "fala": "lish-MÓR / be-hib-ba-re-ÁM",
        "tts": "לשמרבהבראם",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Lišmōr / Bəhibbārəʾām",
        "som": "lish-MŌR / be-hib-bā-re-ʾĀM",
        "fala": "lish-MŌR / be-hib-bā-re-ʾĀM",
        "tts": "לשמרבהבראם",
        "mp3": ""
      },
      "explicacao": "O infinitivo construto é o substantivo verbal que recebe preposições e sufixos. לִשְׁמֹר, para guardar, o caminho da árvore da vida (Gn 3.24); בְּהִבָּרְאָם, quando foram criados, no Niphal com sufixo (Gn 2.4)."
    },
    {
      "id": "inf-absoluto",
      "original": "מוֹת תָּמוּת",
      "traducao": "Infinitivo absoluto — certamente morrerás",
      "classe": "4.4 · Infinitivo absoluto",
      "sefardita": {
        "translit": "Mot tamút",
        "som": "MOT ta-MÚT",
        "fala": "MOT ta-MÚT",
        "tts": "מותתמות",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Môṯ tāmûṯ",
        "som": "MÔṯ tā-MÛṯ",
        "fala": "MÔṯ tā-MÛṯ",
        "tts": "מותתמות",
        "mp3": ""
      },
      "explicacao": "O infinitivo absoluto antes do verbo finito intensifica a afirmação. Em Gn 2.17, מוֹת תָּמוּת, certamente morrerás: a repetição da raiz sela a certeza da sentença de Deus."
    },
    {
      "id": "participios",
      "original": "שֹׁמֵר / בָּרוּךְ",
      "traducao": "Particípios Qal — guardião e bendito",
      "classe": "4.4 · Particípio ativo e passivo",
      "sefardita": {
        "translit": "Shomér / Barúch",
        "som": "sho-MÉR / ba-RÚCH",
        "fala": "sho-MÉR / ba-RÚCH",
        "tts": "שמרברוך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šōmēr / Bārûḵ",
        "som": "shō-MĒR / bā-RÛḴ",
        "fala": "shō-MĒR / bā-RÛḴ",
        "tts": "שמרברוך",
        "mp3": ""
      },
      "explicacao": "O particípio ativo descreve quem age: שֹׁמֵר יִשְׂרָאֵל, o guarda de Israel, que não dormita (Sl 121.4). O passivo descreve quem recebe: בָּרוּךְ אַבְרָם, bendito seja Abrão, diz Melquisedeque em Gn 14.19."
    }
  ]
},
{
  "id": "mod-marcas-derivados",
  "menuNome": "Lição 4.5 · Marcas dos Troncos",
  "grupo": "Nível 2 · Básico",
  "tag": "Lição 4.5 • Troncos Derivados",
  "titulo": "Troncos Derivados: Niphal, Piel, Pual, Hiphil, Hophal e Hitpael",
  "descricao": "A marca visual de cada tronco derivado, para reconhecer a forma antes de traduzir.",
  "itens": [
    {
      "id": "marca-niphal",
      "original": "נִשְׁמָר",
      "traducao": "Marca do Niphal — foi guardado",
      "classe": "4.5 · Niphal",
      "sefardita": {
        "translit": "Nishmár",
        "som": "nish-MÁR",
        "fala": "nish-MÁR",
        "tts": "נשמר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Nišmār",
        "som": "nish-MĀR",
        "fala": "nish-MĀR",
        "tts": "נשמר",
        "mp3": ""
      },
      "explicacao": "No perfeito, o Niphal traz prefixo נִ; no imperfeito, daguesh na primeira radical. Em Os 12.14, por um profeta Israel נִשְׁמָר, foi guardado: a marca inicial entrega o tronco antes da tradução."
    },
    {
      "id": "marca-piel",
      "original": "דִּבֶּר",
      "traducao": "Marca do Piel — falou",
      "classe": "4.5 · Piel",
      "sefardita": {
        "translit": "Dibér",
        "som": "di-BÉR",
        "fala": "di-BÉR",
        "tts": "דבר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Dibbēr",
        "som": "dib-BĒR",
        "fala": "dib-BĒR",
        "tts": "דבר",
        "mp3": ""
      },
      "explicacao": "O Piel tem vogal i na primeira radical e daguesh forte na segunda. Em Êx 33.11, וְדִבֶּר יְהוָה, e falava o Senhor, com Moisés face a face. O ponto na letra do meio é a assinatura do Piel."
    },
    {
      "id": "marca-pual",
      "original": "כֻּפַּר",
      "traducao": "Marca do Pual — foi expiado",
      "classe": "4.5 · Pual",
      "sefardita": {
        "translit": "Kupár",
        "som": "ku-PÁR",
        "fala": "ku-PÁR",
        "tts": "כפר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Kuppar",
        "som": "kup-PAR",
        "fala": "kup-PAR",
        "tts": "כפר",
        "mp3": ""
      },
      "explicacao": "O Pual troca o i do Piel por u breve (qibbuts) na primeira radical, mantendo o daguesh na segunda. Em Is 6.7, וְכֻפַּר, e foi expiada, a iniquidade do profeta pela brasa do altar."
    },
    {
      "id": "marca-hiphil",
      "original": "הִגְדִּיל",
      "traducao": "Marca do Hiphil — engrandeceu",
      "classe": "4.5 · Hiphil",
      "sefardita": {
        "translit": "Higdíl",
        "som": "hig-DÍL",
        "fala": "hig-DÍL",
        "tts": "הגדיל",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hiḡdîl",
        "som": "hig-DÎL",
        "fala": "hig-DÎL",
        "tts": "הגדיל",
        "mp3": ""
      },
      "explicacao": "O Hiphil traz prefixo הִ no perfeito e vogal longa i antes da última radical. Em Sl 126.2, הִגְדִּיל יְהוָה, grandes coisas fez o Senhor: literalmente, engrandeceu a obra por nós."
    },
    {
      "id": "marca-hophal",
      "original": "וְהֻשְׁלַךְ",
      "traducao": "Marca do Hophal — foi lançado",
      "classe": "4.5 · Hophal",
      "sefardita": {
        "translit": "Vehushlách",
        "som": "ve-hush-LÁCH",
        "fala": "ve-hush-LÁCH",
        "tts": "והשלך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəhušlaḵ",
        "som": "ve-hush-LAḴ",
        "fala": "ve-hush-LAḴ",
        "tts": "והשלך",
        "mp3": ""
      },
      "explicacao": "O Hophal é o passivo do Hiphil, com prefixo de som o ou u: הָ ou הֻ. Em Dn 8.11, וְהֻשְׁלַךְ, e foi lançado por terra, o lugar do santuário. A forma do versículo leva הֻ, não הָ."
    },
    {
      "id": "marca-hitpael",
      "original": "וַיִּתְהַלֵּךְ",
      "traducao": "Marca do Hitpael — andou com Deus",
      "classe": "4.5 · Hitpael",
      "sefardita": {
        "translit": "Vait-haléch",
        "som": "vait-ha-LÉCH",
        "fala": "vait-ha-LÉCH",
        "tts": "ויתהלך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyiṯhallēḵ",
        "som": "vai-yit-hal-LĒḴ",
        "fala": "vai-yit-hal-LĒḴ",
        "tts": "ויתהלך",
        "mp3": ""
      },
      "explicacao": "O Hitpael traz prefixo הִתְ e daguesh na segunda radical, com sentido reflexivo ou contínuo. Em Gn 5.22, וַיִּתְהַלֵּךְ חֲנוֹךְ, e andou Enoque, com Deus: andar como modo de vida."
    },
    {
      "id": "marca-metatese",
      "original": "וָאֶשְׁתַּמְּרָה",
      "traducao": "Metátese no Hitpael — guardei-me",
      "classe": "4.5 · Hitpael e sibilantes",
      "sefardita": {
        "translit": "Vaeshtammerá",
        "som": "va-esh-ta-me-RÁ",
        "fala": "va-esh-ta-me-RÁ",
        "tts": "ואשתמרה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wāʾeštammərāh",
        "som": "vā-esh-tam-me-RĀH",
        "fala": "vā-esh-tam-me-RĀH",
        "tts": "ואשתמרה",
        "mp3": ""
      },
      "explicacao": "Quando a raiz começa com sibilante (שׁ, ס, צ), o ת do Hitpael troca de lugar com ela: é a metátese. Em 2Sm 22.24, Davi diz וָאֶשְׁתַּמְּרָה, e guardei-me, da minha iniquidade. A forma real é 1ª pessoa com vav, da raiz שׁמר."
    }
  ]
},
{
  "id": "mod-nuances",
  "menuNome": "Lição 4.6 · Nuances dos Troncos",
  "grupo": "Nível 2 · Básico",
  "tag": "Lição 4.6 • Vozes e Nuances",
  "titulo": "Vozes e Nuances Semânticas Detalhadas",
  "descricao": "O que cada tronco acrescenta ao sentido: tornar, declarar, fazer ouvir, deixar-se buscar.",
  "itens": [
    {
      "id": "piel-factitivo",
      "original": "קִדֵּשׁ",
      "traducao": "Piel factitivo — santificar",
      "classe": "4.6 · Piel factitivo",
      "sefardita": {
        "translit": "Kidésh",
        "som": "ki-DÉSH",
        "fala": "ki-DÉSH",
        "tts": "קדש",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Qiddēš",
        "som": "qid-DĒSH",
        "fala": "qid-DĒSH",
        "tts": "קדש",
        "mp3": ""
      },
      "explicacao": "O Piel factitivo torna alguém ou algo no estado que a raiz nomeia. Da raiz קדשׁ, ser santo, קִדֵּשׁ é santificar, separar como santo: Deus קִדֵּשׁ, santificou, o sétimo dia em Gn 2.3."
    },
    {
      "id": "piel-denominativo",
      "original": "דִּבֶּר / בֵּרַךְ",
      "traducao": "Piel denominativo — falar e abençoar",
      "classe": "4.6 · Piel denominativo",
      "sefardita": {
        "translit": "Dibér / Berách",
        "som": "di-BÉR / be-RÁCH",
        "fala": "di-BÉR / be-RÁCH",
        "tts": "דברברך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Dibbēr / Bērāḵ",
        "som": "dib-BĒR / bē-RĀḴ",
        "fala": "dib-BĒR / bē-RĀḴ",
        "tts": "דברברך",
        "mp3": ""
      },
      "explicacao": "Há Piel formado de substantivo: de דָּבָר, palavra, vem דִּבֶּר, falar (Êx 33.11); de בְּרָכָה, bênção, vem בֵּרַךְ, abençoar, como Deus בֵּרַךְ as criaturas em Gn 1.22 na forma וַיְבָרֶךְ."
    },
    {
      "id": "piel-declarativo",
      "original": "צִדְּקָה",
      "traducao": "Piel declarativo — declarar justo",
      "classe": "4.6 · Piel declarativo/estimativo",
      "sefardita": {
        "translit": "Tsidká",
        "som": "tsid-KÁ",
        "fala": "tsid-KÁ",
        "tts": "צדקה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Ṣiddəqāh",
        "som": "tsid-de-QĀH",
        "fala": "tsid-de-QĀH",
        "tts": "צדקה",
        "mp3": ""
      },
      "explicacao": "O Piel declarativo declara alguém como sendo o que a raiz diz. Em Jr 3.11, צִדְּקָה נַפְשָׁהּ, justificou-se a sua alma, a rebelde Israel mostrou-se mais justa que Judá. A forma do versículo é feminina, צִדְּקָה."
    },
    {
      "id": "hiphil-causativo",
      "original": "הַשְׁמִיעוּ",
      "traducao": "Hiphil causativo — fazei ouvir",
      "classe": "4.6 · Hiphil causativo",
      "sefardita": {
        "translit": "Hashmiú",
        "som": "hash-mi-Ú",
        "fala": "hash-mi-Ú",
        "tts": "השמיעו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hašmîʿû",
        "som": "hash-mî-ʿÛ",
        "fala": "hash-mî-ʿÛ",
        "tts": "השמיעו",
        "mp3": ""
      },
      "explicacao": "O Hiphil causativo faz outro praticar a ação: da raiz שׁמע, ouvir, הַשְׁמִיעוּ é fazei ouvir, proclamai. Em Is 45.21, Deus desafia: הַשְׁמִיעוּ, proclamai, e achegai-vos. A forma do versículo é imperativo plural."
    },
    {
      "id": "hiphil-declarativo",
      "original": "הִצְדִּיק",
      "traducao": "Hiphil declarativo — absolver",
      "classe": "4.6 · Hiphil interno/declarativo",
      "sefardita": {
        "translit": "Hitsdík",
        "som": "hits-DÍK",
        "fala": "hits-DÍK",
        "tts": "הצדיק",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hiṣdîq",
        "som": "hits-DÎQ",
        "fala": "hits-DÎQ",
        "tts": "הצדיק",
        "mp3": ""
      },
      "explicacao": "O Hiphil também declara ou exibe uma qualidade: הִצְדִּיק é declarar justo, absolver. Em Dt 25.1, os juízes הִצְדִּיקוּ, absolverão, o justo e condenarão o ímpio: a sentença reconhece a justiça de quem a tem."
    },
    {
      "id": "niphal-tolerativo",
      "original": "נִדְרַשְׁתִּי",
      "traducao": "Niphal tolerativo — deixei-me buscar",
      "classe": "4.6 · Niphal médio/tolerativo",
      "sefardita": {
        "translit": "Nidrashtí",
        "som": "ni-drash-TÍ",
        "fala": "ni-drash-TÍ",
        "tts": "נדרשתי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Niḏrašti",
        "som": "ni-drash-TI",
        "fala": "ni-drash-TI",
        "tts": "נדרשתי",
        "mp3": ""
      },
      "explicacao": "O Niphal tolerativo ou médio mostra o sujeito deixando-se alcançar pela ação. Em Is 65.1, Deus diz נִדְרַשְׁתִּי, deixei-me buscar, pelos que não perguntavam por mim. A forma real é 1ª pessoa: Deus se deixa encontrar."
    }
  ]
},
{
  "id": "mod-sufixos-verbo",
  "menuNome": "Lição 4.7 · Sufixos no Verbo",
  "grupo": "Nível 2 · Básico",
  "tag": "Lição 4.7 • Sufixos Pronominais",
  "titulo": "Sufixos Pronominais Ligados a Verbos",
  "descricao": "O pronome objeto colado ao fim do verbo: -me, -te, -o, -a, -nos, -os.",
  "itens": [
    {
      "id": "suf-conceito",
      "original": "שְׁמָרַנִי",
      "traducao": "Objeto direto afixado — ele me guardou",
      "classe": "4.7 · Conceito",
      "sefardita": {
        "translit": "Shemaraní",
        "som": "she-ma-ra-NÍ",
        "fala": "she-ma-ra-NÍ",
        "tts": "שמרני",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šəmāranî",
        "som": "she-mā-ra-NÎ",
        "fala": "she-mā-ra-NÎ",
        "tts": "שמרני",
        "mp3": ""
      },
      "explicacao": "O hebraico cola o pronome objeto ao fim do verbo, dispensando a partícula אֵת: שְׁמָרַנִי, ele me guardou, traz verbo e objeto numa palavra só. Reconhecer o sufixo é ler quem recebe a ação sem dicionário."
    },
    {
      "id": "suf-1sing",
      "original": "הוֹשִׁיעֵנִי",
      "traducao": "Sufixo -me — salva-me",
      "classe": "4.7 · 1ª pessoa singular",
      "sefardita": {
        "translit": "Hoshiení",
        "som": "ho-shi-e-NÍ",
        "fala": "ho-shi-e-NÍ",
        "tts": "הושיעני",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hôšîʿēnî",
        "som": "hô-shî-ʿĒ-nî",
        "fala": "hô-shî-ʿĒ-nî",
        "tts": "הושיעני",
        "mp3": ""
      },
      "explicacao": "O sufixo ־נִי marca me. Em Sl 6.5, הוֹשִׁיעֵנִי, salva-me, clama Davi: imperativo com o objeto colado. Quem salva é Deus; quem é salvo está no fim da palavra."
    },
    {
      "id": "suf-2pessoa",
      "original": "בֵּרַכְךָ",
      "traducao": "Sufixo -te — ele te abençoou",
      "classe": "4.7 · 2ª pessoa",
      "sefardita": {
        "translit": "Berachchá",
        "som": "be-rach-CHÁ",
        "fala": "be-rach-CHÁ",
        "tts": "ברכך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bēraḵḵā",
        "som": "bē-raḵ-ḴĀ",
        "fala": "bē-raḵ-ḴĀ",
        "tts": "ברכך",
        "mp3": ""
      },
      "explicacao": "O sufixo ־ךָ marca te, masculino singular. Em Dt 2.7, בֵּרַכְךָ יְהוָה, o Senhor te abençoou, em toda a obra das tuas mãos. No feminino, a forma correspondente é ־ךְ."
    },
    {
      "id": "suf-3masc",
      "original": "וַיְבָרְכֵהוּ",
      "traducao": "Sufixo -o — e abençoou-o",
      "classe": "4.7 · 3ª pessoa masculino",
      "sefardita": {
        "translit": "Vaivarchéhu",
        "som": "vai-var-CHE-hu",
        "fala": "vai-var-CHE-hu",
        "tts": "ויברכהו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Waybārəḵēhû",
        "som": "vai-vā-re-ḴĒ-hû",
        "fala": "vai-vā-re-ḴĒ-hû",
        "tts": "ויברכהו",
        "mp3": ""
      },
      "explicacao": "O sufixo de 3ª pessoa masculino aparece como ־הוּ ou ־וֹ. Em Gn 27.23, Isaque וַיְבָרְכֵהוּ, e abençoou-o, a Jacó disfarçado. O exemplo real usa a forma longa ־הוּ."
    },
    {
      "id": "suf-3fem",
      "original": "יְדָעָהּ",
      "traducao": "Sufixo -a — conheceu-a",
      "classe": "4.7 · 3ª pessoa feminino",
      "sefardita": {
        "translit": "Iedaáh",
        "som": "ie-da-ÁH",
        "fala": "ie-da-ÁH",
        "tts": "ידעה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yəḏāʿāh",
        "som": "ye-dā-ʿĀH",
        "fala": "ye-dā-ʿĀH",
        "tts": "ידעה",
        "mp3": ""
      },
      "explicacao": "O sufixo feminino ־הָ leva mappiq, o ponto no he final que mostra que a letra se pronuncia. Em Gn 4.1, Adão יְדָעָהּ, conheceu-a, a Eva: o ponto final carrega o objeto inteiro."
    },
    {
      "id": "suf-plural",
      "original": "הוֹצֵאתָנוּ / וַיּוֹשִׁיעֵם",
      "traducao": "Sufixos do plural — -nos e -os",
      "classe": "4.7 · Plural",
      "sefardita": {
        "translit": "Hotsêtanu / Vaioshiem",
        "som": "ho-tsê-TA-nu / vai-o-shi-ÊM",
        "fala": "ho-tsê-TA-nu / vai-o-shi-ÊM",
        "tts": "הוצאתנוויושיעם",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hôṣēʾṯānû / Wayyôšîʿēm",
        "som": "hô-tsē-ṯā-NÛ / vai-yô-shî-ʿĒM",
        "fala": "hô-tsē-ṯā-NÛ / vai-yô-shî-ʿĒM",
        "tts": "הוצאתנוויושיעם",
        "mp3": ""
      },
      "explicacao": "No plural, ־נוּ é nos e ־ם é os. Em Sl 66.12, הוֹצֵאתָנוּ, tiraste-nos, para a abundância; em Sl 106.8, וַיּוֹשִׁיעֵם, e salvou-os, por amor do seu nome. Os exemplos do prompt traziam referências que não têm essas formas, por isso foram trocados por estes reais."
    }
  ]
}
);


// NÍVEL 3 — Módulo 5 (5.1–5.6) e Módulo 6 (6.1–6.3) (prévia, nada publicado)
MODULOS_ESTUDO.push(
{
  "id": "mod-verbos-guturais",
  "menuNome": "Lição 5.1 · Verbos Guturais",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 5.1 • Guturais",
  "titulo": "Verbos com Letras Guturais",
  "descricao": "Como Alef, He, Chet, Ayin e Resh mudam vogais e recusam o daguesh forte, com exemplos bíblicos reais.",
  "itens": [
    {
      "id": "gut-regras",
      "original": "א ה ח ע ר",
      "traducao": "As três regras das guturais",
      "classe": "5.1 · Regras fonológicas",
      "sefardita": {
        "translit": "Alef, He, Chet, Ayin, Resh",
        "som": "Alef, He, Chet, Ayin, Resh",
        "fala": "Alef, He, Chet, Ayin, Resh",
        "tts": "א ה ח ע ר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʾĀlep̄, Hē, Ḥêt, ʿAyin, Rêš",
        "som": "ʾĀlep̄, Hē, Ḥêt, ʿAyin, Rêš",
        "fala": "ʾĀlep̄, Hē, Ḥêt, ʿAyin, Rêš",
        "tts": "א ה ח ע ר",
        "mp3": ""
      },
      "explicacao": "As guturais א ה ח ע, e em geral também ר, não recebem daguesh forte: a vogal anterior alonga por compensação ou a duplicação fica só virtual. Preferem vogais da classe A e, quando levam shevá, usam shevá composto (chatef). Em Gn 1.1, הָאָרֶץ mostra qamets no artigo antes do Alef. Sefardita e Tiberiana coincidem nestas regras; muda a transliteração."
    },
    {
      "id": "gut-pe",
      "original": "עָמַד / וַיַּעֲמֹד",
      "traducao": "Pe-Gutural: עמד, ficar de pé",
      "classe": "5.1 · Pe-Gutural • H5975",
      "sefardita": {
        "translit": "Amád / Vaiamód",
        "som": "Amád / Vaiamód",
        "fala": "Amád / Vaiamód",
        "tts": "עמד  ויעמד",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʿĀmaḏ / Wayyaʿămōḏ",
        "som": "ʿĀmaḏ / Wayyaʿămōḏ",
        "fala": "ʿĀmaḏ / Wayyaʿămōḏ",
        "tts": "עמד  ויעמד",
        "mp3": ""
      },
      "explicacao": "Com gutural na primeira radical, o shevá vira chatef patach: וַיַּעֲמֹד, e parou, em 2Rs 4.6, dito do azeite. O perfeito עָמַד aparece em Gn 19.27, o lugar onde Abraão tinha estado diante do Senhor."
    },
    {
      "id": "gut-niphal",
      "original": "יֵאָמֵר",
      "traducao": "Niphal com Alef: alongamento compensatório",
      "classe": "5.1 · Niphal gutural • H559",
      "sefardita": {
        "translit": "Ieamér",
        "som": "Ieamér",
        "fala": "Ieamér",
        "tts": "יאמר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yēʾāmēr",
        "som": "Yēʾāmēr",
        "fala": "Yēʾāmēr",
        "tts": "יאמר",
        "mp3": ""
      },
      "explicacao": "No Niphal de אמר, o Alef não pode receber o daguesh esperado; a vogal do prefixo alonga para tsere: יֵאָמֵר, será dito, em Gn 10.9, na explicação do provérbio sobre Ninrode."
    },
    {
      "id": "gut-ayin",
      "original": "בָּחַר / וַיְבָרֶךְ",
      "traducao": "Ayin-Gutural: בחר e ברך",
      "classe": "5.1 · Ayin-Gutural • H977 / H1288",
      "sefardita": {
        "translit": "Bachár / Vaivaréch",
        "som": "Bachár / Vaivaréch",
        "fala": "Bachár / Vaivaréch",
        "tts": "בחר  ויברך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bāḥar / Wayḇārek",
        "som": "Bāḥar / Wayḇārek",
        "fala": "Bāḥar / Wayḇārek",
        "tts": "בחר  ויברך",
        "mp3": ""
      },
      "explicacao": "A gutural no meio puxa vogal A: בָּחַר, escolheu, em Dt 7.6. No Piel de ברך, o Resh recusa o daguesh e o hireq alonga para tsere: וַיְבָרֶךְ, e abençoou, em Gn 1.22."
    },
    {
      "id": "gut-lamed",
      "original": "שְׁלָחַנִי / יִשְׁלַח",
      "traducao": "Lamed-Gutural: שלח, enviar",
      "classe": "5.1 · Lamed-Gutural • H7971",
      "sefardita": {
        "translit": "Shelacháni / Ishlách",
        "som": "Shelacháni / Ishlách",
        "fala": "Shelacháni / Ishlách",
        "tts": "שלחני  ישלח",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šəlāḥanî / Yišlaḥ",
        "som": "Šəlāḥanî / Yišlaḥ",
        "fala": "Šəlāḥanî / Yišlaḥ",
        "tts": "שלחני  ישלח",
        "mp3": ""
      },
      "explicacao": "Com gutural no fim, a vogal temática tende a patach: יִשְׁלַח, enviará/estenda, em Gn 3.22. José diz שְׁלָחַנִי, enviou-me, referindo-se a Deus, em Gn 45.5."
    },
    {
      "id": "gut-furtivo",
      "original": "שָׁמוֹעַ / מַצְלִיחַ",
      "traducao": "Patach furtivo final",
      "classe": "5.1 · Patach furtivo • H8085 / H6743",
      "sefardita": {
        "translit": "Shamóa / Matslíach",
        "som": "Shamóa / Matslíach",
        "fala": "Shamóa / Matslíach",
        "tts": "שמוע  מצליח",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šāmôaʿ / Maṣlîaḥ",
        "som": "Šāmôaʿ / Maṣlîaḥ",
        "fala": "Šāmôaʿ / Maṣlîaḥ",
        "tts": "שמוע  מצליח",
        "mp3": ""
      },
      "explicacao": "Depois de vogal longa que não é A, um patach furtivo soa antes da gutural final ח, ע ou הּ: שָׁמוֹעַ תִּשְׁמְעוּ, se ouvirdes atentamente, em Dt 11.13; מַצְלִיחַ, próspero, dito de José em Gn 39.2. Escreve-se sob a gutural, pronuncia-se antes dela."
    }
  ]
},
{
  "id": "mod-pe-nun-alef",
  "menuNome": "Lição 5.2 · Pe-Nun e Pe-Alef",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 5.2 • Assimilação",
  "titulo": "Assimilação do Nun e verbos Pe-Alef",
  "descricao": "O Nun inicial que some e dobra a letra seguinte, o לקח que imita esse padrão e os cinco verbos Pe-Alef.",
  "itens": [
    {
      "id": "penun-regra",
      "original": "נ־פ־ל",
      "traducao": "Regra da assimilação do Nun",
      "classe": "5.2 · Pe-Nun • H5307",
      "sefardita": {
        "translit": "N-F-L (nafal, cair)",
        "som": "N-F-L (nafal, cair)",
        "fala": "N-F-L (nafal, cair)",
        "tts": "נפל",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "N-P-L (nāp̄al)",
        "som": "N-P-L (nāp̄al)",
        "fala": "N-P-L (nāp̄al)",
        "tts": "נפל",
        "mp3": ""
      },
      "explicacao": "Quando o Nun inicial fecharia sílaba com shevá mudo, ele se assimila à consoante seguinte e o sinal visível é um daguesh forte nela. A raiz continua sendo נ־פ־ל, cair, mesmo quando o Nun some da forma."
    },
    {
      "id": "penun-imperfeito",
      "original": "יִפֹּל",
      "traducao": "Pe-Nun no imperfeito: יפל",
      "classe": "5.2 · Pe-Nun Qal • H5307",
      "sefardita": {
        "translit": "Ipól",
        "som": "Ipól",
        "fala": "Ipól",
        "tts": "יפל",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yippōl",
        "som": "Yippōl",
        "fala": "Yippōl",
        "tts": "יפל",
        "mp3": ""
      },
      "explicacao": "יִפֹּל, cairá, em Sl 91.7: caiam mil ao teu lado. O Nun da raiz נפל assimilou-se ao Pe, que aparece dobrado pelo daguesh. Sem reconhecer a assimilação, a raiz parece ter só duas letras."
    },
    {
      "id": "penun-hiphil",
      "original": "הִגִּיד / וַיַּצִּלֵם",
      "traducao": "Pe-Nun no Hiphil",
      "classe": "5.2 · Pe-Nun Hiphil • H5046 / H5337",
      "sefardita": {
        "translit": "Higuíd / Vaiatsilém",
        "som": "Higuíd / Vaiatsilém",
        "fala": "Higuíd / Vaiatsilém",
        "tts": "הגיד  ויצלם",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Higgîḏ / Wayyaṣṣîlēm",
        "som": "Higgîḏ / Wayyaṣṣîlēm",
        "fala": "Higgîḏ / Wayyaṣṣîlēm",
        "tts": "הגיד  ויצלם",
        "mp3": ""
      },
      "explicacao": "הִגִּיד, anunciou, em Gn 3.11, de נגד; וַיַּצִּלֵם, e livrou-os, em Êx 18.8, de נצל. Nos dois, o Nun sumiu e o daguesh na segunda radical denuncia a assimilação."
    },
    {
      "id": "penun-laqach",
      "original": "וַיִּקַּח / קַח",
      "traducao": "לקח comporta-se como Pe-Nun",
      "classe": "5.2 · Irregular לקח • H3947",
      "sefardita": {
        "translit": "Vaicách / Cach",
        "som": "Vaicách / Cach",
        "fala": "Vaicách / Cach",
        "tts": "ויקח  קח",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyiqqaḥ / Qaḥ",
        "som": "Wayyiqqaḥ / Qaḥ",
        "fala": "Wayyiqqaḥ / Qaḥ",
        "tts": "ויקח  קח",
        "mp3": ""
      },
      "explicacao": "לקח, tomar, assimila o Lamed inicial como se fosse Nun: וַיִּקַּח, e tomou, em Gn 2.15, com daguesh no Qof. No imperativo, קַח, toma, em Gn 12.19."
    },
    {
      "id": "pealef-cinco",
      "original": "אמר אכל אבד אבה אפה",
      "traducao": "Os cinco verbos Pe-Alef",
      "classe": "5.2 · Pe-Alef",
      "sefardita": {
        "translit": "Amar, Achal, Avad, Ava, Afa",
        "som": "Amar, Achal, Avad, Ava, Afa",
        "fala": "Amar, Achal, Avad, Ava, Afa",
        "tts": "אמר אכל אבד אבה אפה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʾĀmar, ʾākal, ʾāḇaḏ, ʾāḇāh, ʾāp̄āh",
        "som": "ʾĀmar, ʾākal, ʾāḇaḏ, ʾāḇāh, ʾāp̄āh",
        "fala": "ʾĀmar, ʾākal, ʾāḇaḏ, ʾāḇāh, ʾāp̄āh",
        "tts": "אמר אכל אבד אבה אפה",
        "mp3": ""
      },
      "explicacao": "Cinco raízes comuns perdem o som consonantal do Alef inicial no imperfeito Qal e a vogal do prefixo vira holem: אמר dizer, אכל comer, אבד perecer, אבה querer/consentir e אפה assar."
    },
    {
      "id": "pealef-exemplos",
      "original": "יֹאמְרוּ / תֹּאכֵל",
      "traducao": "Pe-Alef em uso",
      "classe": "5.2 · Pe-Alef • H559 / H398",
      "sefardita": {
        "translit": "Iomrú / Tochél",
        "som": "Iomrú / Tochél",
        "fala": "Iomrú / Tochél",
        "tts": "יאמרו  תאכל",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yōʾmərû / Tōʾkēl",
        "som": "Yōʾmərû / Tōʾkēl",
        "fala": "Yōʾmərû / Tōʾkēl",
        "tts": "יאמרו  תאכל",
        "mp3": ""
      },
      "explicacao": "יֹאמְרוּ תָמִיד, digam continuamente, em Sl 35.27; אָכֹל תֹּאכֵל, comerás livremente, em Gn 2.16, com infinitivo absoluto reforçando o imperfeito. O Alef está escrito, mas quiescente, e o prefixo leva holem."
    }
  ]
},
{
  "id": "mod-pe-yod-lamed-alef",
  "menuNome": "Lição 5.3 · Pe-Yod e Lamed-Alef",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 5.3 • Yod, Vav e Alef",
  "titulo": "Verbos Pe-Yod/Vav e Lamed-Alef",
  "descricao": "A primeira radical que cai no imperativo, o Vav original que reaparece e o Alef final silencioso.",
  "itens": [
    {
      "id": "peyod-perfeito",
      "original": "יָשַׁב / יָדַע",
      "traducao": "Pe-Yod no perfeito Qal",
      "classe": "5.3 · Pe-Yod • H3427 / H3045",
      "sefardita": {
        "translit": "Iasháv / Iadá",
        "som": "Iasháv / Iadá",
        "fala": "Iasháv / Iadá",
        "tts": "ישב  ידע",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yāšaḇ / Yāḏaʿ",
        "som": "Yāšaḇ / Yāḏaʿ",
        "fala": "Yāšaḇ / Yāḏaʿ",
        "tts": "ישב  ידע",
        "mp3": ""
      },
      "explicacao": "יָשַׁב, habitou, em Gn 13.12, de Abrão e de Ló; יָדַע, conheceu, em Gn 4.1. No perfeito, o Yod inicial aparece normalmente; a fraqueza surge sobretudo no imperfeito e no imperativo."
    },
    {
      "id": "peyod-imperativo",
      "original": "שֵׁב / לֶךְ־לְךָ",
      "traducao": "Queda da primeira radical",
      "classe": "5.3 · Imperativo • H3427 / H1980",
      "sefardita": {
        "translit": "Shev / Lech-lechá",
        "som": "Shev / Lech-lechá",
        "fala": "Shev / Lech-lechá",
        "tts": "שב  לךלך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šēḇ / Lek-ləkā",
        "som": "Šēḇ / Lek-ləkā",
        "fala": "Šēḇ / Lek-ləkā",
        "tts": "שב  לךלך",
        "mp3": ""
      },
      "explicacao": "No imperativo a primeira radical cai: שֵׁב לִימִינִי, assenta-te à minha direita, em Sl 110.1. הלך segue padrão parecido: לֶךְ־לְךָ, vai-te, em Gn 12.1, com segol."
    },
    {
      "id": "peyod-hiphil",
      "original": "הוֹשִׁיעָה־לּוֹ / נוֹלַד",
      "traducao": "O Vav original reaparece",
      "classe": "5.3 · Hiphil e Niphal • H3467 / H3205",
      "sefardita": {
        "translit": "Hoshia-lô / Nolád",
        "som": "Hoshia-lô / Nolád",
        "fala": "Hoshia-lô / Nolád",
        "tts": "הושיעהלו  נולד",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hôšîʿāh-llô / Nôlaḏ",
        "som": "Hôšîʿāh-llô / Nôlaḏ",
        "fala": "Hôšîʿāh-llô / Nôlaḏ",
        "tts": "הושיעהלו  נולד",
        "mp3": ""
      },
      "explicacao": "Muitos Pe-Yod eram originalmente Pe-Vav. No Hiphil o Vav volta como holem: הוֹשִׁיעָה־לּוֹ, salvou para si, em Sl 98.1. No Niphal, נוֹלַד, nasceu, em Ec 4.14."
    },
    {
      "id": "lamedalef-conceito",
      "original": "מ־צ־א / י־צ־א",
      "traducao": "Conceito Lamed-Alef",
      "classe": "5.3 · Lamed-Alef • H4672 / H3318",
      "sefardita": {
        "translit": "M-TS-A / I-TS-A",
        "som": "M-TS-A / I-TS-A",
        "fala": "M-TS-A / I-TS-A",
        "tts": "מצא  יצא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "M-Ṣ-ʾ / Y-Ṣ-ʾ",
        "som": "M-Ṣ-ʾ / Y-Ṣ-ʾ",
        "fala": "M-Ṣ-ʾ / Y-Ṣ-ʾ",
        "tts": "מצא  יצא",
        "mp3": ""
      },
      "explicacao": "Com Alef na terceira radical, o Alef final fica quiescente e a vogal anterior alonga, como em מצא, achar, e יצא, sair. A sílaba parece fechada na escrita, mas foneticamente é aberta."
    },
    {
      "id": "lamedalef-qal",
      "original": "מָצָא / מָצָאתִי",
      "traducao": "Lamed-Alef no Qal",
      "classe": "5.3 · Lamed-Alef Qal • H4672",
      "sefardita": {
        "translit": "Matsá / Matsáti",
        "som": "Matsá / Matsáti",
        "fala": "Matsá / Matsáti",
        "tts": "מצא  מצאתי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Māṣāʾ / Māṣāʾtî",
        "som": "Māṣāʾ / Māṣāʾtî",
        "fala": "Māṣāʾ / Māṣāʾtî",
        "tts": "מצא  מצאתי",
        "mp3": ""
      },
      "explicacao": "מָצָא חֵן, achou graça, dito de Noé em Gn 6.8; מָצָאתִי חֵן, achei graça, em Gn 18.3. Antes de sufixo consonantal o Alef permanece escrito e a vogal é longa."
    },
    {
      "id": "lamedalef-derivados",
      "original": "נִמְצָא / הוֹצֵאתִיךָ",
      "traducao": "Lamed-Alef no Niphal e Hiphil",
      "classe": "5.3 · Niphal e Hiphil • H4672 / H3318",
      "sefardita": {
        "translit": "Nimtsá / Hotséticha",
        "som": "Nimtsá / Hotséticha",
        "fala": "Nimtsá / Hotséticha",
        "tts": "נמצא  הוצאתיך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Nimṣāʾ / Hôṣēʾtîkā",
        "som": "Nimṣāʾ / Hôṣēʾtîkā",
        "fala": "Nimṣāʾ / Hôṣēʾtîkā",
        "tts": "נמצא  הוצאתיך",
        "mp3": ""
      },
      "explicacao": "נִמְצָא הַגָּבִיעַ, em cuja mão se achar o copo, em Gn 44.17; הוֹצֵאתִיךָ, tirei-te, em Êx 20.2, onde Deus se apresenta como quem tirou Israel do Egito. O Alef alonga a vogal e não fecha a sílaba."
    }
  ]
},
{
  "id": "mod-lamed-he",
  "menuNome": "Lição 5.4 · Lamed-He",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 5.4 • Verbos em He",
  "titulo": "Verbos Terminados em He",
  "descricao": "A classe frequente dos verbos em ה, suas terminações, a queda do He e a forma curta da narrativa.",
  "itens": [
    {
      "id": "lamedhe-origem",
      "original": "בָּנָה / רָאָה",
      "traducao": "Origem e forma do perfeito",
      "classe": "5.4 · Lamed-He • H1129 / H7200",
      "sefardita": {
        "translit": "Baná / Raá",
        "som": "Baná / Raá",
        "fala": "Baná / Raá",
        "tts": "בנה  ראה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bānāh / Rāʾāh",
        "som": "Bānāh / Rāʾāh",
        "fala": "Bānāh / Rāʾāh",
        "tts": "בנה  ראה",
        "mp3": ""
      },
      "explicacao": "Verbos Lamed-He terminam o perfeito 3ms em qamets-He: בָּנָה, edificou, em 1Rs 6.2; רָאָה, viu, em Gn 29.10. Esse ה final não é sufixo feminino, é a marca da classe, vinda de antigas raízes em Yod ou Vav."
    },
    {
      "id": "lamedhe-terminacoes",
      "original": "יִבְנֶה / בּוֹנֵה",
      "traducao": "Terminações vocálicas",
      "classe": "5.4 · Terminações • H1129",
      "sefardita": {
        "translit": "Iivné / Boné",
        "som": "Iivné / Boné",
        "fala": "Iivné / Boné",
        "tts": "יבנה  בונה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yiḇneh / Bôneh",
        "som": "Yiḇneh / Bôneh",
        "fala": "Yiḇneh / Bôneh",
        "tts": "יבנה  בונה",
        "mp3": ""
      },
      "explicacao": "O padrão é: perfeito em ־ָה, imperfeito e particípio em ־ֶה, imperativo em ־ֵה. Exemplos: יִבְנֶה־בַּיִת, edificará uma casa, em 2Sm 7.13; בּוֹנֵה יְרוּשָׁלִַם, o que edifica Jerusalém, em Sl 147.2."
    },
    {
      "id": "lamedhe-queda",
      "original": "בָּנוּ / וַיִּרְאוּ",
      "traducao": "Queda do He antes de sufixo vocálico",
      "classe": "5.4 · Sufixos vocálicos • H1129 / H7200",
      "sefardita": {
        "translit": "Banú / Vairú",
        "som": "Banú / Vairú",
        "fala": "Banú / Vairú",
        "tts": "בנו  ויראו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bānû / Wayyirʾû",
        "som": "Bānû / Wayyirʾû",
        "fala": "Bānû / Wayyirʾû",
        "tts": "בנו  ויראו",
        "mp3": ""
      },
      "explicacao": "Antes de terminação que começa por vogal, o He cai: בָּנוּ, edificaram, em Gn 11.5; וַיִּרְאוּ, e viram, em Gn 12.14. A raiz continua reconhecível pelas duas primeiras consoantes e pelo contexto."
    },
    {
      "id": "lamedhe-yod",
      "original": "בָּנִיתִי / רָאִיתִי",
      "traducao": "Yod antes de sufixo consonantal",
      "classe": "5.4 · Sufixos consonantais • H1129 / H7200",
      "sefardita": {
        "translit": "Baníti / Raíti",
        "som": "Baníti / Raíti",
        "fala": "Baníti / Raíti",
        "tts": "בניתי  ראיתי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bānîṯî / Rāʾîṯî",
        "som": "Bānîṯî / Rāʾîṯî",
        "fala": "Bānîṯî / Rāʾîṯî",
        "tts": "בניתי  ראיתי",
        "mp3": ""
      },
      "explicacao": "Antes de sufixo consonantal, o Yod antigo reaparece: בָּנִיתִי, edifiquei, em 1Rs 8.13; רָאִיתִי, vi, em Gn 31.12. É a prova visível da origem Lamed-Yod da classe."
    },
    {
      "id": "lamedhe-infinitivo",
      "original": "לִבְנוֹת / לִרְאוֹת",
      "traducao": "Infinitivo construto em ־וֹת",
      "classe": "5.4 · Infinitivo construto • H1129 / H7200",
      "sefardita": {
        "translit": "Livnót / Lirót",
        "som": "Livnót / Lirót",
        "fala": "Livnót / Lirót",
        "tts": "לבנות  לראות",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Liḇnôṯ / Lirʾôṯ",
        "som": "Liḇnôṯ / Lirʾôṯ",
        "fala": "Liḇnôṯ / Lirʾôṯ",
        "tts": "לבנות  לראות",
        "mp3": ""
      },
      "explicacao": "O infinitivo construto Lamed-He termina em ־וֹת: לִבְנוֹת, para edificar, em 1Cr 22.2; לִרְאוֹת, para ver, em Gn 11.5, quando o Senhor desce a ver a cidade e a torre."
    },
    {
      "id": "lamedhe-apocope",
      "original": "וַיִּבֶן / וַיַּרְא",
      "traducao": "Forma apocopada na narrativa",
      "classe": "5.4 · Wayyiqtol • H1129 / H7200",
      "sefardita": {
        "translit": "Vaivén / Vaiár",
        "som": "Vaivén / Vaiár",
        "fala": "Vaivén / Vaiár",
        "tts": "ויבן  וירא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyiḇen / Wayyarʾ",
        "som": "Wayyiḇen / Wayyarʾ",
        "fala": "Wayyiḇen / Wayyarʾ",
        "tts": "ויבן  וירא",
        "mp3": ""
      },
      "explicacao": "No Wayyiqtol e no jussivo o He final cai e a vogal encurta: וַיִּבֶן, e edificou, em Gn 2.22; וַיַּרְא, e viu, em Gn 1.4. É a forma curta que o aluno mais encontra na narrativa."
    }
  ]
},
{
  "id": "mod-concavos-duplos",
  "menuNome": "Lição 5.5 · Côncavos e Duplos",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 5.5 • Ayin-Vav/Yod e Ayin-Ayin",
  "titulo": "Verbos Côncavos e Duplos",
  "descricao": "Raiz com Vav ou Yod no meio, vogal longa central, encurtamento narrativo e raízes geminadas.",
  "itens": [
    {
      "id": "concavo-conceito",
      "original": "קוּם / שִׂים",
      "traducao": "Estrutura dos côncavos",
      "classe": "5.5 · Côncavos • H6965 / H7760",
      "sefardita": {
        "translit": "Cum / Sim",
        "som": "Cum / Sim",
        "fala": "Cum / Sim",
        "tts": "קום  שים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Qûm / Śîm",
        "som": "Qûm / Śîm",
        "fala": "Qûm / Śîm",
        "tts": "קום  שים",
        "mp3": ""
      },
      "explicacao": "Nos côncavos a segunda radical é Vav ou Yod e muitas formas mostram só duas consoantes com vogal longa no meio: קוּם, levanta-te, em Gn 13.17; שִׂים־נָא יָדְךָ, põe a tua mão, em Gn 24.2."
    },
    {
      "id": "concavo-qal",
      "original": "יָקוּם / וְיָשֵׂם",
      "traducao": "Côncavos no imperfeito Qal",
      "classe": "5.5 · Qal • H6965 / H7760",
      "sefardita": {
        "translit": "Iacúm / Veiasém",
        "som": "Iacúm / Veiasém",
        "fala": "Iacúm / Veiasém",
        "tts": "יקום  וישם",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yāqûm / Wəyāśēm",
        "som": "Yāqûm / Wəyāśēm",
        "fala": "Yāqûm / Wəyāśēm",
        "tts": "יקום  וישם",
        "mp3": ""
      },
      "explicacao": "יָקוּם, levantar-se-á, em Dt 19.15, na regra da testemunha; וְיָשֵׂם לְךָ שָׁלוֹם, e te dê a paz, em Nm 6.26. Repare: em Nm 6.26 a forma real é יָשֵׂם, com tsere, não יָשִׂים."
    },
    {
      "id": "concavo-wayyiqtol",
      "original": "וַיָּקָם / וַיָּמָת",
      "traducao": "Encurtamento no Wayyiqtol",
      "classe": "5.5 · Wayyiqtol • H6965 / H4191",
      "sefardita": {
        "translit": "Vaiacóm / Vaiamót",
        "som": "Vaiacóm / Vaiamót",
        "fala": "Vaiacóm / Vaiamót",
        "tts": "ויקם  וימת",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyāqom / Wayyāmāṯ",
        "som": "Wayyāqom / Wayyāmāṯ",
        "fala": "Wayyāqom / Wayyāmāṯ",
        "tts": "ויקם  וימת",
        "mp3": ""
      },
      "explicacao": "Na narrativa a vogal interna encurta: וַיָּקָם, e levantou-se, em Gn 4.8, contra Caim; וַיָּמָת, e morreu, em Gn 5.5, no fecho dos dias de Adão."
    },
    {
      "id": "concavo-hiphil",
      "original": "הֲקִמֹתִי / וַיָּשֶׁב",
      "traducao": "Côncavos no Hiphil",
      "classe": "5.5 · Hiphil • H6965 / H7725",
      "sefardita": {
        "translit": "Hakimóti / Vaiashev",
        "som": "Hakimóti / Vaiashev",
        "fala": "Hakimóti / Vaiashev",
        "tts": "הקמתי  וישב",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hăqimōṯî / Wayyāšeḇ",
        "som": "Hăqimōṯî / Wayyāšeḇ",
        "fala": "Hăqimōṯî / Wayyāšeḇ",
        "tts": "הקמתי  וישב",
        "mp3": ""
      },
      "explicacao": "No Hiphil o prefixo leva tsere ou patach: הֲקִמֹתִי, estabeleci, em Gn 9.17, na aliança com Noé; וַיָּשֶׁב, e trouxe de volta, em Gn 14.16, quando Abrão recupera os bens e Ló."
    },
    {
      "id": "duplo-conceito",
      "original": "ס־ב־ב / ח־נ־ן",
      "traducao": "Verbos duplos ou geminados",
      "classe": "5.5 · Ayin-Ayin • H5437 / H2603",
      "sefardita": {
        "translit": "S-B-B / Ch-N-N",
        "som": "S-B-B / Ch-N-N",
        "fala": "S-B-B / Ch-N-N",
        "tts": "סבב  חנן",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "S-B-B / Ḥ-N-N",
        "som": "S-B-B / Ḥ-N-N",
        "fala": "S-B-B / Ḥ-N-N",
        "tts": "סבב  חנן",
        "mp3": ""
      },
      "explicacao": "Nos duplos a segunda e a terceira radicais são iguais: סבב, rodear, e חנן, compadecer-se. A forma חַנַּנִי, agraciou-me, aparece em Gn 33.11, na fala de Jacó a Esaú."
    },
    {
      "id": "duplo-contracao",
      "original": "סַבּוּנִי / וַיָּסֹבּוּ",
      "traducao": "Contração com daguesh",
      "classe": "5.5 · Geminados • H5437",
      "sefardita": {
        "translit": "Sabúni / Vaisóbu",
        "som": "Sabúni / Vaisóbu",
        "fala": "Sabúni / Vaisóbu",
        "tts": "סבוני  ויסבו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Sabbûnî / Wayyāsōbbû",
        "som": "Sabbûnî / Wayyāsōbbû",
        "fala": "Sabbûnî / Wayyāsōbbû",
        "tts": "סבוני  ויסבו",
        "mp3": ""
      },
      "explicacao": "As duas consoantes iguais contraem-se numa só com daguesh: סַבּוּנִי, cercaram-me, em Sl 118.11; וַיָּסֹבּוּ אֶת־הָעִיר, e rodearam a cidade, em Js 6.15, na queda de Jericó."
    }
  ]
},
{
  "id": "mod-duplamente-fracos",
  "menuNome": "Lição 5.6 · Duplamente Fracos",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 5.6 • Duas fraquezas",
  "titulo": "Verbos Duplamente Fracos",
  "descricao": "Quando duas fraquezas se juntam na mesma raiz e a forma fica curta: נכה, נשא, יצא e בוא.",
  "itens": [
    {
      "id": "duplo-fraco-conceito",
      "original": "נכה נשא יצא בוא",
      "traducao": "Conceito de duplamente fraco",
      "classe": "5.6 · Conceito",
      "sefardita": {
        "translit": "Nacá, Nasá, Iatsá, Bô",
        "som": "Nacá, Nasá, Iatsá, Bô",
        "fala": "Nacá, Nasá, Iatsá, Bô",
        "tts": "נכה נשא יצא בוא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Nākāh, nāśāʾ, yāṣāʾ, bôʾ",
        "som": "Nākāh, nāśāʾ, yāṣāʾ, bôʾ",
        "fala": "Nākāh, nāśāʾ, yāṣāʾ, bôʾ",
        "tts": "נכה נשא יצא בוא",
        "mp3": ""
      },
      "explicacao": "Um verbo duplamente fraco combina duas fraquezas: Pe-Nun com Lamed-He, Pe-Nun com Lamed-Alef, Pe-Yod com Lamed-Alef, ou côncavo com Lamed-Alef. A forma pode ficar com duas consoantes visíveis; o parsing exige pensar na raiz inteira."
    },
    {
      "id": "duplo-nakah",
      "original": "וַיַּךְ",
      "traducao": "נכה: ferir",
      "classe": "5.6 · Pe-Nun + Lamed-He • H5221",
      "sefardita": {
        "translit": "Vaiách",
        "som": "Vaiách",
        "fala": "Vaiách",
        "tts": "ויך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyak",
        "som": "Wayyak",
        "fala": "Wayyak",
        "tts": "ויך",
        "mp3": ""
      },
      "explicacao": "וַיַּךְ אֶת־הַמִּצְרִי, e feriu o egípcio, em Êx 2.12. O Nun assimilou e o He final caiu na forma curta do Hiphil narrativo, restando duas consoantes visíveis."
    },
    {
      "id": "duplo-nasa",
      "original": "יִשָּׂא / שְׂאֵת",
      "traducao": "נשא: levantar, carregar",
      "classe": "5.6 · Pe-Nun + Lamed-Alef • H5375",
      "sefardita": {
        "translit": "Isá / Seét",
        "som": "Isá / Seét",
        "fala": "Isá / Seét",
        "tts": "ישא  שאת",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yiśśāʾ / Śəʾēṯ",
        "som": "Yiśśāʾ / Śəʾēṯ",
        "fala": "Yiśśāʾ / Śəʾēṯ",
        "tts": "ישא  שאת",
        "mp3": ""
      },
      "explicacao": "יִשָּׂא יְהוָה פָּנָיו אֵלֶיךָ, o Senhor levante o rosto para ti, em Nm 6.26, com Nun assimilado e daguesh no Sin. O infinitivo שְׂאֵת, aceitação/levantar, aparece em Gn 4.7, na advertência a Caim."
    },
    {
      "id": "duplo-yatsa",
      "original": "תֵּצֵא / צֵא",
      "traducao": "יצא: sair",
      "classe": "5.6 · Pe-Yod + Lamed-Alef • H3318",
      "sefardita": {
        "translit": "Tetsé / Tsé",
        "som": "Tetsé / Tsé",
        "fala": "Tetsé / Tsé",
        "tts": "תצא  צא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Tēṣēʾ / Ṣēʾ",
        "som": "Tēṣēʾ / Ṣēʾ",
        "fala": "Tēṣēʾ / Ṣēʾ",
        "tts": "תצא  צא",
        "mp3": ""
      },
      "explicacao": "תֵּצֵא תוֹרָה, sairá a instrução, em Is 2.3, forma feminina porque תּוֹרָה é feminino; צֵא מִן־הַתֵּבָה, sai da arca, em Gn 8.16. O Yod inicial cai e o Alef final é quiescente."
    },
    {
      "id": "duplo-bo",
      "original": "בָּא / יָבוֹא / הֵבִיא",
      "traducao": "בוא: vir, entrar, trazer",
      "classe": "5.6 · Côncavo + Lamed-Alef • H935",
      "sefardita": {
        "translit": "Bá / Iavô / Heví",
        "som": "Bá / Iavô / Heví",
        "fala": "Bá / Iavô / Heví",
        "tts": "בא  יבוא  הביא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bāʾ / Yāḇôʾ / Hēḇîʾ",
        "som": "Bāʾ / Yāḇôʾ / Hēḇîʾ",
        "fala": "Bāʾ / Yāḇôʾ / Hēḇîʾ",
        "tts": "בא  יבוא  הביא",
        "mp3": ""
      },
      "explicacao": "בָּא לְפָנַי, veio diante de mim, em Gn 6.13; הוּא יָבוֹא וְיֹשִׁעֲכֶם, ele virá e vos salvará, em Is 35.4; הֵבִיא, trouxe, dito de Abel em Gn 4.4. Côncavo e Lamed-Alef ao mesmo tempo."
    }
  ]
},
{
  "id": "mod-ordem-nominal",
  "menuNome": "Lição 6.1 · Ordem e Oração Nominal",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 6.1 • Sintaxe",
  "titulo": "Ordem das Palavras e Orações Nominais",
  "descricao": "VSO na narrativa, quebra da ordem para ênfase, oração sem verbo ser e partículas de existência.",
  "itens": [
    {
      "id": "ordem-vso",
      "original": "בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם",
      "traducao": "Ordem padrão VSO",
      "classe": "6.1 · Ordem narrativa",
      "sefardita": {
        "translit": "Bará Elohim et ha-shamáim",
        "som": "Bará Elohim et ha-shamáim",
        "fala": "Bará Elohim et ha-shamáim",
        "tts": "ברא אלהים את השמים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bārāʾ ʾĕlōhîm ʾēṯ haššāmayim",
        "som": "Bārāʾ ʾĕlōhîm ʾēṯ haššāmayim",
        "fala": "Bārāʾ ʾĕlōhîm ʾēṯ haššāmayim",
        "tts": "ברא אלהים את השמים",
        "mp3": ""
      },
      "explicacao": "Na prosa narrativa a ordem comum é verbo, sujeito, objeto: בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם, criou Deus os céus, em Gn 1.1. Quem lê esperando sujeito primeiro tropeça; o verbo costuma abrir a oração."
    },
    {
      "id": "ordem-enfase",
      "original": "וְהָאָרֶץ הָיְתָה / וַיהוָה פָּקַד",
      "traducao": "Quebra da ordem para ênfase",
      "classe": "6.1 · Foco e contraste",
      "sefardita": {
        "translit": "Vehaárets haietá / Vadonai pacád",
        "som": "Vehaárets haietá / Vadonai pacád",
        "fala": "Vehaárets haietá / Vadonai pacád",
        "tts": "והארץ היתה  ויהוה פקד",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəhāʾāreṣ hāyəṯāh / Waʾădōnāy pāqaḏ",
        "som": "Wəhāʾāreṣ hāyəṯāh / Waʾădōnāy pāqaḏ",
        "fala": "Wəhāʾāreṣ hāyəṯāh / Waʾădōnāy pāqaḏ",
        "tts": "והארץ היתה  ויהוה פקד",
        "mp3": ""
      },
      "explicacao": "Quando o sujeito vem antes do verbo há foco, contraste ou mudança de cena: וְהָאָרֶץ הָיְתָה, e a terra era, em Gn 1.2; וַיהוָה פָּקַד אֶת־שָׂרָה, e o Senhor visitou Sara, em Gn 21.1. O Nome lê-se Adonai."
    },
    {
      "id": "nominal-pura",
      "original": "יְהוָה רֹעִי",
      "traducao": "Oração nominal pura",
      "classe": "6.1 · Sem verbo ser",
      "sefardita": {
        "translit": "Adonai roí",
        "som": "Adonai roí",
        "fala": "Adonai roí",
        "tts": "יהוה רעי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʾĂdōnāy rōʿî",
        "som": "ʾĂdōnāy rōʿî",
        "fala": "ʾĂdōnāy rōʿî",
        "tts": "יהוה רעי",
        "mp3": ""
      },
      "explicacao": "No presente o hebraico omite o verbo ser: יְהוָה רֹעִי, o Senhor é o meu pastor, em Sl 23.1. Sujeito e predicado lado a lado já afirmam. O Nome lê-se Adonai, sem afirmar pronúncia original."
    },
    {
      "id": "nominal-hayah",
      "original": "וְהָיָה יְהוָה לְמֶלֶךְ",
      "traducao": "היה marca tempo e mudança",
      "classe": "6.1 · Verbo היה • H1961",
      "sefardita": {
        "translit": "Vehaiá Adonai lemélech",
        "som": "Vehaiá Adonai lemélech",
        "fala": "Vehaiá Adonai lemélech",
        "tts": "והיה יהוה למלך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəhāyāh ʾădōnāy ləmelek",
        "som": "Wəhāyāh ʾădōnāy ləmelek",
        "fala": "Wəhāyāh ʾădōnāy ləmelek",
        "tts": "והיה יהוה למלך",
        "mp3": ""
      },
      "explicacao": "Para passado, futuro ou mudança de estado entra הָיָה: וְהָיָה יְהוָה לְמֶלֶךְ, e o Senhor será rei, em Zc 14.9. A preposição לְ diante do predicado marca tornar-se, ser por."
    },
    {
      "id": "nominal-existencia",
      "original": "יֵשׁ־לִי רָב / אֵין אֱלֹהִים",
      "traducao": "יש e אין: há e não há",
      "classe": "6.1 · Existência • H3426 / H369",
      "sefardita": {
        "translit": "Iesh-li rav / Ein Elohim",
        "som": "Iesh-li rav / Ein Elohim",
        "fala": "Iesh-li rav / Ein Elohim",
        "tts": "ישלי רב  אין אלהים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yēš-lî rāḇ / ʾÊn ʾĕlōhîm",
        "som": "Yēš-lî rāḇ / ʾÊn ʾĕlōhîm",
        "fala": "Yēš-lî rāḇ / ʾÊn ʾĕlōhîm",
        "tts": "ישלי רב  אין אלהים",
        "mp3": ""
      },
      "explicacao": "יֵשׁ afirma existência e com לְ vira ter: יֵשׁ־לִי רָב, tenho muito, em Gn 33.9. אֵין nega existência: אֵין אֱלֹהִים, não há Deus, na fala do insensato em Sl 14.1."
    }
  ]
},
{
  "id": "mod-subordinadas",
  "menuNome": "Lição 6.2 · Orações Subordinadas",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 6.2 • Sintaxe",
  "titulo": "Orações Subordinadas",
  "descricao": "Relativas, temporais, causais, condicionais e finais: como uma oração se pendura na outra.",
  "itens": [
    {
      "id": "sub-relativa",
      "original": "הָאָרֶץ אֲשֶׁר אַרְאֶךָּ",
      "traducao": "Relativa com אשר",
      "classe": "6.2 · Relativas • H834",
      "sefardita": {
        "translit": "Haárets asher arecá",
        "som": "Haárets asher arecá",
        "fala": "Haárets asher arecá",
        "tts": "הארץ אשר אראך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hāʾāreṣ ʾăšer ʾarʾekkā",
        "som": "Hāʾāreṣ ʾăšer ʾarʾekkā",
        "fala": "Hāʾāreṣ ʾăšer ʾarʾekkā",
        "tts": "הארץ אשר אראך",
        "mp3": ""
      },
      "explicacao": "אֲשֶׁר liga a oração relativa: הָאָרֶץ אֲשֶׁר אַרְאֶךָּ, a terra que te mostrarei, em Gn 12.1. O sufixo ־ךָ no verbo retoma o objeto, te, dentro da relativa."
    },
    {
      "id": "sub-temporal",
      "original": "בְּיוֹם אֲכָלְכֶם מִמֶּנּוּ",
      "traducao": "Temporal com בְּ + infinitivo",
      "classe": "6.2 · Temporais",
      "sefardita": {
        "translit": "Beióm acholchém miménu",
        "som": "Beióm acholchém miménu",
        "fala": "Beióm acholchém miménu",
        "tts": "ביום אכלכם ממנו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bəyôm ʾăkolkem mimmennû",
        "som": "Bəyôm ʾăkolkem mimmennû",
        "fala": "Bəyôm ʾăkolkem mimmennû",
        "tts": "ביום אכלכם ממנו",
        "mp3": ""
      },
      "explicacao": "בְּיוֹם אֲכָלְכֶם מִמֶּנּוּ, no dia em que comerdes dele, em Gn 3.5. Preposição mais infinitivo construto com sufixo faz oração de tempo sem conjunção separada."
    },
    {
      "id": "sub-causal",
      "original": "כִּי־טוֹב / כִּי עָפָר אַתָּה",
      "traducao": "Causal com כי",
      "classe": "6.2 · Causais • H3588",
      "sefardita": {
        "translit": "Ki-tov / Ki afár atá",
        "som": "Ki-tov / Ki afár atá",
        "fala": "Ki-tov / Ki afár atá",
        "tts": "כיטוב  כי עפר אתה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Kî-ṭôḇ / Kî ʿāp̄ār ʾattāh",
        "som": "Kî-ṭôḇ / Kî ʿāp̄ār ʾattāh",
        "fala": "Kî-ṭôḇ / Kî ʿāp̄ār ʾattāh",
        "tts": "כיטוב  כי עפר אתה",
        "mp3": ""
      },
      "explicacao": "כִּי introduz causa e também conteúdo, que: כִּי־טוֹב, que era bom, em Gn 1.4; כִּי עָפָר אַתָּה, porque pó tu és, em Gn 3.19. O contexto decide entre porque e que."
    },
    {
      "id": "sub-condicional",
      "original": "אִם־תִּשְׁמְרוּ",
      "traducao": "Condicional com אם",
      "classe": "6.2 · Condicionais • H518",
      "sefardita": {
        "translit": "Im-tishmerú",
        "som": "Im-tishmerú",
        "fala": "Im-tishmerú",
        "tts": "אםתשמרו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʾIm-tišmərû",
        "som": "ʾIm-tišmərû",
        "fala": "ʾIm-tišmərû",
        "tts": "אםתשמרו",
        "mp3": ""
      },
      "explicacao": "אִם abre a condição real: אִם־תִּשְׁמְרוּ, se guardardes, em Dt 11.22, na promessa ligada a guardar os mandamentos. Para condição contrária ao fato usa-se לוּ ou לוּלֵא, se não fosse."
    },
    {
      "id": "sub-final",
      "original": "לְמַעַן יַאֲרִיכֻן יָמֶיךָ",
      "traducao": "Finalidade com למען",
      "classe": "6.2 · Finais • H4616",
      "sefardita": {
        "translit": "Lemáan iaarichún iamécha",
        "som": "Lemáan iaarichún iamécha",
        "fala": "Lemáan iaarichún iamécha",
        "tts": "למען יאריכן ימיך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Ləmaʿan yaʾărîkūn yāmeḵā",
        "som": "Ləmaʿan yaʾărîkūn yāmeḵā",
        "fala": "Ləmaʿan yaʾărîkūn yāmeḵā",
        "tts": "למען יאריכן ימיך",
        "mp3": ""
      },
      "explicacao": "לְמַעַן expressa finalidade: honra teu pai e tua mãe, לְמַעַן יַאֲרִיכֻן יָמֶיךָ, para que se prolonguem os teus dias, em Dt 5.16. Este cartão completa a lição pelo objetivo do manual."
    }
  ]
},
{
  "id": "mod-particulas",
  "menuNome": "Lição 6.3 · Partículas",
  "grupo": "Nível 3 · Intermediário",
  "tag": "Lição 6.3 • Sintaxe",
  "titulo": "Partículas Negativas, Interrogativas e Enfáticas",
  "descricao": "לא e אל, הנה apresentativo, כי enfático e as perguntas com ה, מי e מה.",
  "itens": [
    {
      "id": "part-lo",
      "original": "לֹא תִרְצָח",
      "traducao": "לא: negação factual",
      "classe": "6.3 · Negação • H3808",
      "sefardita": {
        "translit": "Lo tirtsách",
        "som": "Lo tirtsách",
        "fala": "Lo tirtsách",
        "tts": "לא תרצח",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Lōʾ tirṣāḥ",
        "som": "Lōʾ tirṣāḥ",
        "fala": "Lōʾ tirṣāḥ",
        "tts": "לא תרצח",
        "mp3": ""
      },
      "explicacao": "לֹא nega fato e proibição permanente com o imperfeito: לֹא תִרְצָח, não matarás, em Êx 20.13. É a negação comum de declarações e mandamentos duradouros."
    },
    {
      "id": "part-al",
      "original": "אַל־תִּירָא",
      "traducao": "אל: proibição e desejo negativo",
      "classe": "6.3 · Negação • H408",
      "sefardita": {
        "translit": "Al-tirá",
        "som": "Al-tirá",
        "fala": "Al-tirá",
        "tts": "אלתירא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʾAl-tîrāʾ",
        "som": "ʾAl-tîrāʾ",
        "fala": "ʾAl-tîrāʾ",
        "tts": "אלתירא",
        "mp3": ""
      },
      "explicacao": "אַל com jussivo proíbe a ação imediata ou expressa desejo negativo: אַל־תִּירָא, não temas, em Gn 15.1, na palavra de Deus a Abrão. Contraste com לֹא, mais factual e permanente."
    },
    {
      "id": "part-hinneh",
      "original": "הִנֵּה אָנֹכִי שֹׁלֵחַ מַלְאָךְ",
      "traducao": "הנה: eis, apresentativo",
      "classe": "6.3 · Enfática • H2009",
      "sefardita": {
        "translit": "Hiné anochi sholéach malách",
        "som": "Hiné anochi sholéach malách",
        "fala": "Hiné anochi sholéach malách",
        "tts": "הנה אנכי שלח מלאך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hinnēh ʾānōkî šōlēaḥ malʾāk",
        "som": "Hinnēh ʾānōkî šōlēaḥ malʾāk",
        "fala": "Hinnēh ʾānōkî šōlēaḥ malʾāk",
        "tts": "הנה אנכי שלח מלאך",
        "mp3": ""
      },
      "explicacao": "הִנֵּה chama a atenção para o que se apresenta: הִנֵּה אָנֹכִי שֹׁלֵחַ מַלְאָךְ, eis que envio um anjo, em Êx 23.20. Com sufixo vira eis-me aqui, הִנְנִי."
    },
    {
      "id": "part-ki-enfatico",
      "original": "כִּי־רָבָּה",
      "traducao": "כי enfático e asseverativo",
      "classe": "6.3 · Enfática • H3588",
      "sefardita": {
        "translit": "Ki-rabá",
        "som": "Ki-rabá",
        "fala": "Ki-rabá",
        "tts": "כירבה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Kî-rābbāh",
        "som": "Kî-rābbāh",
        "fala": "Kî-rābbāh",
        "tts": "כירבה",
        "mp3": ""
      },
      "explicacao": "Além de porque e que, כִּי pode reforçar a afirmação, certamente, de fato: זַעֲקַת סְדֹם וַעֲמֹרָה כִּי־רָבָּה, o clamor de Sodoma e Gomorra é de fato grande, em Gn 18.20. Distingue-se do causal pelo contexto."
    },
    {
      "id": "part-interrogativas",
      "original": "הֲשָׁלוֹם / מִי־יָגוּר / מַה־זֹּאת",
      "traducao": "Interrogativas ה, מי e מה",
      "classe": "6.3 · Interrogativas • H4310 / H4100",
      "sefardita": {
        "translit": "Hashalóm / Mi-iagúr / Ma-zot",
        "som": "Hashalóm / Mi-iagúr / Ma-zot",
        "fala": "Hashalóm / Mi-iagúr / Ma-zot",
        "tts": "השלום  מייגור  מהזאת",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hăšālôm / Mî-yāgûr / Mah-zzōʾṯ",
        "som": "Hăšālôm / Mî-yāgûr / Mah-zzōʾṯ",
        "fala": "Hăšālôm / Mî-yāgûr / Mah-zzōʾṯ",
        "tts": "השלום  מייגור  מהזאת",
        "mp3": ""
      },
      "explicacao": "A partícula הֲ abre pergunta de sim ou não: הֲשָׁלוֹם, vai bem?, em Gn 29.6. מִי pergunta quem: מִי־יָגוּר, quem habitará, em Sl 15.1. מַה pergunta o quê: מַה־זֹּאת, que é isto?, em Êx 13.14."
    }
  ]
}
);


/* NÍVEL 4 — Módulos 7 e 8 (prévia, nada publicado) */
MODULOS_ESTUDO.push(
{
  "id": "mod-teamim",
  "menuNome": "Lição 7.1 · Te'amim",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 7.1 • Massorá",
  "titulo": "Acentos Massoréticos (Te'amim)",
  "descricao": "Os acentos de cantilação como pontuação lógica do versículo: onde a frase respira, se divide e se fecha.",
  "itens": [
    {
      "id": "teamim-funcao",
      "original": "בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃",
      "traducao": "Te'amim: tônica e pontuação",
      "classe": "7.1 · Cantilação",
      "sefardita": {
        "translit": "Bereshít bará Elohím et hashamáyim veét haárets",
        "som": "Bereshít bará Elohím et hashamáyim veét haárets",
        "fala": "Bereshít bará Elohím et hashamáyim veét haárets",
        "tts": "בראשית ברא אלהים את השמים ואת הארץ",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bərēʾšît bārāʾ ʾĕlōhîm ʾēt haššāmayim wəʾēt hāʾāreṣ",
        "som": "Bərēʾšît bārāʾ ʾĕlōhîm ʾēt haššāmayim wəʾēt hāʾāreṣ",
        "fala": "Bərēʾšît bārāʾ ʾĕlōhîm ʾēt haššāmayim wəʾēt hāʾāreṣ",
        "tts": "בראשית ברא אלהים את השמים ואת הארץ",
        "mp3": ""
      },
      "explicacao": "Em Gn 1.1 cada acento marca a sílaba tônica e, ao mesmo tempo, a hierarquia sintática: disjuntivos separam unidades de sentido; conjuntivos ligam palavras estreitas. Ler os te'amim é ler a pontuação dos massoretas."
    },
    {
      "id": "teamim-silluq",
      "original": "הָאָֽרֶץ׃",
      "traducao": "Silluq e Sof Pasuq: fim do versículo",
      "classe": "7.1 · Disjuntivo maior",
      "sefardita": {
        "translit": "Haárets",
        "som": "Haárets",
        "fala": "Haárets",
        "tts": "הארץ",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hāʾāreṣ",
        "som": "Hāʾāreṣ",
        "fala": "Hāʾāreṣ",
        "tts": "הארץ",
        "mp3": ""
      },
      "explicacao": "Em Gn 1.1 o Silluq, na tônica de הָאָֽרֶץ, com o Sof Pasuq ׃, encerra absolutamente o versículo. É o disjuntivo mais forte do sistema."
    },
    {
      "id": "teamim-atnach",
      "original": "אֱלֹהִ֑ים",
      "traducao": "Atnach: a grande divisão",
      "classe": "7.1 · Disjuntivo",
      "sefardita": {
        "translit": "Elohím",
        "som": "Elohím",
        "fala": "Elohím",
        "tts": "אלהים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "ʾĔlōhîm",
        "som": "ʾĔlōhîm",
        "fala": "ʾĔlōhîm",
        "tts": "אלהים",
        "mp3": ""
      },
      "explicacao": "Em Gn 1.1 o Atnach em אֱלֹהִ֑ים divide o versículo em duas metades lógicas: 'No princípio criou Deus' e 'os céus e a terra'. É o segundo disjuntivo em força."
    },
    {
      "id": "teamim-zaqef-tifcha",
      "original": "קוֹל קוֹרֵ֔א בַּמִּדְבָּ֕ר",
      "traducao": "Zaqef Qaton e Tifcha: subdivisões",
      "classe": "7.1 · Disjuntivos médios",
      "sefardita": {
        "translit": "Kol koré bamidbár",
        "som": "Kol koré bamidbár",
        "fala": "Kol koré bamidbár",
        "tts": "קול קורא במדבר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Qôl qôrēʾ bammidbār",
        "som": "Qôl qôrēʾ bammidbār",
        "fala": "Qôl qôrēʾ bammidbār",
        "tts": "קול קורא במדבר",
        "mp3": ""
      },
      "explicacao": "Correção ao exemplo pedido: Gn 1.1 não tem Zaqef Qaton; בְּרֵאשִׁ֖ית traz Tifcha. O Zaqef Qaton aparece em Is 40.3, em קוֹרֵ֔א, subdividindo a primeira metade antes do Atnach. Tifcha e Zaqef Qaton repartem cada metade em sintagmas menores."
    },
    {
      "id": "teamim-munach-merkha",
      "original": "בָּרָ֣א אֱלֹהִ֑ים",
      "traducao": "Munach e Merkha: acentos conjuntivos",
      "classe": "7.1 · Conjuntivos",
      "sefardita": {
        "translit": "Bará Elohím",
        "som": "Bará Elohím",
        "fala": "Bará Elohím",
        "tts": "ברא אלהים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bārāʾ ʾĕlōhîm",
        "som": "Bārāʾ ʾĕlōhîm",
        "fala": "Bārāʾ ʾĕlōhîm",
        "tts": "ברא אלהים",
        "mp3": ""
      },
      "explicacao": "Em Gn 1.1 o Munach em בָּרָ֣א liga o verbo ao sujeito que segue; o Merkha, em אֵ֥ת e וְאֵ֥ת no mesmo versículo, une a partícula do objeto ao substantivo. Conjuntivos não pausam: amarram a sintaxe."
    },
    {
      "id": "teamim-isaias-40",
      "original": "קוֹל קוֹרֵ֔א בַּמִּדְבָּ֕ר פַּנּ֖וּ דֶּ֣רֶךְ יְהוָ֑ה",
      "traducao": "Is 40.3: pontuação e exegese",
      "classe": "7.1 · Impacto exegético",
      "sefardita": {
        "translit": "Kol koré bamidbár panú dérech Adonái",
        "som": "Kol koré bamidbár panú dérech Adonái",
        "fala": "Kol koré bamidbár panú dérech Adonái",
        "tts": "קול קורא במדבר פנו דרך יהוה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Qôl qôrēʾ bammidbār pannû derek YHWH (lê-se ʾĂdōnāy)",
        "som": "Qôl qôrēʾ bammidbār pannû derek YHWH (lê-se ʾĂdōnāy)",
        "fala": "Qôl qôrēʾ bammidbār pannû derek YHWH (lê-se ʾĂdōnāy)",
        "tts": "קול קורא במדבר פנו דרך יהוה",
        "mp3": ""
      },
      "explicacao": "A pontuação massorética de Is 40.3 põe Zaqef Qaton em קוֹרֵ֔א e liga בַּמִּדְבָּר ao imperativo seguinte: 'Voz do que clama: no deserto preparai o caminho do Senhor'. A LXX e as citações de Mt 3.3 e Mc 1.3 leem 'voz do que clama no deserto'. O acento não muda as consoantes, mas muda o agrupamento sintático."
    }
  ]
},
{
  "id": "mod-ketiv-qere",
  "menuNome": "Lição 7.2 · Ketiv e Qere",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 7.2 • Massorá",
  "titulo": "Ketiv e Qere",
  "descricao": "O escrito e o lido: consoantes preservadas, leitura orientada pela margem.",
  "itens": [
    {
      "id": "ketiv-qere-conceito",
      "original": "כְּתִיב / קְרֵי",
      "traducao": "Ketiv e Qere: escrito e lido",
      "classe": "7.2 · Conceito",
      "sefardita": {
        "translit": "Ketív / Keré",
        "som": "Ketív / Keré",
        "fala": "Ketív / Keré",
        "tts": "כתיב / קרי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Kətîḇ / Qərē",
        "som": "Kətîḇ / Qərē",
        "fala": "Kətîḇ / Qərē",
        "tts": "כתיב / קרי",
        "mp3": ""
      },
      "explicacao": "Ketiv é o que está escrito nas consoantes do texto; Qere é o que a tradição manda ler, anotado na margem da BHS com as vogais do Qere colocadas sobre as consoantes do Ketiv. Os massoretas não apagaram o texto recebido: registraram as duas tradições."
    },
    {
      "id": "qere-tetragrama",
      "original": "יְהוָה",
      "traducao": "Qere perpetuum: o Tetragrama",
      "classe": "7.2 · Qere perpétuo • H3068",
      "sefardita": {
        "translit": "Adonái",
        "som": "Adonái",
        "fala": "Adonái",
        "tts": "יהוה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "YHWH, lê-se ʾĂdōnāy",
        "som": "YHWH, lê-se ʾĂdōnāy",
        "fala": "YHWH, lê-se ʾĂdōnāy",
        "tts": "יהוה",
        "mp3": ""
      },
      "explicacao": "As consoantes יהוה recebem vogais associadas a אֲדֹנָי, e a leitura tradicional é Adonai; junto a Adonai, lê-se Elohim. É um Qere perpétuo, sem nota marginal a cada ocorrência. Não se afirma aqui a pronúncia original do Nome."
    },
    {
      "id": "qere-hi",
      "original": "הִוא הָיְתָה אֵם כָּל־חָי",
      "traducao": "הִוא lido הִיא no Pentateuco",
      "classe": "7.2 · Qere perpétuo",
      "sefardita": {
        "translit": "Hi hayetá em kol-chái",
        "som": "Hi hayetá em kol-chái",
        "fala": "Hi hayetá em kol-chái",
        "tts": "הוא היתה אם כלחי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hîʾ hāyətāh ʾēm kol-ḥāy",
        "som": "Hîʾ hāyətāh ʾēm kol-ḥāy",
        "fala": "Hîʾ hāyətāh ʾēm kol-ḥāy",
        "tts": "הוא היתה אם כלחי",
        "mp3": ""
      },
      "explicacao": "Em Gn 3.20 o pronome feminino é escrito הִוא, com Vav, mas vocalizado para leitura הִיא, 'ela'. No Pentateuco essa grafia é regular: o Ketiv guarda a forma antiga e a vocalização orienta a leitura."
    },
    {
      "id": "qere-eufemismo",
      "original": "יִשְׁגָּלֶנָּה / יִשְׁכָּבֶנָּה",
      "traducao": "Qere por decoro na leitura pública",
      "classe": "7.2 · Eufemismo",
      "sefardita": {
        "translit": "Yishgaléna / yishkavéna",
        "som": "Yishgaléna / yishkavéna",
        "fala": "Yishgaléna / yishkavéna",
        "tts": "ישגלנה / ישכבנה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yišgālennāh / yiškāḇennāh",
        "som": "Yišgālennāh / yiškāḇennāh",
        "fala": "Yišgālennāh / yiškāḇennāh",
        "tts": "ישגלנה / ישכבנה",
        "mp3": ""
      },
      "explicacao": "Em Dt 28.30 o Ketiv traz o verbo mais cru יִשְׁגָּלֶנָּה e o Qere manda ler יִשְׁכָּבֶנָּה, 'deitar-se-á com ela'. O mesmo cuidado aparece em 2Rs 18.27, com termos corporais suavizados na leitura. A margem preserva o texto e protege a leitura pública."
    },
    {
      "id": "qere-salmo-100",
      "original": "וְלֹא / וְלוֹ",
      "traducao": "Sl 100.3: não nós / dele somos",
      "classe": "7.2 · Preservação",
      "sefardita": {
        "translit": "Veló / velô",
        "som": "Veló / velô",
        "fala": "Veló / velô",
        "tts": "ולא / ולו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəlōʾ / wəlô",
        "som": "Wəlōʾ / wəlô",
        "fala": "Wəlōʾ / wəlô",
        "tts": "ולא / ולו",
        "mp3": ""
      },
      "explicacao": "Em Sl 100.3 o Ketiv וְלֹא lê 'e não nós mesmos'; o Qere וְלוֹ lê 'e a ele pertencemos'. As duas tradições convergem no sentido e enriquecem a exegese: Deus nos fez, não nós; e somos dele."
    }
  ]
},
{
  "id": "mod-bhs",
  "menuNome": "Lição 7.3 · BHS",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 7.3 • Crítica textual",
  "titulo": "Notas da Massorá e Aparato da BHS",
  "descricao": "Como ler a página da Biblia Hebraica Stuttgartensia sem se perder nas margens.",
  "itens": [
    {
      "id": "bhs-pagina",
      "original": "Biblia Hebraica Stuttgartensia",
      "traducao": "A página da BHS",
      "classe": "7.3 · Estrutura",
      "sefardita": {
        "translit": "Biblia Hebraica Stuttgartensia",
        "som": "Biblia Hebraica Stuttgartensia",
        "fala": "Biblia Hebraica Stuttgartensia",
        "tts": "Biblia Hebraica Stuttgartensia",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Biblia Hebraica Stuttgartensia",
        "som": "Biblia Hebraica Stuttgartensia",
        "fala": "Biblia Hebraica Stuttgartensia",
        "tts": "Biblia Hebraica Stuttgartensia",
        "mp3": ""
      },
      "explicacao": "No centro vai o Texto Massorético do Códice de Leningrado. Nas margens laterais, a Massorá Parva; acima e abaixo, notas da Massorá Magna; no rodapé, o aparato crítico com variantes das testemunhas antigas."
    },
    {
      "id": "bhs-circellus",
      "original": "ל̇ / ב̇",
      "traducao": "Circellus e contadores da Massorá Parva",
      "classe": "7.3 · Massorá Parva",
      "sefardita": {
        "translit": "Leit / bet",
        "som": "Leit / bet",
        "fala": "Leit / bet",
        "tts": "ל̇ / ב̇",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Lêt / bêt",
        "som": "Lêt / bêt",
        "fala": "Lêt / bêt",
        "tts": "ל̇ / ב̇",
        "mp3": ""
      },
      "explicacao": "O circellus, pequeno círculo sobre a palavra, remete à margem lateral. Ali, ל, de לֵית, 'não há outra', marca forma que ocorre uma só vez, hapax; ב marca duas ocorrências, e assim por diante com letras-número."
    },
    {
      "id": "bhs-siglas",
      "original": "𝔐 𝔊 𝔖 𝔗 𝔙 𝔔",
      "traducao": "Siglas das testemunhas",
      "classe": "7.3 · Aparato",
      "sefardita": {
        "translit": "M, G, S, T, V, Q",
        "som": "M, G, S, T, V, Q",
        "fala": "M, G, S, T, V, Q",
        "tts": "𝔐 𝔊 𝔖 𝔗 𝔙 𝔔",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "𝔐, 𝔊, 𝔖, 𝔗, 𝔙, 𝔔",
        "som": "𝔐, 𝔊, 𝔖, 𝔗, 𝔙, 𝔔",
        "fala": "𝔐, 𝔊, 𝔖, 𝔗, 𝔙, 𝔔",
        "tts": "𝔐 𝔊 𝔖 𝔗 𝔙 𝔔",
        "mp3": ""
      },
      "explicacao": "No aparato da BHS: 𝔐 Texto Massorético, 𝔊 Septuaginta, 𝔖 Peshitta siríaca, 𝔗 Targum aramaico, 𝔙 Vulgata latina e 𝔔 manuscritos de Qumran. A sigla diz de onde vem cada variante antes de o leitor pesar o valor dela."
    },
    {
      "id": "bhs-latim",
      "original": "prp · dl · ins · l · c",
      "traducao": "Latim essencial do aparato",
      "classe": "7.3 · Abreviaturas",
      "sefardita": {
        "translit": "Proponit, dele, insere, lege, cum",
        "som": "Proponit, dele, insere, lege, cum",
        "fala": "Proponit, dele, insere, lege, cum",
        "tts": "prp · dl · ins · l · c",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Prp, dl, ins, l, c",
        "som": "Prp, dl, ins, l, c",
        "fala": "Prp, dl, ins, l, c",
        "tts": "prp · dl · ins · l · c",
        "mp3": ""
      },
      "explicacao": "prp, proponit: propõe-se ler; dl, dele ou delendum: omitir; ins, insere ou inserendum: inserir; l, lege: leia-se; c, cum: com, em concordância com a testemunha citada. São juízos editoriais, não parte do texto antigo."
    },
    {
      "id": "bhs-genesis-4-8",
      "original": "וַיֹּאמֶר קַיִן אֶל־הֶבֶל אָחִיו",
      "traducao": "Gn 4.8: a lacuna e as versões",
      "classe": "7.3 · Crítica textual",
      "sefardita": {
        "translit": "Vayómer Káin el-Hével achív",
        "som": "Vayómer Káin el-Hével achív",
        "fala": "Vayómer Káin el-Hével achív",
        "tts": "ויאמר קין אלהבל אחיו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyōʾmer Qayin ʾel-Heḇel ʾāḥîw",
        "som": "Wayyōʾmer Qayin ʾel-Heḇel ʾāḥîw",
        "fala": "Wayyōʾmer Qayin ʾel-Heḇel ʾāḥîw",
        "tts": "ויאמר קין אלהבל אחיו",
        "mp3": ""
      },
      "explicacao": "O Texto Massorético de Gn 4.8 diz 'e Caim disse a Abel, seu irmão' e passa ao ato, sem registrar a fala. A LXX e o Pentateuco Samaritano trazem 'vamos ao campo', em grego διέλθωμεν εἰς τὸ πεδίον. É evidência antiga de uma leitura mais longa; se ela é original ou completada pelos tradutores, é juízo crítico, e o aparato deixa o leitor pesar."
    }
  ]
},
{
  "id": "mod-poesia",
  "menuNome": "Lição 8.1 · Poesia",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 8.1 • Estilística",
  "titulo": "Poesia Hebraica e Paralelismo",
  "descricao": "A poesia hebraica equilibra pensamentos: o segundo verso responde ao primeiro.",
  "itens": [
    {
      "id": "poesia-conceito",
      "original": "לַיהוָה הָאָרֶץ וּמְלוֹאָהּ",
      "traducao": "Paralelismo de ideias, não rima",
      "classe": "8.1 · Conceito",
      "sefardita": {
        "translit": "LAdonái haárets umloá",
        "som": "LAdonái haárets umloá",
        "fala": "LAdonái haárets umloá",
        "tts": "ליהוה הארץ ומלואה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "LaYHWH hāʾāreṣ ûməlôʾāh",
        "som": "LaYHWH hāʾāreṣ ûməlôʾāh",
        "fala": "LaYHWH hāʾāreṣ ûməlôʾāh",
        "tts": "ליהוה הארץ ומלואה",
        "mp3": ""
      },
      "explicacao": "A poesia hebraica não se organiza por rima de sons, mas por paralelismo de ideias em membros, hemistíquios A e B, que se reforçam, contrastam ou completam. Sl 24.1 já mostra o equilíbrio entre 'a terra e sua plenitude' e 'o mundo e os que nele habitam'."
    },
    {
      "id": "poesia-sinonimico",
      "original": "לַיהוָה הָאָרֶץ וּמְלוֹאָהּ / תֵּבֵל וְיֹשְׁבֵי בָהּ",
      "traducao": "Paralelismo sinonímico",
      "classe": "8.1 · Sinonímico",
      "sefardita": {
        "translit": "LAdonái haárets umloá, tevel veyoshvei vá",
        "som": "LAdonái haárets umloá, tevel veyoshvei vá",
        "fala": "LAdonái haárets umloá, tevel veyoshvei vá",
        "tts": "ליהוה הארץ ומלואה / תבל וישבי בה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "LaYHWH hāʾāreṣ ûməlôʾāh, tēḇēl wəyōšəḇê ḇāh",
        "som": "LaYHWH hāʾāreṣ ûməlôʾāh, tēḇēl wəyōšəḇê ḇāh",
        "fala": "LaYHWH hāʾāreṣ ûməlôʾāh, tēḇēl wəyōšəḇê ḇāh",
        "tts": "ליהוה הארץ ומלואה / תבל וישבי בה",
        "mp3": ""
      },
      "explicacao": "Em Sl 24.1 o segundo verso reforça o primeiro com equivalentes: terra e plenitude; mundo e habitantes. Sinonímico não é repetição vazia: cada termo alarga o anterior."
    },
    {
      "id": "poesia-antitetico",
      "original": "בֵּן חָכָם יְשַׂמַּח־אָב / וּבֵן כְּסִיל תּוּגַת אִמּוֹ",
      "traducao": "Paralelismo antitético",
      "classe": "8.1 · Antitético",
      "sefardita": {
        "translit": "Ben chachám yesamách av, uven kesíl tugát imó",
        "som": "Ben chachám yesamách av, uven kesíl tugát imó",
        "fala": "Ben chachám yesamách av, uven kesíl tugát imó",
        "tts": "בן חכם ישמחאב / ובן כסיל תוגת אמו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bēn ḥāḵām yəśammaḥ-ʾāḇ, ûḇēn kəsîl tûḡat ʾimmô",
        "som": "Bēn ḥāḵām yəśammaḥ-ʾāḇ, ûḇēn kəsîl tûḡat ʾimmô",
        "fala": "Bēn ḥāḵām yəśammaḥ-ʾāḇ, ûḇēn kəsîl tûḡat ʾimmô",
        "tts": "בן חכם ישמחאב / ובן כסיל תוגת אמו",
        "mp3": ""
      },
      "explicacao": "Em Pv 10.1 o segundo verso contrasta o primeiro: filho sábio alegra o pai; filho insensato é tristeza da mãe. É a forma típica dos provérbios de dois caminhos."
    },
    {
      "id": "poesia-sintetico",
      "original": "וְהָיָה כְּעֵץ שָׁתוּל עַל־פַּלְגֵי־מָיִם",
      "traducao": "Paralelismo sintético ou progressivo",
      "classe": "8.1 · Sintético",
      "sefardita": {
        "translit": "Vehayá keéts shatúl al-palgei-máyim",
        "som": "Vehayá keéts shatúl al-palgei-máyim",
        "fala": "Vehayá keéts shatúl al-palgei-máyim",
        "tts": "והיה כעץ שתול עלפלגימים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəhāyāh kəʿēṣ šāṯûl ʿal-palḡê-māyim",
        "som": "Wəhāyāh kəʿēṣ šāṯûl ʿal-palḡê-māyim",
        "fala": "Wəhāyāh kəʿēṣ šāṯûl ʿal-palḡê-māyim",
        "tts": "והיה כעץ שתול עלפלגימים",
        "mp3": ""
      },
      "explicacao": "Sl 1.3 desenvolve a imagem em progressão: como árvore plantada junto a ribeiros, que dá fruto no tempo certo, cuja folha não murcha, e tudo o que faz prospera. O verso seguinte completa e faz avançar o sentido."
    },
    {
      "id": "poesia-elipse",
      "original": "הַשָּׁמַיִם מְסַפְּרִים כְּבוֹד־אֵל / וּמַעֲשֵׂה יָדָיו מַגִּיד הָרָקִיעַ",
      "traducao": "Elipse verbal, gapping",
      "classe": "8.1 · Elipse",
      "sefardita": {
        "translit": "Hashamáyim mesaperím kevod-El, umaasé yadáv magíd harakía",
        "som": "Hashamáyim mesaperím kevod-El, umaasé yadáv magíd harakía",
        "fala": "Hashamáyim mesaperím kevod-El, umaasé yadáv magíd harakía",
        "tts": "השמים מספרים כבודאל / ומעשה ידיו מגיד הרקיע",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Haššāmayim məsappərîm kəḇôd-ʾĒl, ûmaʿăśēh yāḏāyw maggîḏ hārāqîaʿ",
        "som": "Haššāmayim məsappərîm kəḇôd-ʾĒl, ûmaʿăśēh yāḏāyw maggîḏ hārāqîaʿ",
        "fala": "Haššāmayim məsappərîm kəḇôd-ʾĒl, ûmaʿăśēh yāḏāyw maggîḏ hārāqîaʿ",
        "tts": "השמים מספרים כבודאל / ומעשה ידיו מגיד הרקיע",
        "mp3": ""
      },
      "explicacao": "Em Sl 19.2 no texto massorético, 19.1 em muitas traduções, os céus declaram a glória de Deus e o firmamento anuncia a obra das mãos dele. Na poesia o verbo de um membro pode ficar subentendido no outro, a elipse chamada gapping."
    },
    {
      "id": "poesia-morfologia",
      "original": "שֶׁ־ · עֲלֵי · אֱלֵי · בְּמוֹ",
      "traducao": "Morfologia poética",
      "classe": "8.1 · Formas poéticas",
      "sefardita": {
        "translit": "She-, alei, elei, bemô",
        "som": "She-, alei, elei, bemô",
        "fala": "She-, alei, elei, bemô",
        "tts": "ש · עלי · אלי · במו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Še-, ʿălê, ʾĕlê, bəmô",
        "som": "Še-, ʿălê, ʾĕlê, bəmô",
        "fala": "Še-, ʿălê, ʾĕlê, bəmô",
        "tts": "ש · עלי · אלי · במו",
        "mp3": ""
      },
      "explicacao": "A poesia usa formas próprias: relativo שֶׁ־, como em Sl 124.1, e preposições poéticas עֲלֵי, אֱלֵי e בְּמוֹ, além de omitir com frequência artigo e אֵת. Reconhecer o registro evita corrigir o poema pela gramática da prosa."
    }
  ]
},
{
  "id": "mod-profetica-legal",
  "menuNome": "Lição 8.2 · Profética e Lei",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 8.2 • Estilística",
  "titulo": "Linguagem Profética e Códigos Legais",
  "descricao": "Fórmulas de mensageiro, perfeito profético e os dois tipos de lei do Pentateuco.",
  "itens": [
    {
      "id": "prof-formulas",
      "original": "כֹּה אָמַר יְהוָה / נְאֻם־יְהוָה",
      "traducao": "Fórmulas de mensageiro",
      "classe": "8.2 · Profetas",
      "sefardita": {
        "translit": "Ko amár Adonái / neum-Adonái",
        "som": "Ko amár Adonái / neum-Adonái",
        "fala": "Ko amár Adonái / neum-Adonái",
        "tts": "כה אמר יהוה / נאםיהוה",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Kōh ʾāmar YHWH / nəʾum-YHWH",
        "som": "Kōh ʾāmar YHWH / nəʾum-YHWH",
        "fala": "Kōh ʾāmar YHWH / nəʾum-YHWH",
        "tts": "כה אמר יהוה / נאםיהוה",
        "mp3": ""
      },
      "explicacao": "כֹּה אָמַר יְהוָה, 'assim diz o Senhor', abre oráculos como Am 1.3, na forma do mensageiro que entrega palavra alheia. נְאֻם־יְהוָה, 'oráculo do Senhor', fecha ou sela a palavra, como em Jr 2.3."
    },
    {
      "id": "prof-perfeito",
      "original": "הָעָם הַהֹלְכִים בַּחֹשֶׁךְ רָאוּ אוֹר גָּדוֹל",
      "traducao": "Perfeito profético",
      "classe": "8.2 · Aspecto",
      "sefardita": {
        "translit": "Haám haholchím bachóshech raú or gadól",
        "som": "Haám haholchím bachóshech raú or gadól",
        "fala": "Haám haholchím bachóshech raú or gadól",
        "tts": "העם ההלכים בחשך ראו אור גדול",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Hāʿām hahōləḵîm baḥōšek rāʾû ʾôr gāḏôl",
        "som": "Hāʿām hahōləḵîm baḥōšek rāʾû ʾôr gāḏôl",
        "fala": "Hāʿām hahōləḵîm baḥōšek rāʾû ʾôr gāḏôl",
        "tts": "העם ההלכים בחשך ראו אור גדול",
        "mp3": ""
      },
      "explicacao": "Em Is 9.1 no texto massorético o povo que andava em trevas 'viu', רָאוּ, grande luz. O perfeito apresenta o futuro anunciado como fato consumado, pela certeza da palavra profética, não por cronologia."
    },
    {
      "id": "lei-apoditica",
      "original": "לֹא יִהְיֶה־לְךָ אֱלֹהִים אֲחֵרִים עַל־פָּנָי",
      "traducao": "Lei apodítica: mandamento absoluto",
      "classe": "8.2 · Lei",
      "sefardita": {
        "translit": "Lo yihyé-lechá Elohím acherím al-panái",
        "som": "Lo yihyé-lechá Elohím acherím al-panái",
        "fala": "Lo yihyé-lechá Elohím acherím al-panái",
        "tts": "לא יהיהלך אלהים אחרים עלפני",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Lōʾ yihyeh-ləḵā ʾĕlōhîm ʾăḥērîm ʿal-pānāy",
        "som": "Lōʾ yihyeh-ləḵā ʾĕlōhîm ʾăḥērîm ʿal-pānāy",
        "fala": "Lōʾ yihyeh-ləḵā ʾĕlōhîm ʾăḥērîm ʿal-pānāy",
        "tts": "לא יהיהלך אלהים אחרים עלפני",
        "mp3": ""
      },
      "explicacao": "Êx 20.3 é lei apodítica: ordem absoluta e incondicional, na segunda pessoa, com לֹא e imperfeito. Não depende de caso nem de circunstância."
    },
    {
      "id": "lei-casuistica",
      "original": "כִּי תִקְנֶה עֶבֶד עִבְרִי",
      "traducao": "Lei casuística: se acontecer, então",
      "classe": "8.2 · Lei",
      "sefardita": {
        "translit": "Ki tikné éved ivrí",
        "som": "Ki tikné éved ivrí",
        "fala": "Ki tikné éved ivrí",
        "tts": "כי תקנה עבד עברי",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Kî ṯiqneh ʿeḇeḏ ʿiḇrî",
        "som": "Kî ṯiqneh ʿeḇeḏ ʿiḇrî",
        "fala": "Kî ṯiqneh ʿeḇeḏ ʿiḇrî",
        "tts": "כי תקנה עבד עברי",
        "mp3": ""
      },
      "explicacao": "Êx 21.2 abre lei casuística com כִּי, 'quando comprares um servo hebreu', e subcondições com אִם, 'se'. A norma nasce de um caso previsto e regula a decisão correspondente."
    },
    {
      "id": "lei-sacerdotal",
      "original": "טָהוֹר / טָמֵא · קָרְבָּן · כִּפֶּר",
      "traducao": "Vocabulário sacerdotal e ritual",
      "classe": "8.2 · Levítico",
      "sefardita": {
        "translit": "Tahór / tamé, korbán, kipér",
        "som": "Tahór / tamé, korbán, kipér",
        "fala": "Tahór / tamé, korbán, kipér",
        "tts": "טהור / טמא · קרבן · כפר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Ṭāhôr / ṭāmēʾ, qorbān, kipper",
        "som": "Ṭāhôr / ṭāmēʾ, qorbān, kipper",
        "fala": "Ṭāhôr / ṭāmēʾ, qorbān, kipper",
        "tts": "טהור / טמא · קרבן · כפר",
        "mp3": ""
      },
      "explicacao": "Lv 10.10 manda distinguir o santo do comum e o impuro, טָמֵא, do puro, טָהוֹר. O vocabulário técnico inclui קָרְבָּן, oferta, em Lv 1.2, e כִּפֶּר, expiar, como em Lv 16.30. Correção: קָרְבָּן não está em Lv 10.10."
    }
  ]
},
{
  "id": "mod-aramaico",
  "menuNome": "Lição 8.3 · Aramaico",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 8.3 • Aramaico bíblico",
  "titulo": "Introdução ao Aramaico Bíblico",
  "descricao": "Os trechos aramaicos de Daniel e Esdras, com a base do hebraico já estudado.",
  "itens": [
    {
      "id": "aram-onde",
      "original": "יְגַר שָׂהֲדוּתָא",
      "traducao": "Onde o aramaico aparece",
      "classe": "8.3 · Panorama",
      "sefardita": {
        "translit": "Yegár sahadutá",
        "som": "Yegár sahadutá",
        "fala": "Yegár sahadutá",
        "tts": "יגר שהדותא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Yəḡar śāhăḏûṯāʾ",
        "som": "Yəḡar śāhăḏûṯāʾ",
        "fala": "Yəḡar śāhăḏûṯāʾ",
        "tts": "יגר שהדותא",
        "mp3": ""
      },
      "explicacao": "O aramaico bíblico aparece em Gn 31.47, nas duas palavras יְגַר שָׂהֲדוּתָא, em Jr 10.11, em Ed 4.8-6.18 e 7.12-26 e em Dn 2.4b-7.28. É a língua franca do império persa dentro do cânon hebraico."
    },
    {
      "id": "aram-enfatico",
      "original": "מַלְכָּא",
      "traducao": "Estado enfático: artigo no fim",
      "classe": "8.3 · Artigo",
      "sefardita": {
        "translit": "Malká",
        "som": "Malká",
        "fala": "Malká",
        "tts": "מלכא",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Malkāʾ",
        "som": "Malkāʾ",
        "fala": "Malkāʾ",
        "tts": "מלכא",
        "mp3": ""
      },
      "explicacao": "Em Dn 2.10 מַלְכָּא é 'o rei': o artigo aramaico é o sufixo ־ָא no fim da palavra, o estado enfático, diferente do prefixo hebraico הַ־ em הַמֶּלֶךְ."
    },
    {
      "id": "aram-di",
      "original": "בֵּית־אֱלָהָא דִּי בִירוּשְׁלֶם",
      "traducao": "דִּי: relativo e genitivo",
      "classe": "8.3 · Partícula",
      "sefardita": {
        "translit": "Beit-Elohá di Virushlém",
        "som": "Beit-Elohá di Virushlém",
        "fala": "Beit-Elohá di Virushlém",
        "tts": "ביתאלהא די בירושלם",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bêṯ-ʾĕlāhāʾ dî ḇîrûšəlem",
        "som": "Bêṯ-ʾĕlāhāʾ dî ḇîrûšəlem",
        "fala": "Bêṯ-ʾĕlāhāʾ dî ḇîrûšəlem",
        "tts": "ביתאלהא די בירושלם",
        "mp3": ""
      },
      "explicacao": "Em Ed 5.16, 'a casa de Deus que está em Jerusalém': דִּי faz o papel do hebraico אֲשֶׁר e também liga genitivos, uma das marcas mais frequentes do aramaico bíblico."
    },
    {
      "id": "aram-plural",
      "original": "מַלְכִין / לְעָלְמִין",
      "traducao": "Plural masculino em ־ִין",
      "classe": "8.3 · Plural",
      "sefardita": {
        "translit": "Malchín / lealmin",
        "som": "Malchín / lealmin",
        "fala": "Malchín / lealmin",
        "tts": "מלכין / לעלמין",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Malkîn / ləʿāləmîn",
        "som": "Malkîn / ləʿāləmîn",
        "fala": "Malkîn / ləʿāləmîn",
        "tts": "מלכין / לעלמין",
        "mp3": ""
      },
      "explicacao": "O plural masculino aramaico termina em ־ִין, não ־ִים: מַלְכִין, reis, em Dn 2.21, e לְעָלְמִין, para sempre, em Dn 2.4. Trocar o final já muda a leitura de hebraico para aramaico."
    },
    {
      "id": "aram-daniel-7",
      "original": "וְלֵהּ יְהִב שָׁלְטָן וִיקָר וּמַלְכוּ",
      "traducao": "Leitura: Daniel 7.14",
      "classe": "8.3 · Versículo",
      "sefardita": {
        "translit": "Velêh yehív sholtán vikár umalchú",
        "som": "Velêh yehív sholtán vikár umalchú",
        "fala": "Velêh yehív sholtán vikár umalchú",
        "tts": "ולה יהב שלטן ויקר ומלכו",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəlēh yəhiḇ šāləṭān wîqār ûmalkû",
        "som": "Wəlēh yəhiḇ šāləṭān wîqār ûmalkû",
        "fala": "Wəlēh yəhiḇ šāləṭān wîqār ûmalkû",
        "tts": "ולה יהב שלטן ויקר ומלכו",
        "mp3": ""
      },
      "explicacao": "Dn 7.14: 'e foi-lhe dado domínio, e glória, e reino'. Note דִּי implícito na construção, o passivo יְהִב, 'foi dado', e os substantivos sem artigo hebraico. O versículo continua dizendo que o domínio dele é eterno."
    }
  ]
},
{
  "id": "mod-desvocalizacao",
  "menuNome": "Lição 8.4 · Sem Nikkud",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 8.4 • Leitura",
  "titulo": "Transição Gradual: Remoção do Nikkud",
  "descricao": "Retirar os pontos aos poucos, apoiando-se em matres, padrões e contexto. Exercícios em consoantes de propósito.",
  "itens": [
    {
      "id": "desvoc-estrategia",
      "original": "בראשית ברא אלהים",
      "traducao": "Estratégia de desvocalização",
      "classe": "8.4 · Método",
      "sefardita": {
        "translit": "Bereshít bará Elohím",
        "som": "Bereshít bará Elohím",
        "fala": "Bereshít bará Elohím",
        "tts": "בראשית ברא אלהים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bərēʾšît bārāʾ ʾĕlōhîm",
        "som": "Bərēʾšît bārāʾ ʾĕlōhîm",
        "fala": "Bərēʾšît bārāʾ ʾĕlōhîm",
        "tts": "בראשית ברא אלהים",
        "mp3": ""
      },
      "explicacao": "Original sem nikkud de propósito: בראשית ברא אלהים, Gn 1.1. O leitor se apoia nas matres lectionis ו, י, ה, א, nos prefixos e sufixos conhecidos e no vocabulário. Reconstrução: בְּרֵאשִׁית בָּרָא אֱלֹהִים."
    },
    {
      "id": "desvoc-prefixos",
      "original": "והארץ · מלכים",
      "traducao": "Prefixos e sufixos sem vogais",
      "classe": "8.4 · Padrões",
      "sefardita": {
        "translit": "Vehaárets, melachím",
        "som": "Vehaárets, melachím",
        "fala": "Vehaárets, melachím",
        "tts": "והארץ · מלכים",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəhāʾāreṣ, məlāḵîm",
        "som": "Wəhāʾāreṣ, məlāḵîm",
        "fala": "Wəhāʾāreṣ, məlāḵîm",
        "tts": "והארץ · מלכים",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito: והארץ lê-se וְהָאָרֶץ, e a terra, Gn 1.2, com Vav e artigo reconhecíveis; מלכים lê-se מְלָכִים, reis, com plural ־ים. Prefixos ו, ב, כ, ל, ה, מ e finais ים, ות, תי, נו guiam a leitura."
    },
    {
      "id": "desvoc-homografos",
      "original": "דבר",
      "traducao": "Homógrafos: דבר pelo contexto",
      "classe": "8.4 · Desambiguação",
      "sefardita": {
        "translit": "Davár, déver, dibér",
        "som": "Davár, déver, dibér",
        "fala": "Davár, déver, dibér",
        "tts": "דבר",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Dāḇār, deḇer, dibber",
        "som": "Dāḇār, deḇer, dibber",
        "fala": "Dāḇār, deḇer, dibber",
        "tts": "דבר",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito: דבר pode ser דָּבָר, palavra, como em Gn 15.1; דֶּבֶר, peste, como em Êx 9.3; ou forma de דִּבֶּר, falou. A posição sintática e o contexto decidem, não o palpite."
    },
    {
      "id": "desvoc-salmo-23",
      "original": "יהוה רעי לא אחסר בנאות דשא ירביצני",
      "traducao": "Exercício: Salmo 23.1-2 consonantal",
      "classe": "8.4 · Exercício",
      "sefardita": {
        "translit": "Adonái roí lo echsár, binót déshe yarbitséni",
        "som": "Adonái roí lo echsár, binót déshe yarbitséni",
        "fala": "Adonái roí lo echsár, binót déshe yarbitséni",
        "tts": "יהוה רעי לא אחסר בנאות דשא ירביצני",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "YHWH rōʿî lōʾ ʾeḥsār, binʾôṯ dešeʾ yarḇîṣēnî",
        "som": "YHWH rōʿî lōʾ ʾeḥsār, binʾôṯ dešeʾ yarḇîṣēnî",
        "fala": "YHWH rōʿî lōʾ ʾeḥsār, binʾôṯ dešeʾ yarḇîṣēnî",
        "tts": "יהוה רעי לא אחסר בנאות דשא ירביצני",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito. Reconstrução: יְהוָה רֹעִי לֹא אֶחְסָר, בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי, Sl 23.1-2. O Tetragrama lê-se Adonai; רעי é 'meu pastor', com sufixo de primeira pessoa."
    },
    {
      "id": "desvoc-shema",
      "original": "שמע ישראל יהוה אלהינו יהוה אחד ואהבת את יהוה אלהיך בכל לבבך ובכל נפשך ובכל מאדך",
      "traducao": "Exercício: Shemá consonantal",
      "classe": "8.4 · Exercício",
      "sefardita": {
        "translit": "Shemá Yisraél Adonái Elohéinu Adonái echád, veahavtá et Adonái Elohéicha bechol-levavchá uvechol-nafshechá uvechol-meodécha",
        "som": "Shemá Yisraél Adonái Elohéinu Adonái echád, veahavtá et Adonái Elohéicha bechol-levavchá uvechol-nafshechá uvechol-meodécha",
        "fala": "Shemá Yisraél Adonái Elohéinu Adonái echád, veahavtá et Adonái Elohéicha bechol-levavchá uvechol-nafshechá uvechol-meodécha",
        "tts": "שמע ישראל יהוה אלהינו יהוה אחד ואהבת את יהוה אלהיך בכל לבבך ובכל נפשך ובכל מאדך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šəmaʿ Yiśrāʾēl YHWH ʾĕlōhênû YHWH ʾeḥāḏ, wəʾāhaḇtā ʾēt YHWH ʾĕlōheḵā bəḵol-ləḇāḇəḵā ûḇəḵol-napšəḵā ûḇəḵol-məʾōḏeḵā",
        "som": "Šəmaʿ Yiśrāʾēl YHWH ʾĕlōhênû YHWH ʾeḥāḏ, wəʾāhaḇtā ʾēt YHWH ʾĕlōheḵā bəḵol-ləḇāḇəḵā ûḇəḵol-napšəḵā ûḇəḵol-məʾōḏeḵā",
        "fala": "Šəmaʿ Yiśrāʾēl YHWH ʾĕlōhênû YHWH ʾeḥāḏ, wəʾāhaḇtā ʾēt YHWH ʾĕlōheḵā bəḵol-ləḇāḇəḵā ûḇəḵol-napšəḵā ûḇəḵol-məʾōḏeḵā",
        "tts": "שמע ישראל יהוה אלהינו יהוה אחד ואהבת את יהוה אלהיך בכל לבבך ובכל נפשך ובכל מאדך",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito: Dt 6.4-5. Reconstrução: שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד, וְאָהַבְתָּ אֵת יְהוָה אֱלֹהֶיךָ בְּכָל־לְבָבְךָ וּבְכָל־נַפְשְׁךָ וּבְכָל־מְאֹדֶךָ. Leia em voz alta antes de conferir."
    }
  ]
},
{
  "id": "mod-rolo-tora",
  "menuNome": "Lição 8.5 · Rolo da Torá",
  "grupo": "Nível 4 · Avançado",
  "tag": "Lição 8.5 • Leitura fluente",
  "titulo": "Leitura Fluente de Texto Consonantal Puro",
  "descricao": "Texto só de consoantes, como no rolo da Torá: original sem nikkud de propósito, reconstrução na explicação.",
  "itens": [
    {
      "id": "rolo-genesis-1-1",
      "original": "בראשית ברא אלהים את השמים ואת הארץ",
      "traducao": "Leitura: Gênesis 1.1 consonantal",
      "classe": "8.5 · Rolo da Torá",
      "sefardita": {
        "translit": "Bereshít bará Elohím et hashamáyim veét haárets",
        "som": "Bereshít bará Elohím et hashamáyim veét haárets",
        "fala": "Bereshít bará Elohím et hashamáyim veét haárets",
        "tts": "בראשית ברא אלהים את השמים ואת הארץ",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Bərēʾšît bārāʾ ʾĕlōhîm ʾēt haššāmayim wəʾēt hāʾāreṣ",
        "som": "Bərēʾšît bārāʾ ʾĕlōhîm ʾēt haššāmayim wəʾēt hāʾāreṣ",
        "fala": "Bərēʾšît bārāʾ ʾĕlōhîm ʾēt haššāmayim wəʾēt hāʾāreṣ",
        "tts": "בראשית ברא אלהים את השמים ואת הארץ",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito. Reconstrução: בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ. Guia: בראשית abre com preposição e mater י; את marca objeto; השמים e הארץ trazem artigo."
    },
    {
      "id": "rolo-genesis-1-2-3",
      "original": "והארץ היתה תהו ובהו וחשך על פני תהום ורוח אלהים מרחפת על פני המים ויאמר אלהים יהי אור ויהי אור",
      "traducao": "Leitura: Gênesis 1.2-3 consonantal",
      "classe": "8.5 · Rolo da Torá",
      "sefardita": {
        "translit": "Vehaárets hayetá tóhu vavóhu vechóshech al-penéi tehóm, verúach Elohím merachéfet al-penéi hamáyim. Vayómer Elohím: yehí or, vayehí or",
        "som": "Vehaárets hayetá tóhu vavóhu vechóshech al-penéi tehóm, verúach Elohím merachéfet al-penéi hamáyim. Vayómer Elohím: yehí or, vayehí or",
        "fala": "Vehaárets hayetá tóhu vavóhu vechóshech al-penéi tehóm, verúach Elohím merachéfet al-penéi hamáyim. Vayómer Elohím: yehí or, vayehí or",
        "tts": "והארץ היתה תהו ובהו וחשך על פני תהום ורוח אלהים מרחפת על פני המים ויאמר אלהים יהי אור ויהי אור",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wəhāʾāreṣ hāyətāh ṯōhû wāḇōhû wəḥōšek ʿal-pənê ṯəhôm, wərûaḥ ʾĕlōhîm məraḥepet ʿal-pənê hammāyim. Wayyōʾmer ʾĕlōhîm: yəhî ʾôr, wayhî ʾôr",
        "som": "Wəhāʾāreṣ hāyətāh ṯōhû wāḇōhû wəḥōšek ʿal-pənê ṯəhôm, wərûaḥ ʾĕlōhîm məraḥepet ʿal-pənê hammāyim. Wayyōʾmer ʾĕlōhîm: yəhî ʾôr, wayhî ʾôr",
        "fala": "Wəhāʾāreṣ hāyətāh ṯōhû wāḇōhû wəḥōšek ʿal-pənê ṯəhôm, wərûaḥ ʾĕlōhîm məraḥepet ʿal-pənê hammāyim. Wayyōʾmer ʾĕlōhîm: yəhî ʾôr, wayhî ʾôr",
        "tts": "והארץ היתה תהו ובהו וחשך על פני תהום ורוח אלהים מרחפת על פני המים ויאמר אלהים יהי אור ויהי אור",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito. Reconstrução: וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם, וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם. וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר, וַיְהִי־אוֹר. Guia: ויאמר é Wayyiqtol; יהי é jussivo."
    },
    {
      "id": "rolo-shema",
      "original": "שמע ישראל יהוה אלהינו יהוה אחד",
      "traducao": "Leitura: Shemá, Deuteronômio 6.4",
      "classe": "8.5 · Rolo da Torá",
      "sefardita": {
        "translit": "Shemá Yisraél Adonái Elohéinu Adonái echád",
        "som": "Shemá Yisraél Adonái Elohéinu Adonái echád",
        "fala": "Shemá Yisraél Adonái Elohéinu Adonái echád",
        "tts": "שמע ישראל יהוה אלהינו יהוה אחד",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Šəmaʿ Yiśrāʾēl YHWH ʾĕlōhênû YHWH ʾeḥāḏ",
        "som": "Šəmaʿ Yiśrāʾēl YHWH ʾĕlōhênû YHWH ʾeḥāḏ",
        "fala": "Šəmaʿ Yiśrāʾēl YHWH ʾĕlōhênû YHWH ʾeḥāḏ",
        "tts": "שמע ישראל יהוה אלהינו יהוה אחד",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito. Reconstrução: שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד. Guia: שמע imperativo; אלהינו com sufixo 'nosso'; o Tetragrama lê-se Adonai."
    },
    {
      "id": "rolo-salmo-23",
      "original": "יהוה רעי לא אחסר בנאות דשא ירביצני על מי מנחות ינהלני נפשי ישובב",
      "traducao": "Leitura: Salmo 23.1-3 consonantal",
      "classe": "8.5 · Rolo da Torá",
      "sefardita": {
        "translit": "Adonái roí lo echsár, binót déshe yarbitséni, al-mei menuchót yenahaléni, nafshí yeshovév",
        "som": "Adonái roí lo echsár, binót déshe yarbitséni, al-mei menuchót yenahaléni, nafshí yeshovév",
        "fala": "Adonái roí lo echsár, binót déshe yarbitséni, al-mei menuchót yenahaléni, nafshí yeshovév",
        "tts": "יהוה רעי לא אחסר בנאות דשא ירביצני על מי מנחות ינהלני נפשי ישובב",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "YHWH rōʿî lōʾ ʾeḥsār, binʾôṯ dešeʾ yarḇîṣēnî, ʿal-mê mənûḥôṯ yənahălēnî, napšî yəšôḇēḇ",
        "som": "YHWH rōʿî lōʾ ʾeḥsār, binʾôṯ dešeʾ yarḇîṣēnî, ʿal-mê mənûḥôṯ yənahălēnî, napšî yəšôḇēḇ",
        "fala": "YHWH rōʿî lōʾ ʾeḥsār, binʾôṯ dešeʾ yarḇîṣēnî, ʿal-mê mənûḥôṯ yənahălēnî, napšî yəšôḇēḇ",
        "tts": "יהוה רעי לא אחסר בנאות דשא ירביצני על מי מנחות ינהלני נפשי ישובב",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito. Reconstrução: יְהוָה רֹעִי לֹא אֶחְסָר, בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי, עַל־מֵי מְנֻחוֹת יְנַהֲלֵנִי, נַפְשִׁי יְשׁוֹבֵב. Guia: sufixos ־י e ־ני marcam 'meu' e 'me' ao longo do salmo."
    },
    {
      "id": "rolo-fluencia",
      "original": "ויאמר יהוה אל אברם לך לך מארצך וממולדתך ומבית אביך אל הארץ אשר אראך",
      "traducao": "Estratégia de fluência: Gênesis 12.1",
      "classe": "8.5 · Fluência",
      "sefardita": {
        "translit": "Vayómer Adonái el-Avrám: lech-lechá meartshechá umimoladtechá umibeit avícha el-haárets asher areéka",
        "som": "Vayómer Adonái el-Avrám: lech-lechá meartshechá umimoladtechá umibeit avícha el-haárets asher areéka",
        "fala": "Vayómer Adonái el-Avrám: lech-lechá meartshechá umimoladtechá umibeit avícha el-haárets asher areéka",
        "tts": "ויאמר יהוה אל אברם לך לך מארצך וממולדתך ומבית אביך אל הארץ אשר אראך",
        "mp3": ""
      },
      "tiberiana": {
        "translit": "Wayyōʾmer YHWH ʾel-ʾAḇrām: lek-ləḵā mēʾarṣəḵā ûmimmôlaḏtəḵā ûmibbêt ʾāḇîḵā ʾel-hāʾāreṣ ʾăšer ʾarʾekkā",
        "som": "Wayyōʾmer YHWH ʾel-ʾAḇrām: lek-ləḵā mēʾarṣəḵā ûmimmôlaḏtəḵā ûmibbêt ʾāḇîḵā ʾel-hāʾāreṣ ʾăšer ʾarʾekkā",
        "fala": "Wayyōʾmer YHWH ʾel-ʾAḇrām: lek-ləḵā mēʾarṣəḵā ûmimmôlaḏtəḵā ûmibbêt ʾāḇîḵā ʾel-hāʾāreṣ ʾăšer ʾarʾekkā",
        "tts": "ויאמר יהוה אל אברם לך לך מארצך וממולדתך ומבית אביך אל הארץ אשר אראך",
        "mp3": ""
      },
      "explicacao": "Sem nikkud de propósito. Reconstrução: וַיֹּאמֶר יְהוָה אֶל־אַבְרָם לֶךְ־לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ וּמִבֵּית אָבִיךָ אֶל־הָאָרֶץ אֲשֶׁר אַרְאֶךָּ, Gn 12.1. Estratégia: leia por sintagmas, reconheça ויאמר, אל e אשר como âncoras, e só depois confira a vocalização."
    }
  ]
}
);

// INTEGRAÇÃO AUTOMÁTICA DO DICIONÁRIO STRONG HEBRAICO
if (typeof strongsHebrewDictionary !== "undefined") {
  const esc = (t) => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
      html: true,
      explicacao: `<strong>Definição Strong:</strong> ${esc(verbete.strongs_def || "Sem definição")}<br><strong>Traduções KJV:</strong> ${esc(verbete.kjv_def || "-")}<br><strong>Derivação:</strong> ${esc(verbete.derivation || "Raiz primária")}`
    };
  });

  MODULOS_ESTUDO.push({
    id: "mod-strong",
    menuNome: "Dicionário Strong",
    grupo: "Ferramentas e leitura",
    tag: "Léxico Completo • 8.674 verbetes",
    titulo: "Dicionário Bíblico Strong (Hebraico)",
    descricao: "Pesquise pelo número Strong (ex: H430, H7965), transliteração ou significado em inglês. Clique na linha para ver a definição completa.",
    itens: itensStrong
  });
}
