import { Text, View } from 'react-native';
import { GROWTH_STAGES, STAGE_NAMES } from '../../../types/rozwoj.types';
import { plural } from '../../../utils/plural';
import { Cherry } from '../Cherry';
import { styles, THUMB_PLANT } from './StageCard.styles';

type Props = {
  stage: number;
  /** Ile modułów do następnego etapu; null = brak (ostatni etap albo brak ścieżki). */
  nextStageIn: number | null;
};

/** „Etap X z 9”, nazwa etapu, ile do następnego i pasek 9 miniatur. Nieklikalna. */
export function StageCard({ stage, nextStageIn }: Props) {
  const chip =
    stage >= GROWTH_STAGES
      ? 'ostatni etap'
      : nextStageIn != null
        ? `kolejny etap za ${nextStageIn} ${plural(nextStageIn, 'moduł', 'moduły', 'modułów')}`
        : null;

  return (
    <View style={styles.card} accessible accessibilityLabel={`Etap ${stage} z ${GROWTH_STAGES}: ${STAGE_NAMES[stage - 1]}. ${chip ?? ''}`}>
      <View style={styles.top}>
        <View style={styles.heading}>
          <Text style={styles.label}>
            Etap {stage} z {GROWTH_STAGES}
          </Text>
          <Text style={styles.name} numberOfLines={1}>
            {STAGE_NAMES[stage - 1]}
          </Text>
        </View>
        {chip && (
          <View style={styles.chip}>
            <Text style={styles.chipText}>{chip}</Text>
          </View>
        )}
      </View>

      <View style={styles.thumbs}>
        {Array.from({ length: GROWTH_STAGES }, (_, i) => {
          const s = i + 1;
          const current = s === stage;
          const future = s > stage;
          return (
            <View key={s} style={[styles.thumb, current && styles.thumbCurrent, future && styles.thumbFuture]}>
              <Cherry stage={s} width={THUMB_PLANT} face={false} tone={future ? 'muted' : 'color'} />
            </View>
          );
        })}
      </View>
    </View>
  );
}
