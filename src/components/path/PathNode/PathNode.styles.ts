import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';
import { NODE_SIZE } from '../boardLayout';

export type NodeLook = 'completed' | 'available' | 'in-progress' | 'locked' | 'locked-deep';

// Rozmiary dla węzła 76 (Figma 64; 90 wyszło za duże – korekta autora 01.12.2026).
export const ICON_SIZE = 31;
export const ICON_STROKE = 2.5;
export const CHECK_SIZE = 15;
export const LOCK_SIZE = 12;
const CORNER = 26;
/** Wysokość twardego „spodu” (po wciśnięciu niższy). */
const BASE = 5;
const BASE_PRESSED = 2.5;
/** Cień „całego przycisku” (Figma: drop-shadow 0 6 5, czarny 20%; przeskalowany). */
const DROP = '0px 7px 6px 0px rgba(0, 0, 0, 0.2)';

/** Twardy „spód” + cień; po wciśnięciu spód niższy (przycisk „wciska się”). */
export function nodeShadow(look: NodeLook, pressed: boolean): string {
  const base = pressed ? BASE_PRESSED : BASE;
  switch (look) {
    case 'available':
      return `0px ${base}px 0px 0px ${colors.pathBlueDark}, ${DROP}`;
    case 'in-progress':
      return `0px ${base}px 0px 0px ${colors.pathYellowDark}, ${DROP}`;
    case 'locked':
      return `0px ${base}px 0px 0px ${colors.pathLockedBorder}, ${DROP}`;
    case 'locked-deep':
      return `0px 4px 0px 0px ${colors.pathLockedDeepEdge}, inset 0px 6px 8px 0px ${colors.pathLockedDeepLight}, inset 0px -6px 8px 0px ${colors.pathLockedDeepShade}`;
    case 'completed':
      return '0px 7px 6px 0px rgba(0, 0, 0, 0.1)';
  }
}

export const styles = StyleSheet.create({
  /**
   * Prostokąt węzła. Klikalny jest tylko on – Android nie przekazuje
   * dotyku poza granice rodzica; efekty tylko wystają (bez dotyku).
   */
  anchor: {
    position: 'absolute',
    width: NODE_SIZE,
    height: NODE_SIZE,
  },
  /** Punkt = środek węzła; efekty (poświata, promienie) ustawiają się względem niego. */
  center: {
    position: 'absolute',
    left: NODE_SIZE / 2,
    top: NODE_SIZE / 2,
    width: 0,
    height: 0,
  },
  pressable: {
    width: NODE_SIZE,
    height: NODE_SIZE,
  },
  circle: {
    width: NODE_SIZE,
    height: NODE_SIZE,
    borderRadius: NODE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    transform: [{ translateY: BASE - BASE_PRESSED }],
  },
  completed: {
    backgroundColor: colors.white,
    borderWidth: 3.5,
    borderColor: colors.pathGreen,
  },
  available: {
    backgroundColor: colors.pathBlue,
    borderWidth: 3,
    borderColor: colors.pathBlueDark,
  },
  'in-progress': {
    backgroundColor: colors.pathYellow,
    borderWidth: 3,
    borderColor: colors.pathYellowDark,
  },
  locked: {
    backgroundColor: colors.pathLocked,
    borderWidth: 3,
    borderColor: colors.pathLockedBorder,
  },
  'locked-deep': {
    backgroundColor: colors.pathLockedDeep,
  },
  /** Plakietka w prawym dolnym rogu (✓ / kłódka). */
  corner: {
    position: 'absolute',
    right: -6,
    bottom: -4,
    width: CORNER,
    height: CORNER,
    borderRadius: CORNER / 2,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '1.5px 2px 3px 0px rgba(0, 0, 0, 0.15)',
  },
  cornerDone: {
    backgroundColor: colors.pathGreenBadge,
    borderColor: colors.white,
  },
  cornerLocked: {
    backgroundColor: colors.white,
    borderColor: colors.pathLockedBorder,
  },
});
