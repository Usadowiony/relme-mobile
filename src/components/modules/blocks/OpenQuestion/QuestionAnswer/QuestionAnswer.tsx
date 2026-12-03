import { Text, View } from 'react-native';
import Lock from 'lucide-react-native/icons/lock';
import SquarePen from 'lucide-react-native/icons/square-pen';
import { colors } from '../../../../../theme';
import { LongTextField } from '../../../../ui/LongTextField';
import { OPEN_TEXT_MAX, type OpenQuestionState } from '../../../../../types/openQuestions.types';
import { styles, LABEL_ICON, LABEL_STROKE, LOCK_ICON, LOCK_STROKE } from './QuestionAnswer.styles';

/** Napis w ramce z kłódką: co się dzieje z odpowiedzią. */
function lockText(data: OpenQuestionState, writing: boolean): string {
  if (writing) {
    const privacy = 'Tylko Ty to widzisz.';
    const later = data.comes_back
      ? ' Odpowiedź schowamy. Za kilka rozdziałów zapytamy jeszcze raz i porównasz, co się zmieniło.'
      : '';
    return privacy + later + (data.answered ? ' Możesz ją poprawić do końca modułu.' : '');
  }
  if (!data.answered) return 'Na to pytanie masz już dwie odpowiedzi. Znajdziesz je w Moim zeszycie.';
  return data.comes_back
    ? 'Twoja odpowiedź jest schowana. Zobaczysz ją, gdy odpowiesz na to pytanie drugi raz.'
    : 'Twoja odpowiedź jest schowana.';
}

/** Pytanie z polem na odpowiedź albo (gdy nie można pisać) z informacją, że jest schowana. */
export function QuestionAnswer({
  data,
  writing,
  answer,
  onChangeAnswer,
  saving,
  error,
}: {
  data: OpenQuestionState;
  writing: boolean;
  answer: string;
  onChangeAnswer: (text: string) => void;
  saving: boolean;
  error: string | null;
}) {
  return (
    <View style={styles.root}>
      <View style={styles.labelRow}>
        <SquarePen size={LABEL_ICON} color={colors.openCoral} strokeWidth={LABEL_STROKE} />
        <Text style={styles.label}>Pytanie dla Ciebie</Text>
      </View>
      <Text style={styles.question}>{data.question}</Text>

      {writing && (
        <>
          <Text style={styles.hint}>Nie ma złych odpowiedzi. Napisz szczerze, jak jest dziś.</Text>
          <LongTextField
            value={answer}
            onChangeText={onChangeAnswer}
            maxLength={OPEN_TEXT_MAX}
            placeholder="Twoja odpowiedź…"
            disabled={saving}
            accessibilityLabel="Twoja odpowiedź"
          />
        </>
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.info}>
        <View style={styles.lock}>
          <Lock size={LOCK_ICON} color={colors.pathBlue} strokeWidth={LOCK_STROKE} />
        </View>
        <Text style={styles.infoText}>{lockText(data, writing)}</Text>
      </View>
    </View>
  );
}
