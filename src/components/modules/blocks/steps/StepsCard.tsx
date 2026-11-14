import { Fragment, type ReactNode } from 'react';
import { View, Text } from 'react-native';
import type { ChoiceStep } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { DashedLine } from '../../../ui/DashedLine';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { StepNumber } from './StepNumber';
import { StepSelect } from './StepSelect';
import { pickedOption, stepStatuses, type StepPicks } from './stepsFlow';
import { styles } from './StepsCard.styles';

// ─────────────────────────────────────────────────────────────
// Karta kroków na ekranie ćwiczenia (Figma 953:918):
// ┌──────────────────────────────────────────────┐
// │ (1) KROK 1: Zidentyfikuj główną emocję        │
// │  ┊  Wybierz emocję, którą teraz czujesz.      │
// │  ┊  [ Lęk / Poczucie odrzucenia          ✓ ]  │
// │──────────────────────────────────────────────│
// │ (2) KROK 2: …            [ Wybierz z listy ⌄ ]│
// │──────────────────────────────────────────────│
// │ (🔒) KROK 3: …  (zablokowany do wyboru w 2)   │
// │──────────────────────────────────────────────│
// │ [ Sprawdź odpowiedzi › ]  / wynik + przyciski │  ← footer
// └──────────────────────────────────────────────┘
// Przerywana oś łączy kółka kroków: turkusowa za krokiem z wyborem.
// ─────────────────────────────────────────────────────────────

export function StepsCard({
  steps,
  picks,
  checked,
  openStepId,
  onToggle,
  onPick,
  footer,
}: {
  steps: ChoiceStep[];
  picks: StepPicks;
  /** Odpowiedzi sprawdzone – wybory zablokowane i zabarwione. */
  checked: boolean;
  openStepId: string | null;
  onToggle: (stepId: string) => void;
  onPick: (stepId: string, optionId: string) => void;
  footer: ReactNode;
}) {
  const statuses = stepStatuses(steps, picks);

  return (
    <ExerciseCard style={styles.card}>
      {steps.map((step, i) => {
        const status = statuses[i];
        const isLast = i === steps.length - 1;
        return (
          <Fragment key={step.id}>
            <View style={styles.step}>
              <DashedLine
                color={status === 'done' ? colors.stepLineDone : colors.stepLine}
                style={[styles.axis, isLast && styles.axisLast]}
              />
              <StepNumber number={i + 1} variant={status} />
              <View style={styles.body}>
                <View style={styles.texts}>
                  <Text style={styles.title}>{`KROK ${i + 1}: ${step.title}`}</Text>
                  {!!step.subtitle.trim() && <Text style={styles.subtitle}>{step.subtitle}</Text>}
                </View>
                <StepSelect
                  options={step.options}
                  picked={pickedOption(step, picks)}
                  open={openStepId === step.id}
                  disabled={checked || status === 'locked'}
                  checked={checked}
                  onToggle={() => onToggle(step.id)}
                  onPick={(optionId) => onPick(step.id, optionId)}
                />
              </View>
            </View>
            <View style={styles.separator}>
              <View style={styles.separatorLine} />
            </View>
          </Fragment>
        );
      })}

      {footer}
    </ExerciseCard>
  );
}
