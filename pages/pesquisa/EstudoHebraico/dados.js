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
    id: "mod-leitura",
    menuNome: "Aula 03 · Mecânica de Leitura",
    grupo: "Nível 1 · Alfabetização e leitura",
    tag: "Aula 03 • Leitura",
    titulo: "Mecânica de Leitura: Sílabas e Daguesh",
    descricao: "Aprenda a dividir as sílabas e a distinguir o Daguesh Lene (fraco) do Daguesh Forte (duplicador). Clique em Ouvir ou abra a linha para ler a explicação.",
    itens: [
      {
        id: "silaba-aberta",
        original: "בָּ / רָא",
        traducao: "Sílaba Aberta (CV)",
        classe: "Divisão Silábica",
        sefardita: { translit: "Bā-rā", som: "Termina em vogal (geralmente longa)", tts: "בָּרָא", mp3: "" },
        tiberiana: { translit: "Bā-rā", som: "Termina em vogal (geralmente longa)", tts: "בָּרָא", mp3: "" },
        explicacao: "Termina em vogal, geralmente longa. Exemplo: בָּ / רָא (Bā-rā = Criou)."
      },
      {
        id: "silaba-fechada",
        original: "מֶ / לֶךְ",
        traducao: "Sílaba Fechada (CVC)",
        classe: "Divisão Silábica",
        sefardita: { translit: "Me-lekh", som: "Termina em consoante (geralmente vogal breve)", tts: "מֶלֶךְ", mp3: "" },
        tiberiana: { translit: "Me-lekh", som: "Termina em consoante (geralmente vogal breve)", tts: "מֶלֶךְ", mp3: "" },
        explicacao: "Termina em consoante, geralmente com vogal breve. Exemplo: מֶ / לֶךְ (Me-lekh = Rei)."
      },
      {
        id: "daguesh-lene",
        original: "בֵּית",
        traducao: "Daguesh Lene (Fraco)",
        classe: "Daguesh",
        sefardita: { translit: "Beit", som: "Endurece o som (V→B, F→P, KH→K)", tts: "בֵּית", mp3: "" },
        tiberiana: { translit: "Beit", som: "Endurece o som (V→B, F→P, KH→K)", tts: "בֵּית", mp3: "" },
        explicacao: "Só nas 6 Begadkefat, no início de sílaba; endurece o som (V→B, F→P, KH→K). Exemplo: בֵּית (Beit)."
      },
      {
        id: "daguesh-forte",
        original: "הַמֶּלֶךְ",
        traducao: "Daguesh Forte (Duplicador)",
        classe: "Daguesh",
        sefardita: { translit: "Ham-me-lekh", som: "Dobra a consoante", tts: "הַמֶּלֶךְ", mp3: "" },
        tiberiana: { translit: "Ham-me-lekh", som: "Dobra a consoante", tts: "הַמֶּלֶךְ", mp3: "" },
        explicacao: "Qualquer letra (exceto guturais) após vogal breve; dobra a consoante. Exemplo: הַמֶּלֶךְ (Ham-me-lekh)."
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
  }
];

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
