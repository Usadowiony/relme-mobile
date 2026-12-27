import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export const OPEN_MS = 260;
export const CLOSE_MS = 200;
/** Najmniejszy odstęp treści od dołu (pt). */
export const MIN_BOTTOM = 18;
/** Największa wysokość jako część ekranu. */
export const MAX_HEIGHT = 0.85;

export const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.pathBackdrop,
  },
  column: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  /** Pusta część nad arkuszem (dotknięcie zamyka). */
  outside: {
    flex: 1,
    minHeight: 24,
  },
  sheet: {
    flexShrink: 1,
    paddingHorizontal: 20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.white,
  },
  handleArea: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 18,
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.pathTrack,
  },
});
