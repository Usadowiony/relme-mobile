import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';
import { NODE_SIZE } from '../boardLayout';

export const WAVE_DURATION = 2200;
/**
 * Do ilu razy rośnie fala względem pierścienia. Było 1,55; po teście autora
 * (01.12.2026) zasięg fali mniejszy o ~30% → 1 + 0,55 × 0,7.
 */
export const WAVE_SCALE = 1.385;

// Proporcje z Figmy (moduł 64: poświata 73×75, pierścień 80×82) – skalowane z modułem.
const k = NODE_SIZE / 64;
const HALO_W = Math.round(73 * k);
const HALO_H = Math.round(75 * k);
const RING_W = Math.round(80 * k);
const RING_H = Math.round(82 * k);
const RADIUS = RING_H / 2;
/** Poświata leży niżej niż moduł (obejmuje też jego „spód”). */
const DROP = Math.round(3 * k);

export const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    width: 0,
    height: 0,
  },
  /** Figma: ramka 4 rgba(213,231,236,.5). */
  ring: {
    position: 'absolute',
    width: RING_W,
    height: RING_H,
    left: -RING_W / 2,
    top: -RING_H / 2 + DROP,
    borderRadius: RADIUS,
    borderWidth: 5,
    borderColor: colors.pathHaloRing,
  },
  /** Figma: #DDE7E9. */
  halo: {
    position: 'absolute',
    width: HALO_W,
    height: HALO_H,
    left: -HALO_W / 2,
    top: -HALO_H / 2 + DROP,
    borderRadius: RADIUS,
    backgroundColor: colors.pathHalo,
  },
  wave: {
    position: 'absolute',
    width: RING_W,
    height: RING_H,
    left: -RING_W / 2,
    top: -RING_H / 2 + DROP,
    borderRadius: RADIUS,
    borderWidth: 3,
    borderColor: colors.pathHalo,
  },
});
