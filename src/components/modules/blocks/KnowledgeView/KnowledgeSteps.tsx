import { View, Text } from 'react-native';
import type { KnowledgeStep } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { DashedLine } from '../../../ui/DashedLine';
import { styles } from './KnowledgeSteps.styles';

// ─────────────────────────────────────────────────────────────
// Numerowana oś kroków:
//   (1) Tytuł kroku
//    ┊  Opis kroku (zwykły tekst, Enter = nowa linia)
//   (2) …
// ─────────────────────────────────────────────────────────────

export function KnowledgeSteps({ steps }: { steps: KnowledgeStep[] }) {
  const visible = steps.filter((s) => s.title.trim() || s.text.trim());

  return (
    <View style={styles.list}>
      {visible.map((step, i) => (
        <View key={step.id} style={styles.row}>
          {i < visible.length - 1 && <DashedLine color={colors.muted} style={styles.axis} />}
          <View style={styles.circle}>
            <Text style={styles.number}>{i + 1}</Text>
          </View>
          <View style={styles.texts}>
            {!!step.title.trim() && <Text style={styles.title}>{step.title}</Text>}
            {!!step.text.trim() && <Text style={styles.text}>{step.text.trim()}</Text>}
          </View>
        </View>
      ))}
    </View>
  );
}
