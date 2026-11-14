import { View } from 'react-native';
import type { MessengerConclusion, OutcomeVariant, TextBlock } from '../../../../types/modules.types';
import { CardButton } from '../../shared/CardButton';
import { ResultHeading } from '../../shared/ResultHeading';
import { BetterAnswerCard } from './BetterAnswerCard';
import { ExplanationCard } from './ExplanationCard';
import type { MessengerTurn } from './messengerFlow';
import { styles } from './MessengerExplanation.styles';

// ─────────────────────────────────────────────────────────────
// Podekran „Sprawdź dlaczego”:
//   nagłówek wyniku (z panelu: config.result[werdykt])
//   karta wyjaśnienia dla każdego wyboru na ścieżce
//   tylko po błędzie: „Czas na wnioski” węzła, na którym skończyła się
//   rozmowa + karta „Jak możesz odpowiedzieć lepiej?” (ścieżka samych
//   dobrych odpowiedzi nie ma wniosków – decyzja autora 14.11.2026)
//   [ Spróbuj ponownie ⟳ ] (błąd)  /  [ Następna strona › ] (sukces)
// Nagłówki, „Zapamiętaj”, „Dlaczego to działa?” i przycisk – wspólne
// elementy w stylu przewodnim (shared/). Powrót do wyniku: swipe w prawo.
// ─────────────────────────────────────────────────────────────

export function MessengerExplanation({
  header,
  turns,
  conclusion,
  verdict,
  onRetry,
  onNext,
}: {
  header: TextBlock;
  turns: MessengerTurn[];
  conclusion: MessengerConclusion;
  verdict: OutcomeVariant;
  onRetry: () => void;
  onNext: () => void;
}) {
  return (
    <View style={styles.screen}>
      <View style={styles.firstHeading}>
        <ResultHeading title={header.title} body={header.body} />
      </View>

      {turns.map((turn, i) => (
        <ExplanationCard key={`${turn.option.id}-${i}`} turn={turn} />
      ))}

      {verdict === 'failure' && (
        <>
          <ResultHeading title={conclusion.title} body={conclusion.body} />
          <BetterAnswerCard better={conclusion.better} />
        </>
      )}

      <View style={styles.action}>
        {verdict === 'success' ? (
          <CardButton label="Następna strona" icon="chevron" size="xl" onPress={onNext} />
        ) : (
          <CardButton label="Spróbuj ponownie" icon="retry" size="xl" onPress={onRetry} />
        )}
      </View>
    </View>
  );
}
