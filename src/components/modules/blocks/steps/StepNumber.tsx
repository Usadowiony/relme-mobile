import { View, Text } from 'react-native';
import Lock from 'lucide-react-native/icons/lock';
import { colors } from '../../../../theme';
import { styles, LOCK_SIZE, LOCK_STROKE } from './StepNumber.styles';

// ─────────────────────────────────────────────────────────────
// Kółko z numerem kroku (30 pt).
//   done     – krok z wybraną odpowiedzią (ciemny turkus)
//   active   – krok do wyboru (jasny turkus)
//   locked   – krok zablokowany (szare kółko z kłódką)
//   correct / wrong – wyjaśnienie: zielone / czerwone z poświatą
//   plain    – etapy reakcji („Jak powinna wyglądać reakcja?”), szare
// ─────────────────────────────────────────────────────────────

export type StepNumberVariant = 'done' | 'active' | 'locked' | 'correct' | 'wrong' | 'plain';

export function StepNumber({ number, variant }: { number: number; variant: StepNumberVariant }) {
  const glow =
    variant === 'correct' ? styles.correctGlow : variant === 'wrong' ? styles.wrongGlow : null;
  const circle = (
    <View style={[styles.circle, styles[variant], glow]}>
      {variant === 'locked' ? (
        <Lock size={LOCK_SIZE} color={colors.white} strokeWidth={LOCK_STROKE} absoluteStrokeWidth />
      ) : (
        <Text style={[styles.number, variant === 'plain' && styles.plainNumber]}>{number}</Text>
      )}
    </View>
  );

  // Poświata werdyktu: Figma ma 3 pt odstępu wokół kółka (36 pt razem).
  return glow ? <View style={styles.glowBox}>{circle}</View> : circle;
}
