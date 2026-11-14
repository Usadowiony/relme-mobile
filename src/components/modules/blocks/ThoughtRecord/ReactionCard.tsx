import { View, Text } from 'react-native';
import CircleQuestionMark from 'lucide-react-native/icons/circle-question-mark';
import type { ThoughtRecordConclusion } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { DashedLine } from '../../../ui/DashedLine';
import { ConclusionCard } from '../../shared/ConclusionCard';
import { Callout } from '../../shared/Callout';
import { ReasonsList } from '../../shared/ReasonsList';
import { StepNumber } from '../steps';
import { styles } from './ReactionCard.styles';

// ─────────────────────────────────────────────────────────────
// Po błędnej analizie (Figma 1022:608):
// ┌──────────────────────────────────────────────┐
// │ (?) Jak powinna wyglądać reakcja?             │
// │ (1) Fakt – Wiadomość została odczytana.       │
// │  ┊                                            │
// │ (2) Emocja – …                                │
// │ Dlaczego to działa?  ✓ … ✓ …                  │
// │ [ widżet (opcjonalny) ]                       │
// └──────────────────────────────────────────────┘
// ─────────────────────────────────────────────────────────────

export function ReactionCard({ conclusion }: { conclusion: ThoughtRecordConclusion }) {
  const { reaction, reasons, remember } = conclusion;
  const steps = reaction.steps.filter((s) => s.title.trim() || s.text.trim());

  return (
    <ConclusionCard title={reaction.title} icon={CircleQuestionMark}>
      {steps.length > 0 && (
        <View style={styles.timeline}>
          {steps.map((step, i) => (
            <View key={i} style={styles.row}>
              {i < steps.length - 1 && <DashedLine color={colors.muted} style={styles.axis} />}
              <StepNumber number={i + 1} variant="plain" />
              <View style={styles.texts}>
                {!!step.title.trim() && <Text style={styles.stepTitle}>{step.title}</Text>}
                {!!step.text.trim() && <Text style={styles.stepText}>{step.text}</Text>}
              </View>
            </View>
          ))}
        </View>
      )}

      <ReasonsList title={reasons.title} points={reasons.points} />

      <Callout value={remember} />
    </ConclusionCard>
  );
}
