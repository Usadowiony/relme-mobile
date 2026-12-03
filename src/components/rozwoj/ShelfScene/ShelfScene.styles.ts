import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

/** Wymiary wg docs/rozwoj/tokens.reference.json (telefon 402 pt szerokości). */
export const NICHE_INSET = 36;
/** Od górnej krawędzi bezpiecznego obszaru do wnęki (miejsce na tytuł). */
export const TITLE_BLOCK = 54;
/** Od górnej krawędzi wnęki do szczytu wiśni. */
export const STACK_TOP = 6;
export const PLANT_WIDTH = 150;
export const SPINE_MAX_WIDTH = 272;
/** Przesunięcia grzbietów w poziomie (efekt stosu), od góry. */
export const SPINE_OFFSETS = [10, -12, 6, -6, 12, -10];
export const SHELF_HEIGHT = 18;

export const styles = StyleSheet.create({
  wall: {
    backgroundColor: colors.rozwojWall,
    paddingBottom: 2,
    overflow: 'hidden',
  },
  niche: {
    position: 'absolute',
    left: NICHE_INSET,
    right: NICHE_INSET,
    bottom: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.rozwojNiche,
    boxShadow:
      'inset 0px 16px 0px 0px rgba(110, 80, 40, 0.08), inset 12px 0px 0px 0px rgba(110, 80, 40, 0.05), inset -12px 0px 0px 0px rgba(110, 80, 40, 0.05)',
  },
  light: {
    position: 'absolute',
    bottom: 0,
  },
  /** Jasny pasek „lampy” u góry wnęki. */
  lamp: {
    position: 'absolute',
    alignSelf: 'center',
    width: 96,
    height: 6,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  title: {
    position: 'absolute',
    left: 20,
  },
  stack: {
    alignItems: 'center',
  },
  plant: {
    marginBottom: -10,
    zIndex: 1,
  },
  /** Odstęp = stopka grzbietu (4 pt, rysowana cieniem): grzbiety leżą jeden na drugim. */
  spineRow: {
    marginBottom: 4,
  },
  /** Cień sceny: ta sama grafika w czerni (bez rozmycia). */
  shadowLayer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    opacity: 0.045,
    transform: [{ translateX: -18 }, { translateY: 6 }, { skewX: '8deg' }],
  },
  note: {
    alignSelf: 'center',
    maxWidth: 260,
    marginTop: 14,
    marginBottom: 18,
    textAlign: 'center',
    fontFamily: fonts.outfit.semibold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.inkMuted,
  },
  shelf: {
    height: SHELF_HEIGHT,
    zIndex: 2,
    boxShadow: '0px 8px 14px 0px rgba(38, 56, 80, 0.10)',
  },
  shelfFill: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  shelfEdge: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 5,
    backgroundColor: colors.rozwojShelfEdge,
  },
});
