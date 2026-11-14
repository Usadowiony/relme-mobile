import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// ─────────────────────────────────────────────────────────────
// Ozdobny blob w tle kart (kształty z Figmy autora). Kształt skaluje się
// do podanego rozmiaru; pozycję i obrót nadaje `style` (position absolute,
// transform rotate).
//   soft – zaokrąglony „kamień” (karty Zapamiętaj / Wskazówka, obraz sytuacji)
//   tall – wydłużona kropla (obraz sytuacji)
// ─────────────────────────────────────────────────────────────

const SHAPES = {
  soft: {
    viewBox: '0 0 132.527 129.5',
    d: 'M130.503 63C143.789 91.5394 88.4836 129.5 57.0034 129.5C25.5231 129.5 0.00336828 82.9802 0.00336828 51.5C0.00336828 20.0198 -0.976795 0 30.5034 0C61.9837 0 117.003 34 130.503 63Z',
  },
  tall: {
    viewBox: '0 0 154.189 186.335',
    d: 'M136.483 83.199C111.361 119.662 118.899 186.62 77.7147 186.334C36.53 186.049 2.48892 121.12 2.04613 77.3397C1.60334 33.5591 -10.6665 -0.0255572 30.5182 0.260236C71.7028 0.546029 200.952 -10.3754 136.483 83.199Z',
  },
} as const;

export type BlobShape = keyof typeof SHAPES;

export function Blob({
  shape = 'soft',
  width,
  height,
  color,
  style,
}: {
  shape?: BlobShape;
  width: number;
  height: number;
  color: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { viewBox, d } = SHAPES[shape];
  return (
    <Svg
      width={width}
      height={height}
      viewBox={viewBox}
      preserveAspectRatio="none"
      style={style}
      pointerEvents="none"
    >
      <Path d={d} fill={color} />
    </Svg>
  );
}
