import { StyleSheet } from 'react-native';
import { fonts, radii, shadows } from '../../../../theme';

// Wymiary z eksportu CSS Figmy autora („Dawka wiedzy”) – 1:1 z panelem
// (relme-web blocks/callout/CalloutCard.tsx).

export const ICON_SIZE = 18;
export const ICON_STROKE = 1.5;

const BORDER = 1.5;
const PADDING = 20;

/** Plama w lewym górnym rogu: 152×150, 51 pt w lewo i 61 pt w górę od krawędzi. */
export const BLOB_TOP_LEFT = { width: 152, height: 150 } as const;

export const styles = StyleSheet.create({
  // Kolory tła i ramki nadaje wariant w Callout.tsx.
  card: {
    gap: 14,
    padding: PADDING - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.tip,
    boxShadow: shadows.soft,
    overflow: 'hidden',
  },
  // Pozycje względem wnętrza ramki (jak w panelu).
  blobTopLeft: {
    position: 'absolute',
    left: -51,
    top: -61,
  },
  blobBottomRight: {
    position: 'absolute',
    width: 113,
    height: 117,
    borderRadius: 999,
    right: 25,
    bottom: -29,
  },
  /** Trzecia plama tylko w „Złotej zasadzie”. */
  blobGolden: {
    position: 'absolute',
    width: 96,
    height: 93,
    borderRadius: 999,
    right: 7,
    bottom: 11,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  /** = H2 widoku wiedzy: Jakarta 800 18/24. */
  title: {
    flex: 1,
    fontFamily: fonts.jakarta.extrabold,
    fontSize: 18,
    lineHeight: 24,
  },
  /** Treść: Jakarta 300 14/20, pogrubienie 600. */
  text: {
    fontFamily: fonts.jakarta.light,
    fontSize: 14,
    lineHeight: 20,
  },
  strong: {
    fontFamily: fonts.jakarta.semibold,
  },
});
