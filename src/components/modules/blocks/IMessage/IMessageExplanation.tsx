import { View, Text } from 'react-native';
import MessageCircle from 'lucide-react-native/icons/message-circle';
import type {
  ChoiceStep,
  ExerciseIMessageConfig,
  OutcomeVariant,
} from '../../../../types/modules.types';
import { RichText } from '../../../ui/RichText';
import { CardButton } from '../../shared/CardButton';
import { Callout } from '../../shared/Callout';
import { ReminderCard } from '../../shared/ReminderCard';
import { ResultHeading } from '../../shared/ResultHeading';
import { StepVerdictCard, type StepPicks } from '../steps';
import { BetterMessageCard } from './BetterMessageCard';
import { PartnerMessage } from './PartnerMessage';
import { correctMessage } from './iMessageFlow';
import { styles } from './IMessageExplanation.styles';

// ─────────────────────────────────────────────────────────────
// Podekran „Sprawdź dlaczego” – układ jak w Dzienniku myśli (decyzja autora
// 14.11.2026, Figmy dla Komunikatu JA brak):
//   wynik (config[werdykt].result)
//   karta: Przypomnijmy kontekst (opis + wiadomość partnera) + WYJAŚNIENIE
//   karta kroków: wybór ✓/✕ i wyjaśnienie każdej wybranej odpowiedzi
//   „Czas na wnioski” (conclusion)
//   błąd:  „Tak mogła brzmieć Twoja odpowiedź” + „Dlaczego to działa?” + Zapamiętaj
//   dobrze: samo Zapamiętaj
//   [ Spróbuj ponownie ⟳ ] / [ Następna strona › ]
// Powrót do wyniku: swipe w prawo (blok przejmuje „wstecz”).
// ─────────────────────────────────────────────────────────────

const REMINDER = 'Przypomnijmy kontekst';

export function IMessageExplanation({
  config,
  verdict,
  steps,
  picks,
  onRetry,
  onNext,
}: {
  config: ExerciseIMessageConfig;
  verdict: OutcomeVariant;
  steps: ChoiceStep[];
  picks: StepPicks;
  onRetry: () => void;
  onNext: () => void;
}) {
  const outcome = verdict === 'success' ? config.success : config.failure;
  const { conclusion } = outcome;
  const { context, partner_message: partnerMessage } = config;

  return (
    <View style={styles.screen}>
      <View style={styles.firstHeading}>
        <ResultHeading title={outcome.result.title} body={outcome.result.body} />
      </View>

      <ReminderCard title={REMINDER} icon={MessageCircle} explanation={outcome.explanation}>
        <View style={styles.reminder}>
          {!!context.title.trim() && <Text style={styles.contextTitle}>{context.title}</Text>}
          {!!context.body.trim() && (
            <RichText
              text={context.body}
              style={styles.contextBody}
              strongStyle={styles.contextStrong}
              paragraphGap={6}
            />
          )}
          {!!partnerMessage.trim() && (
            <View style={styles.message}>
              <PartnerMessage text={partnerMessage} />
            </View>
          )}
        </View>
      </ReminderCard>

      <StepVerdictCard steps={steps} picks={picks} />

      <ResultHeading title={conclusion.title} body={conclusion.body} />

      {verdict === 'failure' ? (
        <BetterMessageCard conclusion={config.failure.conclusion} message={correctMessage(steps)} />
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
