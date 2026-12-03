import { Text, View } from 'react-native';
import PencilLine from 'lucide-react-native/icons/pencil-line';
import { colors } from '../../../theme';
import { LongTextField } from '../../ui/LongTextField';
import { OPEN_TEXT_MAX, type ThenNow, type ThenNowAnswer } from '../../../types/openQuestions.types';
import { shortDate } from '../../../utils/shortDate';
import { styles, PEN_SIZE, PEN_STROKE } from './ThenNowCompare.styles';

// ┌───────────────────────────────┐
// │ (Odblokowane: druga odpowiedź)│
// │ Pytanie…                      │
// │ ┌ ─ WTEDY · MODUŁ „…” ─ ─ ─ ┐ │  ← wyblakła, lekko przekrzywiona
// │ ┌── TERAZ · MODUŁ „…” ──────┐ │
// │ ✎ Co się zmieniło? Twoimi słowami
// │ [ pole albo zapisany tekst  ] │
// └───────────────────────────────┘
// Wspólne dla modułu (zaraz po drugiej odpowiedzi) i Mojego zeszytu.
// Przyciski ma ekran, który to pokazuje.

function answerLabel(when: string, answer: ThenNowAnswer): string {
  return [when, `moduł „${answer.module_title}”`, shortDate(answer.at)].filter(Boolean).join(' · ');
}

export function ThenNowCompare({
  item,
  badge,
  mode,
  draft,
  onChangeDraft,
  saving = false,
  error = null,
}: {
  item: ThenNow;
  /** Plakietka nad pytaniem (np. „Odblokowane: druga odpowiedź”). */
  badge?: string;
  /** edit = pole do pisania; read = zapisany tekst; none = bez „co się zmieniło”. */
  mode: 'edit' | 'read' | 'none';
  draft?: string;
  onChangeDraft?: (text: string) => void;
  saving?: boolean;
  error?: string | null;
}) {
  return (
    <View style={styles.root}>
      {badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
      <Text style={styles.question}>{item.question}</Text>

      <View style={[styles.card, styles.thenCard]}>
        <Text style={[styles.label, styles.thenLabel]}>{answerLabel('Wtedy', item.then)}</Text>
        <Text style={[styles.answer, styles.thenAnswer]}>{item.then.answer}</Text>
      </View>
      <View style={[styles.card, styles.nowCard]}>
        <Text style={[styles.label, styles.nowLabel]}>{answerLabel('Teraz', item.now)}</Text>
        <Text style={styles.answer}>{item.now.answer}</Text>
      </View>

      {mode !== 'none' && (
        <>
          <View style={styles.changeRow}>
            <View style={styles.pen}>
              <PencilLine size={PEN_SIZE} color={colors.white} strokeWidth={PEN_STROKE} />
            </View>
            <Text style={styles.changeTitle}>Co się zmieniło? Twoimi słowami</Text>
          </View>
          <LongTextField
            value={mode === 'read' ? (item.change_text ?? '') : (draft ?? '')}
            onChangeText={onChangeDraft}
            maxLength={OPEN_TEXT_MAX}
            tone="coral"
            label={mode === 'read' ? 'Twoje słowa' : 'Zapisz, żeby zapamiętać'}
            placeholder="Nie musi być duża zmiana. Napisz, co widzisz."
            readOnly={mode === 'read'}
            disabled={saving}
            accessibilityLabel="Co się zmieniło"
          />
        </>
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
