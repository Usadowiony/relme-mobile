import { View, Text } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import PartyPopper from 'lucide-react-native/icons/party-popper';
import TriangleAlert from 'lucide-react-native/icons/triangle-alert';
import type { OutcomeVariant } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import {
  styles,
  ICON_STROKE,
  SUCCESS_ICON_SIZE,
  FAILURE_ICON_SIZE,
  FADE_MS,
} from './ResultBanner.styles';

// [🎉] Wybrano poprawne odpowiedzi.          – zielony
// [⚠] Wybrano 2 nieodpowiednie odpowiedzi.   – czerwony
// Wynik ćwiczenia w karcie, nad przyciskami „Sprawdź dlaczego” / „Spróbuj
// ponownie”. Styl przewodni (Figma 953:1251): ramka, kolorowy tekst.

/** „Wybrano poprawne odpowiedzi.” / „Wybrano 2 nieodpowiednie odpowiedzi.” */
export function answersSummary(wrong: number, total: number): string {
  if (wrong === 0) {
    return total === 1 ? 'Wybrano poprawną odpowiedź.' : 'Wybrano poprawne odpowiedzi.';
  }
  if (wrong === 1) return 'Wybrano 1 nieodpowiednią odpowiedź.';
  const few = wrong % 10 >= 2 && wrong % 10 <= 4 && !(wrong % 100 >= 12 && wrong % 100 <= 14);
  return few
    ? `Wybrano ${wrong} nieodpowiednie odpowiedzi.`
    : `Wybrano ${wrong} nieodpowiednich odpowiedzi.`;
}

export function ResultBanner({ verdict, text }: { verdict: OutcomeVariant; text: string }) {
  const success = verdict === 'success';

  return (
    <Animated.View
      entering={FadeIn.duration(FADE_MS)}
      style={[styles.banner, success ? styles.success : styles.failure]}
      accessibilityLiveRegion="polite"
    >
      <View style={[styles.iconBox, success ? styles.successIconBox : styles.failureIconBox]}>
        {success ? (
          <PartyPopper
            size={SUCCESS_ICON_SIZE}
            color={colors.correct}
            strokeWidth={ICON_STROKE}
            absoluteStrokeWidth
          />
        ) : (
          <TriangleAlert
            size={FAILURE_ICON_SIZE}
            color={colors.wrongDeep}
            strokeWidth={ICON_STROKE}
            absoluteStrokeWidth
          />
        )}
      </View>
      <Text style={[styles.text, success ? styles.successText : styles.failureText]}>{text}</Text>
    </Animated.View>
  );
}
