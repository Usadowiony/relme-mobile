import { StyleSheet } from 'react-native';
import { NODE_SIZE } from '../boardLayout';

/**
 * Średnica promieni. Pierwotnie wystawały poza moduł o ~1,6 promienia modułu;
 * po teście autora (01.12.2026) o połowę mniej → ~0,8 promienia (1,8 × moduł).
 */
export const RAYS_SIZE = Math.round(NODE_SIZE * 1.8);
export const RAY_COUNT = 16;
/** Połowa kąta rozwarcia jednego promienia (stopnie). */
export const RAY_HALF_ANGLE = 4.5;
/** Pełny obrót (ms) – powoli, żeby nie rozpraszało. */
export const TURN_DURATION = 16000;
/** Krycie promieni: przy module / w połowie / na końcu (o połowę słabiej niż pierwotnie). */
export const RAY_OPACITY = { inner: 0.4, middle: 0.25, outer: 0 } as const;

export const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    width: RAYS_SIZE,
    height: RAYS_SIZE,
    left: -RAYS_SIZE / 2,
    top: -RAYS_SIZE / 2,
  },
});
