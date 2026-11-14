import { View } from 'react-native';
import ImageIcon from 'lucide-react-native/icons/image';
import type {
  ChoiceStep,
  ExerciseThoughtRecordConfig,
  OutcomeVariant,
} from '../../../../types/modules.types';
import { CardButton } from '../../shared/CardButton';
import { Callout } from '../../shared/Callout';
import { ReminderCard, ReminderQuote } from '../../shared/ReminderCard';
import { ResultHeading } from '../../shared/ResultHeading';
import { StepVerdictCard, type StepPicks } from '../steps';
import { ReactionCard } from './ReactionCard';
import { styles } from './ThoughtRecordExplanation.styles';

// ─────────────────────────────────────────────────────────────
// Podekran „Sprawdź dlaczego” (styl przewodni, Figma 1022:529):
//   wynik (config[werdykt].result)
//   karta: przypomnienie obrazu sytuacji + WYJAŚNIENIE (config[werdykt].explanation)
//   karta kroków: wybór ✓/✕ i wyjaśnienie każdej wybranej odpowiedzi
//   „Czas na wnioski” (conclusion)
//   błąd:  „Jak powinna wyglądać reakcja?” + „Dlaczego to działa?” + Zapamiętaj
//   dobrze: samo Zapamiętaj (krótkie wnioski)
//   [ Spróbuj ponownie ⟳ ] / [ Następna strona › ]
// Powrót do wyniku: swipe w prawo (blok przejmuje „wstecz”).
// ─────────────────────────────────────────────────────────────

export function ThoughtRecordExplanation({
  config,
  verdict,
  steps,
  picks,
  onRetry,
  onNext,
}: {
  config: ExerciseThoughtRecordConfig;
  verdict: OutcomeVariant;
  steps: ChoiceStep[];
  picks: StepPicks;
  onRetry: () => void;
  onNext: () => void;
}) {
  const outcome = verdict === 'success' ? config.success : config.failure;
  const { conclusion } = outcome;

  return (
    <View style={styles.screen}>
      <View style={styles.firstHeading}>
        <ResultHeading title={outcome.result.title} body={outcome.result.body} />
      </View>

      <ReminderCard
        title="Przypomnijmy obraz sytuacji"
        icon={ImageIcon}
        explanation={outcome.explanation}
      >
        <ReminderQuote text={config.situation} />
      </ReminderCard>

      <StepVerdictCard steps={steps} picks={picks} />

      <ResultHeading title={conclusion.title} body={conclusion.body} />

      {verdict === 'failure' ? (
        <ReactionCard conclusion={config.failure.conclusion} />
      ) : (
        <Callout value={conclusion.remember} />
      )}

      {verdict === 'success' ? (
        <CardButton label="Następna strona" icon="chevron" size="xl" onPress={onNext} />
      ) : (
        <CardButton label="Spróbuj ponownie" icon="retry" size="xl" onPress={onRetry} />
      )}
    </View>
  );
}
