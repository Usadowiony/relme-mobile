import { StyleSheet } from 'react-native';

/** Jak daleko (pt) treść może odjechać za palcem. */
export const MAX_DRAG = 60;
/** Czas wejścia (fade) nowego widoku. */
export const FADE_IN_MS = 200;

export const styles = StyleSheet.create({
  area: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingVertical: 16,
  },
});
