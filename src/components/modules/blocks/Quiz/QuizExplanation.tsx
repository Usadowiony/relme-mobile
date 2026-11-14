import { View } from 'react-native';
import CircleHelp from 'lucide-react-native/icons/circle-help';
import type { ExerciseQuizConfig, OutcomeVariant } from '../../../../types/modules.types';
import { CardButton } from '../../shared/CardButton';
import { Callout } from '../../shared/Callout';
import { ReminderCard, ReminderQuote } from '../../shared/ReminderCard';
import { ResultHeading } from '../../shared/ResultHeading';
import { QuizVerdictCard } from './QuizVerdictCard';
import { correctCount, explanationTitle, type QuizPicks } from './quizFlow';
import { styles } from './QuizExplanation.styles';

// ─────────────────────────────────────────────────────────────
// Podekran „Sprawdź dlaczego” (styl przewodni – Figmy brak, decyzja autora
// 14.11.2026, złożony jak w Dzienniku myśli):
//   Dlaczego Twoja odpowiedź była poprawna? / …niepoprawna?
//   karta: ? Przypomnijmy pytanie + cytat pytania
//   karta: zaznaczone odpowiedzi ✓/✕ z wyjaśnieniem (bez pominiętych)
//   ✨ Zapamiętaj (opcjonalnie)
//   [ Następna strona › ] / [ Spróbuj ponownie ⟳ ]
// Powrót do wyniku: swipe w prawo (blok przejmuje „wstecz”).
// ─────────────────────────────────────────────────────────────

export function QuizExplanation({
  config,
  picks,
  verdict,
  onRetry,
  onNext,
}: {
  config: ExerciseQuizConfig;
  picks: QuizPicks;
  verdict: OutcomeVariant;
  onRetry: () => void;
  onNext: () => void;
}) {
  return (
    <View style={styles.screen}>
      <View style={styles.firstHeading}>
        <ResultHeading title={explanationTitle(verdict, correctCount(config.options))} />
      </View>

      {!!config.question.trim() && (
        <ReminderCard title="Przypomnijmy pytanie" icon={CircleHelp}>
          <ReminderQuote text={config.question} />
        </ReminderCard>
      )}

      <QuizVerdictCard options={config.options} picks={picks} />

      <Callout value={config.remember} />

      {verdict === 'success' ? (
        <CardButton label="Następna strona" icon="chevron" size="xl" onPress={onNext} />
      ) : (
        <CardButton label="Spróbuj ponownie" icon="retry" size="xl" onPress={onRetry} />
      )}
    </View>
  );
}
