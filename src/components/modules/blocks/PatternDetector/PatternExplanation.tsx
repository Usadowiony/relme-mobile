import { useMemo } from 'react';
import { View, Text } from 'react-native';
import MessageCircleMore from 'lucide-react-native/icons/message-circle-more';
import Check from 'lucide-react-native/icons/check';
import type { ExercisePatternDetectorConfig, OutcomeVariant } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { RichText } from '../../../ui/RichText';
import { CardButton } from '../../shared/CardButton';
import { Callout } from '../../shared/Callout';
import { ReminderCard } from '../../shared/ReminderCard';
import { FlagPoints } from './FlagPoints';
import { PatternText } from './PatternText';
import { correctMarks, patternFragments, type PatternPiece } from './patternFlow';
import { styles, CHECK_SIZE, CHECK_STROKE } from './PatternExplanation.styles';

// ─────────────────────────────────────────────────────────────
// Podekran „Sprawdź wyjaśnienie” (Figma 1067:1254) – taki sam przy obu
// wynikach (decyzja autora 14.11.2026), różni się tylko przycisk:
//   Analiza wykrytych sygnałów + wstęp            ← config.result
//   karta: 💬 Przypomnijmy analizowaną wypowiedź
//          wypowiedź z prawidłowymi flagami
//          ─── WYJAŚNIENIE ───  punkty (FlagPoints)
//   karta: ✓ Czas na wnioski + treść              ← config.conclusion
//   ✨ Zapamiętaj (opcjonalnie)                     ← config.remember
//   [ Przejdź dalej › ] / [ Spróbuj ponownie ⟳ ]
// Powrót do wyniku: swipe w prawo (blok przejmuje „wstecz”).
// ─────────────────────────────────────────────────────────────

export function PatternExplanation({
  config,
  pieces,
  verdict,
  onRetry,
  onNext,
}: {
  config: ExercisePatternDetectorConfig;
  pieces: PatternPiece[];
  verdict: OutcomeVariant;
  onRetry: () => void;
  onNext: () => void;
}) {
  const marks = useMemo(() => correctMarks(patternFragments(pieces)), [pieces]);
  const flags = useMemo(() => [...config.flags].sort((a, b) => a.start - b.start), [config.flags]);
  const { result, conclusion, remember } = config;

  return (
    <View style={styles.screen}>
      {(!!result.title.trim() || !!result.body.trim()) && (
        <View style={styles.heading}>
          {!!result.title.trim() && (
            <Text style={styles.headingTitle} accessibilityRole="header">
              {result.title}
            </Text>
          )}
          {!!result.body.trim() && (
            <RichText text={result.body} style={styles.headingBody} strongStyle={styles.strong} />
          )}
        </View>
      )}

      <ReminderCard
        title="Przypomnijmy analizowaną wypowiedź"
        icon={MessageCircleMore}
        details={<FlagPoints text={config.text} flags={flags} />}
      >
        <View style={styles.statement}>
          <PatternText pieces={pieces} marks={marks} mode="reveal" />
        </View>
      </ReminderCard>

      {(!!conclusion.title.trim() || !!conclusion.body.trim()) && (
        <View style={styles.conclusion}>
          <View style={styles.conclusionHeader}>
            <View style={styles.conclusionBadge}>
              <Check size={CHECK_SIZE} color={colors.patternGreen} strokeWidth={CHECK_STROKE} absoluteStrokeWidth />
            </View>
            <Text style={styles.conclusionTitle} accessibilityRole="header">
              {conclusion.title}
            </Text>
          </View>
          {!!conclusion.body.trim() && (
            <RichText
              text={conclusion.body}
              style={styles.conclusionBody}
              strongStyle={styles.strong}
              containerStyle={styles.conclusionText}
            />
          )}
        </View>
      )}

      <Callout value={remember} />

      {verdict === 'success' ? (
        <CardButton label="Przejdź dalej" icon="chevron" size="xl" onPress={onNext} />
      ) : (
        <CardButton label="Spróbuj ponownie" icon="retry" size="xl" onPress={onRetry} />
      )}
    </View>
  );
}
