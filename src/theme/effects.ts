// ─────────────────────────────────────────────────────────────
// Efekty (cienie) i wymiary układu – nazwy wg stylów w Figmie.
// boxShadow przyjmuje zapis jak w CSS/Figmie: x y blur spread kolor.
// ─────────────────────────────────────────────────────────────

import { colors } from './colors';

export const shadows = {
  /** „soft shadow”: x 0, y 4, blur 4, spread 0, #747474 @ 8%. */
  soft: '0px 4px 4px 0px rgba(116, 116, 116, 0.08)',
  /** Twardy „spód” odpowiedzi do wyboru (przesunięcie 2, bez rozmycia). */
  option: `0px 2px 0px 0px ${colors.optionBorder}`,
  optionSelected: `0px 2px 0px 0px ${colors.optionSelectedBorder}`,
  /** Odpowiedź quizu po sprawdzeniu: poprawna / błędna. */
  optionCorrect: `0px 2px 0px 0px ${colors.verdictCorrectText}`,
  optionWrong: `0px 2px 0px 0px ${colors.wrongDeep}`,
  /** Niższy „spód” odpowiedzi w czacie (Messenger: 1,5). */
  chatOption: `0px 1.5px 0px 0px ${colors.optionBorder}`,
  chatOptionSelected: `0px 1.5px 0px 0px ${colors.chatOptionSelectedBorder}`,
  /** Przyciski w karcie ćwiczenia (Figma: drop shadow 0 4 2, #747474 @ 8%). */
  cardButton: '0px 4px 2px 0px rgba(116, 116, 116, 0.08)',
  /** Ramka obrazu sytuacji (Figma: 0 1 6.1, #222 @ 20%). */
  situation: '0px 1px 6px 0px rgba(34, 34, 34, 0.2)',
  /** Poświata kółka kroku w wyjaśnieniu (Figma: drop shadow 0 0 2.5 @ 45%). */
  verdictGlowCorrect: '0px 0px 2.5px 0px rgba(35, 188, 127, 0.45)',
  verdictGlowWrong: '0px 0px 2.5px 0px rgba(232, 57, 87, 0.45)',
} as const;

export const radii = {
  /** Karty treści. */
  card: 12,
  /** Główny przycisk (pigułka). */
  button: 32,
  /** Biała karta ćwiczenia z rozmową (Messenger). */
  exerciseCard: 10,
  /** Dymki czatu i odpowiedzi do wyboru. */
  bubble: 8,
  /** Przyciski w karcie ćwiczenia („Sprawdź dlaczego”, „Następna strona”). */
  cardButton: 12,
  /** Przycisk „Wyślij” w czacie. */
  sendButton: 16,
  /** Pasek wyniku („Wybrano poprawne odpowiedzi.”) i jego ikona. */
  banner: 6,
  /** Karty „Zapamiętaj” / „Złota zasada” w wyjaśnieniu. */
  tip: 14,
} as const;

export const layout = {
  /** Margines boczny ekranu. */
  gutter: 32,
} as const;
