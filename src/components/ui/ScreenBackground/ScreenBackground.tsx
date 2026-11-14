import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { colors } from '../../../theme';
import { styles } from './ScreenBackground.styles';

// ─────────────────────────────────────────────────────────────
// Tło całego ekranu (warstwa pod treścią).
//   white            – białe
//   neutral          – jednolite neutral (#F5F5F5), np. pod białą kartą sondażu
//   neutralGradient  – pionowy gradient: neutral (góra) → white (dół)
// ─────────────────────────────────────────────────────────────

export type ScreenBackgroundVariant = 'white' | 'neutral' | 'neutralGradient';

export function ScreenBackground({ variant }: { variant: ScreenBackgroundVariant }) {
  if (variant === 'white' || variant === 'neutral') {
    return <View style={[styles.fill, styles[variant]]} pointerEvents="none" />;
  }

  return (
    <View style={styles.fill} pointerEvents="none">
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id="screen-bg" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.neutral} />
            <Stop offset="1" stopColor={colors.white} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#screen-bg)" />
      </Svg>
    </View>
  );
}
