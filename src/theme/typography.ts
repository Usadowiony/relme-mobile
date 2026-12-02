import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { Manrope_500Medium } from '@expo-google-fonts/manrope/500Medium';
import { Manrope_600SemiBold } from '@expo-google-fonts/manrope/600SemiBold';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { Manrope_800ExtraBold } from '@expo-google-fonts/manrope/800ExtraBold';
import { PlusJakartaSans_300Light } from '@expo-google-fonts/plus-jakarta-sans/300Light';
import { PlusJakartaSans_400Regular } from '@expo-google-fonts/plus-jakarta-sans/400Regular';
import { PlusJakartaSans_400Regular_Italic } from '@expo-google-fonts/plus-jakarta-sans/400Regular_Italic';
import { PlusJakartaSans_500Medium } from '@expo-google-fonts/plus-jakarta-sans/500Medium';
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans/800ExtraBold';
import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_500Medium } from '@expo-google-fonts/dm-sans/500Medium';
import { DMSans_700Bold } from '@expo-google-fonts/dm-sans/700Bold';
import { Outfit_400Regular } from '@expo-google-fonts/outfit/400Regular';
import { Outfit_600SemiBold } from '@expo-google-fonts/outfit/600SemiBold';
import { Outfit_700Bold } from '@expo-google-fonts/outfit/700Bold';
import { Outfit_800ExtraBold } from '@expo-google-fonts/outfit/800ExtraBold';
import { Onest_700Bold } from '@expo-google-fonts/onest/700Bold';
import { Onest_800ExtraBold } from '@expo-google-fonts/onest/800ExtraBold';
import type { TextStyle } from 'react-native';
import { colors } from './colors';

// ─────────────────────────────────────────────────────────────
// Typografia RELME: Manrope, Plus Jakarta Sans, DM Sans; od T7 (główne
// widoki: ścieżka, pasek zakładek) Outfit i Onest – wg CSS z Figmy 01.12.2026.
// W React Native grubość wybiera się przez fontFamily (osobny plik
// na każdą grubość), a nie przez fontWeight – stąd mapa `fonts`.
// Ładujemy tylko używane grubości; nowa grubość = import tutaj + wpis w mapie.
// Import ZAWSZE z podścieżki grubości (`…/manrope/700Bold`): główny plik
// paczki wymaga wszystkich ~18 plików TTF, więc trafiłyby do aplikacji.
// ─────────────────────────────────────────────────────────────

/** Pliki czcionek do załadowania w root layoucie (useFonts). */
export const fontAssets = {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
  PlusJakartaSans_300Light,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_400Regular_Italic,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
  Outfit_400Regular,
  Outfit_600SemiBold,
  Outfit_700Bold,
  Outfit_800ExtraBold,
  Onest_700Bold,
  Onest_800ExtraBold,
};

export const fonts = {
  manrope: {
    regular: 'Manrope_400Regular',
    medium: 'Manrope_500Medium',
    semibold: 'Manrope_600SemiBold',
    bold: 'Manrope_700Bold',
    extrabold: 'Manrope_800ExtraBold',
  },
  jakarta: {
    light: 'PlusJakartaSans_300Light',
    regular: 'PlusJakartaSans_400Regular',
    italic: 'PlusJakartaSans_400Regular_Italic',
    medium: 'PlusJakartaSans_500Medium',
    semibold: 'PlusJakartaSans_600SemiBold',
    bold: 'PlusJakartaSans_700Bold',
    extrabold: 'PlusJakartaSans_800ExtraBold',
  },
  dmSans: {
    regular: 'DMSans_400Regular',
    medium: 'DMSans_500Medium',
    bold: 'DMSans_700Bold',
  },
  /** Główne widoki (ścieżka, nagłówki ekranów, popup modułu). */
  outfit: {
    regular: 'Outfit_400Regular',
    semibold: 'Outfit_600SemiBold',
    bold: 'Outfit_700Bold',
    extrabold: 'Outfit_800ExtraBold',
  },
  /** Podpisy dolnego paska zakładek. */
  onest: {
    bold: 'Onest_700Bold',
    extrabold: 'Onest_800ExtraBold',
  },
} as const;

/** Gotowe style tekstu używane w wielu miejscach. */
export const textStyles = {
  /** Mały napis nad paskiem postępu: „ETAP 4 • ROZMOWA”. */
  caption: {
    fontFamily: fonts.manrope.semibold,
    fontSize: 10,
    lineHeight: 15,
    textTransform: 'uppercase',
    color: colors.dark,
  },
  /** Mały nagłówek nad tytułem bloku, np. „Szybkie przypomnienie:”. */
  kicker: {
    fontFamily: fonts.manrope.semibold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.primaryDarken,
  },
  /** Główny nagłówek bloku. */
  blockHeading: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 20,
    lineHeight: 28,
    color: colors.heading,
  },
  /** Pytanie w ćwiczeniu (np. sondaż). */
  questionHeading: {
    fontFamily: fonts.manrope.bold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.black,
  },
  /** Tekst odpowiedzi do wyboru (kolor zależy od zaznaczenia). */
  optionLabel: {
    fontFamily: fonts.manrope.bold,
    fontSize: 14,
    lineHeight: 24,
  },
  /** Tytuł karty, np. „Zamiast” (kolor nadaje karta). */
  cardTitle: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  /** Tekst prowadzący pod tytułem karty. */
  cardLead: {
    fontFamily: fonts.jakarta.light,
    fontSize: 14,
    lineHeight: 20,
    color: colors.black,
  },
  /** Punkt listy w karcie. */
  cardListItem: {
    fontFamily: fonts.jakarta.medium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textDark,
  },
  /** Tekst dymków czatu – wszędzie (Messenger, Komunikat JA, widok wiedzy). Kolor nadaje dymek. */
  chatBubble: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  /** Tytuł ekranu głównego (nad nim zakreślacz) – Figma „Zakreślacz – tytuły ekranów”. */
  screenTitle: {
    fontFamily: fonts.outfit.bold,
    fontSize: 26,
    lineHeight: 31,
    letterSpacing: -0.56,
    color: colors.pathInk,
  },
  /** Tekst głównego przycisku (CTA). */
  button: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 16,
    lineHeight: 24,
  },
} satisfies Record<string, TextStyle>;
