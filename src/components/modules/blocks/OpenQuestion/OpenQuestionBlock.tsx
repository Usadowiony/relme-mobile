import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, Text, View } from 'react-native';
import { colors } from '../../../../theme';
import { fetchOpenQuestion, saveOpenAnswer } from '../../../../api/openQuestionsApi';
import { useRozwojStore } from '../../../../store/rozwojStore';
import { isOpenTextValid, type OpenQuestionState } from '../../../../types/openQuestions.types';
import { successHaptic } from '../../../../utils/haptics';
import { ThenNowCompare } from '../../../rozwoj/ThenNowCompare';
import { useModuleScroll } from '../../ModuleSwipeArea';
import { CardButton } from '../../shared/CardButton';
import type { BlockProps } from '../types';
import { QuestionAnswer } from './QuestionAnswer';
import { styles } from './OpenQuestionBlock.styles';

// ─────────────────────────────────────────────────────────────
// „Pytanie dla Ciebie” (exercise-open-question)
//
// Pierwsza odpowiedź: pole + „Zapisz i dalej”. Do końca modułu można ją
// poprawić, potem jest schowana (powtórka pokazuje samo pytanie).
// Druga odpowiedź na to samo pytanie (w innym module): zaraz po zapisie
// ekran „wtedy i teraz” z polem „co się zmieniło” i przyciskiem „Później”
// (wtedy czeka w Moim zeszycie). Powtórka niczego nie zapisuje.
// ─────────────────────────────────────────────────────────────

const LOAD_ERROR = 'Nie udało się wczytać pytania.';
const SAVE_ERROR = 'Nie udało się zapisać. Sprawdź internet i spróbuj ponownie.';

type BlockState = {
  data: OpenQuestionState;
  /** Wpisywana odpowiedź. */
  answer: string;
  /** Wpisywane „co się zmieniło”. */
  change: string;
};

export function OpenQuestionBlock({
  moduleId,
  viewId,
  state,
  setState,
  complete,
  goNext,
  setFooter,
  isReplay,
  setUnsaved,
}: BlockProps<'exercise-open-question', BlockState>) {
  const scroll = useModuleScroll();
  const saveChange = useRozwojStore((s) => s.saveChange);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Nie trzeba już pisać (odpowiedź jest albo nie wolno jej dodać) → widok zaliczony.
  const accept = useCallback(
    (data: OpenQuestionState) => {
      setState({ data, answer: data.answer ?? '', change: '' });
      if (data.answered || !data.can_write) complete();
    },
    [setState, complete],
  );

  const load = useCallback(() => {
    fetchOpenQuestion(moduleId, viewId)
      .then((data) => {
        if (alive.current) accept(data);
      })
      .catch((e) => {
        console.warn('[OpenQuestion] Błąd pobierania pytania', e);
        if (!alive.current) return;
        setLoadError(true);
        // Powtórki nie blokujemy – tam i tak nic się nie zapisuje.
        if (isReplay) complete();
      });
  }, [moduleId, viewId, accept, isReplay, complete]);

  // Powrót przez „Wstecz” pokazuje zapamiętany stan (razem z wpisanym tekstem).
  const known = !!state;
  useEffect(() => {
    if (!known) load();
  }, [known, load]);

  const data = state?.data ?? null;
  const answer = state?.answer ?? '';
  const change = state?.change ?? '';
  const compare = data?.then_now ?? null;

  const writing = !!data && data.can_write && !isReplay && !compare;
  const filling = !!compare && compare.change_text === null && !isReplay;
  const savedAnswer = data?.answer ?? '';
  const answerDirty = writing && answer.trim() !== savedAnswer;
  const unsaved = (answerDirty && answer.trim() !== '') || (filling && change.trim() !== '');

  useEffect(() => {
    setUnsaved(unsaved);
  }, [unsaved, setUnsaved]);

  const submitAnswer = useCallback(async () => {
    Keyboard.dismiss();
    setError(null);
    setSaving(true);
    try {
      const next = await saveOpenAnswer(moduleId, viewId, answer);
      accept(next);
      if (next.then_now) {
        // Od teraz porównanie czeka na uzupełnienie (kropka na Rozwoju).
        useRozwojStore.getState().refreshShelf();
        if (alive.current) {
          successHaptic();
          scroll.scrollToTop(false);
        }
      } else if (alive.current) {
        goNext();
      }
    } catch (e) {
      console.warn('[OpenQuestion] Błąd zapisu odpowiedzi', e);
      if (alive.current) setError(SAVE_ERROR);
    } finally {
      if (alive.current) setSaving(false);
    }
  }, [moduleId, viewId, answer, accept, scroll, goNext]);

  const submitChange = useCallback(async () => {
    if (!data || !compare) return;
    Keyboard.dismiss();
    setError(null);
    setSaving(true);
    try {
      const saved = await saveChange(compare.question_id, change);
      setState({ data: { ...data, then_now: saved }, answer: data.answer ?? '', change: '' });
      if (alive.current) successHaptic();
    } catch (e) {
      console.warn('[OpenQuestion] Błąd zapisu zmiany', e);
      if (alive.current) setError(SAVE_ERROR);
    } finally {
      if (alive.current) setSaving(false);
    }
  }, [data, compare, change, saveChange, setState]);

  // „Później” porzuca wpisany tekst świadomie: porównanie uzupełnia się w Moim zeszycie.
  const later = useCallback(() => {
    Keyboard.dismiss();
    setUnsaved(false);
    goNext();
  }, [setUnsaved, goNext]);

  // Nic nowego do zapisania (także odpowiedź zapisana wcześniej) → zwykłe „Dalej”.
  const needsSave = writing && (answerDirty || !data?.answered);
  useEffect(() => {
    if (needsSave) {
      setFooter({
        primary: {
          label: saving ? 'Zapisuję…' : 'Zapisz i dalej',
          onPress: submitAnswer,
          disabled: saving || !isOpenTextValid(answer),
        },
      });
    } else if (filling) {
      setFooter({
        secondary: { label: 'Później', onPress: later, disabled: saving },
        primary: {
          label: saving ? 'Zapisuję…' : 'Zapisz w Moim zeszycie',
          onPress: submitChange,
          disabled: saving || !isOpenTextValid(change),
        },
      });
    } else {
      setFooter(null);
    }
  }, [needsSave, filling, saving, answer, change, submitAnswer, submitChange, later, setFooter]);

  if (!data) {
    return (
      <View style={styles.centered}>
        {loadError ? (
          <>
            <Text style={styles.infoText}>{LOAD_ERROR}</Text>
            <CardButton
              label="Spróbuj ponownie"
              variant="outline"
              icon="retry"
              onPress={() => {
                setLoadError(false);
                load();
              }}
            />
          </>
        ) : (
          <ActivityIndicator size="large" color={colors.pathBlue} />
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {compare ? (
        <>
          <ThenNowCompare
            item={compare}
            badge={filling ? 'Odblokowane: druga odpowiedź' : undefined}
            mode={filling ? 'edit' : compare.change_text !== null ? 'read' : 'none'}
            draft={change}
            onChangeDraft={(text) => setState({ data, answer, change: text })}
            saving={saving}
            error={error}
          />
          <Text style={styles.note}>
            {filling
              ? 'Pierwsza odpowiedź była ukryta. Pokazujemy ją dopiero po drugiej.'
              : compare.change_text !== null
                ? 'To porównanie jest zapisane w Moim zeszycie.'
                : 'Co się zmieniło, dopiszesz w Moim zeszycie.'}
          </Text>
        </>
      ) : (
        <QuestionAnswer
          data={data}
          writing={writing}
          answer={answer}
          onChangeAnswer={(text) => setState({ data, answer: text, change })}
          saving={saving}
          error={error}
        />
      )}
    </View>
  );
}
