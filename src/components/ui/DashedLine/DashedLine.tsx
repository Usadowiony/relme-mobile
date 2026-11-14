import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { styles, DASH } from './DashedLine.styles';

/**
 * Pionowa przerywana linia (oś kroków). Wysokość wyznacza `style`
 * (np. position absolute + top/bottom) – linia rysuje się na 100% wysokości.
 * Natywne `borderStyle: 'dashed'` na jednej krawędzi bywa zawodne na iOS,
 * stąd SVG.
 */
export function DashedLine({ color, style }: { color: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.box, style]} pointerEvents="none">
      <Svg width="100%" height="100%">
        <Line
          x1="0.5"
          y1="0"
          x2="0.5"
          y2="100%"
          stroke={color}
          strokeWidth={1}
          strokeDasharray={DASH}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}
