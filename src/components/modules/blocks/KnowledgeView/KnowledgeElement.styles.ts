import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

// Skala typografii widoku wiedzy (decyzja autora 14.11.2026) – tylko Plus
// Jakarta Sans, 1:1 z panelem (relme-web knowledge-view/theme.ts TYPE):
//   H1 20/28 800 · H2 18/24 800 (H2, nagłówek z ikoną, tytuł widżetu)
//   tekst 16/24 (akapit, tekst z grafiką, lista; tytuł kroku 700)
//   mały 14/20 (opis kroku) · dymki 13/18 (textStyles.chatBubble)

export const SECTION_ICON_SIZE = 21;
export const SECTION_ICON_STROKE = 2;
export const LIST_ICON_SIZE = 22;
export const LIST_ICON_STROKE = 2;
/** Grafika obok tekstu (do czasu biblioteki mediów: puste pole). */
export const IMAGE_SIZE = { width: 141, height: 114 } as const;

const LINE = 24;

export const styles = StyleSheet.create({
  h1: {
    fontFamily: fonts.jakarta.extrabold,
    fontSize: 20,
    lineHeight: 28,
    color: colors.knowledgeHeading,
  },
  h2: {
    fontFamily: fonts.jakarta.extrabold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.knowledgeHeading,
  },
  text: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 16,
    lineHeight: LINE,
    color: colors.knowledgeText,
  },
  strong: {
    fontFamily: fonts.jakarta.bold,
  },

  // Tekst z grafiką
  imageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  image: {
    ...IMAGE_SIZE,
    borderRadius: 32,
    backgroundColor: colors.knowledgeImage,
  },
  imageText: {
    flex: 1,
  },

  // Nagłówek z ikoną
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionText: {
    flex: 1,
  },

  // Lista: ikona 22 lub kropka 7 na środku pierwszej linii (24), punkty co 8.
  list: {
    gap: 8,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  marker: {
    width: LIST_ICON_SIZE,
    height: LINE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.knowledgeText,
  },
  listText: {
    flex: 1,
  },
});
