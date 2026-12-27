// ─────────────────────────────────────────────────────────────
// Kolory RELME – jedyne miejsce z wartościami hex.
// W komponentach używaj `colors.*`, nigdy surowego hexa.
// Nazwy wg nazewnictwa autora z Figmy (primary, primary-darken, neutral,
// light-dark…); część pokrywa się z panelem web: relme-web/src/index.css.
// ─────────────────────────────────────────────────────────────

export const colors = {
  // ── Marka ──
  /** primary – główne przyciski (CTA „Dalej”). */
  primary: '#276E7D',
  /** primary-darken – wypełnione kafelki postępu, akcenty (web: --color-primary). */
  primaryDarken: '#245A65',
  /** Jaśniejszy odcień primary – druga faza pulsowania aktywnego kafelka. */
  primarySoft: '#4C8996',
  /** Mały nagłówek z ikoną nad pytaniem (np. sondaż: „Twoja odpowiedź…”). */
  primaryLabel: '#2E6E7B',

  // ── Tła ──
  /** neutral – góra gradientu tła, tekst na przyciskach primary. */
  neutral: '#F5F5F5',
  white: '#FFFFFF',
  /** gray – puste kafelki postępu, nieaktywne tła (web: --color-gray). */
  gray: '#EEEEEC',
  /** Przyciemnienie tła pod popupem. */
  backdrop: 'rgba(0,0,0,0.45)',

  // ── Tekst i ikony ──
  /** black – tekst prowadzący w kartach (web: --color-black). */
  black: '#0E0F10',
  /** Nagłówki bloków. */
  heading: '#202020',
  /** dark – tekst nad paskiem postępu (web: --color-dark). */
  dark: '#1A1B1E',
  /** Tekst list i treści w kartach (w Figmie też „dark”). */
  textDark: '#272727',
  /** light-dark – ikony sterujące. */
  lightDark: '#363636',
  /** Tekst pomocniczy, np. „Liczba odpowiedzi:”. */
  textMuted: '#404040',

  // ── Karty treści ──
  /** Ramka białej karty (np. karta sondażu). */
  cardBorder: '#EBEBEB',

  // ── Odpowiedzi do wyboru (np. sondaż) ──
  optionSurface: '#EBEDEE',
  /** Ramka i „spód” (twardy cień) odpowiedzi. */
  optionBorder: '#E0E0E0',
  /** Wybrana odpowiedź: tło primary, ta ramka i taki sam „spód”. */
  optionSelectedBorder: '#397C8B',
  /** Koło ze wskaźnikiem na wypełnionym kafelku odpowiedzi (quiz): biel 22%. */
  indicatorOnFilled: 'rgba(255, 255, 255, 0.22)',
  /** Pasek wyniku (%): ramka toru w zwykłej odpowiedzi. */
  resultTrackBorder: '#E9E9E9',
  /** Pasek wyniku w wybranej odpowiedzi: tor i jego ramka (wypełnienie białe). */
  resultTrackSelected: '#94BAC2',
  resultTrackSelectedBorder: '#287282',

  // ── Negatywne (np. karta „Zamiast”) ──
  negative: '#FF5555',
  negativeBorder: '#FCDFDD',
  negativeSurface: '#FEFCFB',

  // ── Pozytywne (np. karta „Skup się na”) ──
  positive: '#3C9172',
  positiveBorder: '#BBDED7',
  /** Odczytane z mockupu – do potwierdzenia przez autora. */
  positiveSurface: '#FBFBF9',

  // ── Widżet (shared/Callout) – jeden w całej aplikacji (decyzja autora 14.11.2026) ──
  // Wariant: akcent (ikona + tytuł), tekst treści, tło, ramka, plamy w tle.
  /** remember – „Zapamiętaj” (indygo). */
  remember: '#4F46E5',
  rememberText: '#120B6B',
  rememberSurface: '#EEF2FF',
  rememberBorder: '#DEE4FA',
  rememberBlob: '#EFEEF9',
  /** info – „Warto wiedzieć” (niebieski). */
  info: '#3595FB',
  infoText: '#225284',
  infoSurface: '#EFF7FE',
  infoBorder: '#DEE4FA',
  infoBlob: '#E6F3FF',
  /** golden – „Złota zasada” (bursztyn). */
  golden: '#FFAE00',
  goldenText: '#705419',
  goldenSurface: '#FEF6EC',
  goldenBorder: '#F0E1CE',
  goldenBlob: '#FFF1DF',

  // ── Czat (Messenger) ──
  /** Tekst dymków rozmówcy, nagłówki ćwiczenia, opisy wyniku. */
  chatText: '#2E3437',
  /** Tło dymka rozmówcy i przycisków obrysowanych. */
  chatSurface: '#FBFBFB',
  /** Tekst niezaznaczonej odpowiedzi do wyboru. */
  chatOptionText: '#272B2D',
  /** Zaznaczona odpowiedź: ramka, „spód” i tło kółka z ptaszkiem. */
  chatOptionSelectedBorder: '#7BACB7',
  /** Linia i napis separatora („JAK ODPOWIESZ?”, „WYJAŚNIENIE”). */
  dividerLine: '#ADADAD',
  dividerLabel: '#9A9A9A',

  // ── Wynik ćwiczenia: prawidłowo / błędnie ──
  correct: '#36BC4F',
  correctSurface: '#F5FFF7',
  correctIconSurface: '#DBFFE2',
  /** Błędna odpowiedź: tekst i ramka dymka, ikona ostrzeżenia. */
  wrong: '#C84E4E',
  /** Ikona ✕ przy błędnej odpowiedzi. */
  wrongIcon: '#FF6D6D',
  wrongSurface: '#FFF3F3',
  wrongIconSurface: '#FEDADA',

  // ── Ekran wyjaśnienia ──
  /** Nagłówki sekcji („To nie były…”, „Czas na wnioski”). */
  resultHeading: '#252525',
  /** Treść wyjaśnień. */
  explanationText: '#303638',
  /** Karta „Jak możesz odpowiedzieć lepiej?”. */
  betterSurface: '#F5FBF8',
  betterBorder: '#DDDDDD',
  betterTitle: '#1D1D1D',
  betterAccent: '#2BAD77',
  betterBubble: '#E2F7EB',
  betterBubbleBorder: '#C8E9D6',
  betterBubbleText: '#262626',

  // ── Styl wyjaśnień (przewodni od 14.11.2026, Figma: „Cwiczenie lejek explain”) ──
  /** Nagłówki: wynik, „Czas na wnioski”, tytuły kroków reakcji. */
  ink: '#0F182C',
  /** Opis pod nagłówkiem wyniku / wniosków. */
  inkMuted: '#454D59',
  /** Cytat obrazu sytuacji, numery kroków reakcji. */
  inkSlate: '#475569',
  /** Treść wyjaśnienia odpowiedzi w krokach. */
  inkBody: '#3A464C',
  /** Separator z napisem („WYJAŚNIENIE”) w nowym stylu. */
  softDividerLine: '#E5E5E5',
  softDividerLabel: '#BCBCBC',
  /** Ramka z cytatem („Przypomnijmy obraz sytuacji”). */
  quoteSurface: '#F8FAFC',
  quoteBorder: '#EBEEF3',
  quoteIcon: '#B0B9C5',
  /** Werdykt odpowiedzi: ramka/kółko i tekst (dobrze / źle). */
  verdictCorrect: '#23BC7F',
  verdictCorrectText: '#1E9C6A',
  verdictWrong: '#E83957',
  verdictWrongText: '#DA304D',
  /** Ptaszek / ✕ na kolorowym kółku werdyktu. */
  verdictMark: '#F1F8F3',
  /** Pasek „Wybrano…” (błąd): tekst i ikona. */
  wrongDeep: '#AE2E4E',
  /** Karta „Jak powinna wyglądać reakcja?”: plakietka, ikona, kółka etapów, linia. */
  reactionBadge: '#D9D7FF',
  reactionIcon: '#564DF9',
  reactionStep: '#E2E8F0',
  /** Szare elementy wyłączone: ramka listy, zablokowany krok, linia osi czasu. */
  muted: '#A7AEB7',
  /** Wyłączony przycisk pełny („Sprawdź odpowiedzi” przed wyborem). */
  disabledSurface: '#E4E4E7',
  /** Ramka pod przyciskiem pełnym w wyjaśnieniu. */
  primaryEdge: '#284D55',

  // ── Ćwiczenia z krokami (Dziennik myśli, Komunikat JA) ──
  /** Krok zaliczony / zaznaczona odpowiedź / ramka obrazu sytuacji. */
  stepDone: '#3C8898',
  /** Krok bieżący (do wyboru). */
  stepActive: '#7FB1BC',
  /** Przerywana oś między krokami: za zaliczonym krokiem / dalej. */
  stepLineDone: '#8BB8C2',
  stepLine: '#CCCCCC',
  /** Lista do wyboru: tło pola, zaznaczone tło, separator, etykieta, opis. */
  selectSurface: '#FCFCFC',
  selectSelectedSurface: '#F3FCFD',
  selectDivider: '#DCE1E6',
  selectLabel: '#484848',
  selectDescription: '#7B7C7E',
  /** Ramka obrazu sytuacji (wersja bez ilustracji). */
  situationBorder: '#348292',
  /** Ozdobne bloby karty obrazu sytuacji (kolor z przezroczystością). */
  situationBlobCircle: 'rgba(64, 197, 224, 0.06)',
  situationBlobDark: 'rgba(39, 73, 80, 0.09)',
  situationBlobTeal: 'rgba(0, 133, 161, 0.08)',

  // ── Komunikat JA ──
  /** Ramka panelu „Treść odpowiedzi:” (tło: primary). */
  messagePanelBorder: '#27606C',
  /** Wygaszenie treści nad przypiętym panelem (biel → przezroczystość). */
  messagePanelFade: '#FFFFFF',

  // ── Detektor wzorców (Figma 1067:1374; wartości jak w relme-web pattern-detector/theme.ts) ──
  /** Neutralny fragment wypowiedzi (do oznaczenia): tło i kreska pod spodem. */
  patternNeutral: '#EEEFEF',
  patternNeutralLine: '#DCDEDE',
  /** Red flag: akcent (ikona, kółko, tytuł), tło fragmentu, kreska / ramka, tło ramki wyjaśnienia. */
  patternRed: '#E0484F',
  patternRedSurface: '#FCE1E1',
  patternRedLine: '#F2A3A3',
  patternRedBox: '#FDF2F2',
  /** Red flag po sprawdzeniu – stonowane oznaczenie (decyzja autora 14.11.2026). */
  patternRedMutedSurface: '#F6EEEE',
  patternRedMutedLine: '#E2C6C7',
  /** Green flag: jak wyżej. */
  patternGreen: '#3AA66B',
  patternGreenSurface: '#E1F3E7',
  patternGreenLine: '#A6D9B8',
  patternGreenBox: '#F2FAF5',
  patternGreenMutedSurface: '#EDF3EF',
  patternGreenMutedLine: '#C6DCCE',
  /** Puste kółko licznika. */
  patternDotEmpty: '#2A2A2A',
  /** Karta „Czas na wnioski”: tło, ramka, kółko i ✓. */
  patternConclusionSurface: '#FAFAFA',
  patternConclusionBorder: '#E6E6E6',
  patternConclusionBadge: '#E1F3E7',

  // ── Widok wiedzy (knowledge-view; wartości jak w relme-web knowledge-view/theme.ts) ──
  /** Wszystkie nagłówki i tytuły kroków. */
  knowledgeHeading: '#141F36',
  /** Cała treść (akapity, listy, opisy kroków, dymek rozmówcy). */
  knowledgeText: '#1D232B',
  /** Puste pole grafiki (do czasu biblioteki mediów). */
  knowledgeImage: '#EEF1F2',
  /** Ramka awatara w przykładzie rozmowy. */
  knowledgeAvatarBorder: '#BABABA',
  /** Ikony nagłówków sekcji: pytanie / błąd / dobra odpowiedź. */
  sectionQuestion: '#564DF9',
  sectionWrong: '#FF6D6D',
  sectionGood: '#2BAD77',
  /** Przykład rozmowy – dymek dobrej odpowiedzi: tło, ramka, tekst. */
  chatGoodSurface: '#E2F7EB',
  chatGoodBorder: '#2BAD77',
  chatGoodText: '#12965F',
  /** Przykład rozmowy – dymek złej odpowiedzi: tło, ramka, tekst. */
  chatBadSurface: '#FFF3F3',
  chatBadBorder: '#FF6060',
  chatBadText: '#C84E4E',

  // ── Ścieżka i główne widoki (T7, CSS z Figmy autora 01.12.2026) ──
  /** Tło planszy ścieżki i ekranów głównych. */
  pathBoard: '#FBFAF7',
  /** Linie kratki w tle planszy. */
  pathGrid: 'rgba(38, 56, 80, 0.06)',
  /** Tytuły ekranów, nazwa rozdziału. */
  pathInk: '#263850',
  /** Zakreślacz pod tytułem ekranu. */
  pathMarker: '#CFE6FF',
  /** Dolna krawędź górnego paska. */
  pathHeaderBorder: '#E1E8EA',
  /** Niebieski ścieżki: dostępny moduł, segmenty postępu, aktywna zakładka. */
  pathBlue: '#2B8AA6',
  /** Ramka i „spód” niebieskich elementów. */
  pathBlueDark: '#226C81',
  /** Tło przycisku „Rozdział n”. */
  pathBlueSoft: '#E1EFF3',
  /** Poświata pod dostępnym modułem (pierścień: rgba). */
  pathHalo: '#DDE7E9',
  pathHaloRing: 'rgba(213, 231, 236, 0.5)',
  /** Pusty segment paska postępu rozdziału. */
  pathTrack: '#DBE6E8',
  /** Żółty: rozpoczęty moduł, badge „Kontynuuj”, wypełnienie segmentu. */
  pathYellow: '#F8C82D',
  pathYellowDark: '#AF9338',
  /** Promienie pod rozpoczętym modułem. */
  pathRays: 'rgba(246, 196, 83, 0.55)',
  /** Tekst/ikona na żółtym. */
  pathOnYellow: '#13383D',
  /** Ukończony moduł: ramka i ikona; plakietka ✓. */
  pathGreen: '#2D885F',
  pathGreenBadge: '#3AAE7A',
  /** Linie między modułami: ukończone / do dostępnego / do rozpoczętego / do zablokowanego. */
  pathEdgeDone: '#4EB788',
  pathEdgeBlue: 'rgba(40, 143, 158, 0.9)',
  pathEdgeYellow: '#EDC958',
  pathEdgeLocked: 'rgba(145, 149, 150, 0.9)',
  /** Zablokowany moduł w bieżącym rozdziale (z plakietką kłódki). */
  pathLocked: '#E9E9E6',
  pathLockedBorder: '#D0D0CD',
  pathLockedIcon: '#AFAFAF',
  /** Moduł w zablokowanym rozdziale (bez plakietki). */
  pathLockedDeep: '#DCDCDE',
  pathLockedDeepEdge: '#A2A4A4',
  pathLockedDeepIcon: '#8D9192',
  /** Wewnętrzne cienie „wypukłości” modułu w zablokowanym rozdziale (jasny u góry, ciemny u dołu). */
  pathLockedDeepLight: '#F5F5F5',
  pathLockedDeepShade: '#BEBEBE',
  /** Nagłówek zablokowanego rozdziału: „ROZDZIAŁ 3”, tytuł, linie. */
  pathLockedLabel: '#5C6A70',
  pathLockedTitle: '#4F5B61',
  pathLockedLine: '#B9BFC2',
  /** Dolny pasek zakładek: nieaktywna ikona i podpis; obrys paska. */
  tabInactive: '#788493',
  tabBarBorder: 'rgba(38, 56, 80, 0.1)',
  /** Chip neutralny w popupie modułu („7 kroków”). */
  pathChip: '#F0F3F4',
  /** Przyciemnienie planszy pod popupem modułu i listą rozdziałów. */
  pathBackdrop: 'rgba(19, 56, 61, 0.35)',

  // ── Rozwój (T8.1, wg docs/rozwoj/tokens.reference.json) ──
  /** Zakreślacz pod tytułem „Rozwój”. */
  rozwojMarker: '#F4B383',
  /** Scena półki: ściana, wnęka, światło z góry, cień rzeczy na ścianie. */
  rozwojWall: '#F3E7D4',
  rozwojNiche: '#E9D8BD',
  rozwojNicheEdge: '#DECBAB',
  rozwojLight: 'rgba(255, 250, 235, 0.32)',
  rozwojLightFade: 'rgba(255, 250, 235, 0)',
  rozwojShadow: '#000000',
  /** Półka: gradient z góry na dół, krawędź, miękki cień (jedyny w scenie). */
  rozwojShelfTop: '#D9C19A',
  rozwojShelfBottom: '#C7AA7D',
  rozwojShelfEdge: '#A98B5F',
  /** Tło ekranu pod półką. */
  rozwojGround: '#FBFAF7',
  /** Zeszyt bez odkrytych stron. */
  notebookEmpty: '#6F737A',
  notebookEmptyEdge: '#575B62',
  notebookEmptyLabel: '#D6D3CD',
  /** Licznik stron na grzbiecie (zwykły / pusty zeszyt). */
  notebookCount: 'rgba(255, 255, 255, 0.95)',
  notebookCountEmpty: 'rgba(255, 255, 255, 0.6)',
  /** Nagłówek zeszytu: okrągłe przyciski, podtytuł, cień kartki przy zmianie strony. */
  notebookHeaderButton: 'rgba(255, 255, 255, 0.2)',
  notebookHeaderSubtitle: 'rgba(255, 255, 255, 0.85)',
  pageEdgeShadow: 'rgba(38, 56, 80, 0.16)',
  /** Etykieta na grzbiecie i znaczek „nowa”. */
  notebookLabel: '#FFFFFF',
  notebookLabelText: '#263850',
  notebookNew: '#E25543',
  notebookNewText: '#FFFFFF',
  /** Mój zeszyt (okładka). */
  myNotebookCover: '#263850',
  myNotebookSpine: '#18263A',
  myNotebookBand: '#F6C453',
  myNotebookPaper: '#F2EEE6',
  /** Kartka zeszytu: papier, kratka, margines. */
  paper: '#FFFDF8',
  paperGrid: 'rgba(43, 138, 166, 0.10)',
  paperMargin: 'rgba(226, 85, 67, 0.50)',
  /** Zakreślacz tytułu strony. */
  paperMarker: '#CFE6FF',
  /** Tło przeglądu stron (Z3). */
  overviewBackground: '#E9E1D5',
  /** Zakryte strony w spisie treści. */
  pageLockedBorder: '#D5D5D2',
  pageLockedBar: '#E3E4E2',
  pageLockedIcon: '#A9ADB0',
  pageLockedSurface: 'rgba(245, 244, 241, 0.8)',
  /** Karta etapu: obrys bieżącej miniatury, chip „kolejny etap za…”. */
  stageCardBorder: '#2B6F80',
  stageCardEdge: '#C9DEE3',
  stageCurrent: '#3AAE7A',
  stageCurrentSurface: '#EAF7F0',
  stageChip: '#DCEBFA',
  stageChipText: '#263850',
  stageLabel: '#788493',
  /** Okno nowego etapu: promienie za wiśnią, przycisk „Dalej”, obrys karty. */
  stageRays: 'rgba(246, 196, 83, 0.38)',
  celebrateButton: '#E25543',
  celebrateButtonEdge: '#B04234',
  celebrateBorder: '#226C81',

  // ── Pytanie otwarte i „wtedy i teraz” (T8.2, wg docs/rozwoj M1, M5, M6) ──
  /** Koral: etykieta pytania, ramka „co się zmieniło”, kropki „do uzupełnienia”. */
  openCoral: '#E25543',
  /** Ramki i spody pól: odpowiedź (niebieska), zmiana (koralowa). */
  openFieldEdge: 'rgba(43, 138, 166, 0.25)',
  openChangeEdge: 'rgba(226, 85, 67, 0.2)',
  /** Ramka informacyjna z kłódką i karta „teraz” w Moim zeszycie. */
  openInfoSurface: '#EEF6F8',
  /** Plakietka „Odblokowane” i karta „do uzupełnienia”. */
  thenNowGold: '#F6C453',
  thenNowGoldSurface: '#FFF4D6',
  thenNowGoldBorder: '#C09941',
  thenNowGoldText: '#8A6516',
  /** Karta gotowego porównania w Moim zeszycie. */
  thenNowDoneBorder: '#E3D3AC',
  /** Karta „wtedy” (wyblakła). */
  thenSurface: '#F1EDE4',
  thenBorder: 'rgba(38, 56, 80, 0.2)',
  thenText: 'rgba(38, 56, 80, 0.75)',

  // ── Mój zeszyt: wycinki i notatki (T8.3, wg docs/rozwoj M1–M3, W1) ──
  /** Przytrzymane zdanie; zapisane zdanie ma paperMarker. */
  sentencePicked: 'rgba(43, 138, 166, 0.28)',
  /** Ramka i spód białych kart (wycinek, notatka). */
  diaryCardBorder: '#E6E8E8',
  /** Podpowiedzi w polach notatki. */
  notePlaceholder: '#A3ACB7',
  /** Pasek narzędzi nad klawiaturą. */
  diaryToolbar: '#F2F2F4',
  /** Komunikat u dołu ekranu. */
  toast: '#263850',
  toastText: '#FFFFFF',
  toastAction: '#F6C453',

  // ── Stany przycisków stopki ──
  success: '#22C55E',
  danger: '#EF4444',
  disabled: '#E0E0E0',
  disabledText: '#AAAAAA',
} as const;

export type ColorToken = keyof typeof colors;
