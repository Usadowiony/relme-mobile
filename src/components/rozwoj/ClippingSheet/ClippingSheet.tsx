import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useDiaryStore } from '../../../store/diaryStore';
import { COMMENT_MAX, type Clipping } from '../../../types/diary.types';
import { notesWithClipping } from '../../../utils/diary';
import { successHaptic } from '../../../utils/haptics';
import { plural } from '../../../utils/plural';
import { BottomSheet } from '../../ui/BottomSheet';
import { LongTextField } from '../../ui/LongTextField';
import { ClippingCard } from '../ClippingCard';
import { FlatButton } from '../FlatButton';
import { styles } from './ClippingSheet.styles';

/** Nowe zdanie ze strony albo wycinek, który już jest w Moim zeszycie. */
export type ClippingTarget =
  | {
      kind: 'new';
      pageId: string;
      pageNo: number;
      notebookId: string;
      notebookName: string;
      colorKey: string;
      fragment: string;
    }
  | { kind: 'saved'; clipping: Clipping };

const SAVE_ERROR = 'Nie udało się zapisać. Sprawdź internet i spróbuj ponownie.';
const DELETE_ERROR = 'Nie udało się usunąć. Sprawdź internet i spróbuj ponownie.';

/**
 * Arkusz wycinka. Nowe zdanie: podgląd, opcjonalny podpis, zapis.
 * Zapisany wycinek: zmiana podpisu, otwarcie strony (`onOpenSource`)
 * i usunięcie (z pytaniem i informacją, w ilu notatkach jest).
 */
export function ClippingSheet({
  target,
  onClosed,
  onDone,
  onOpenSource,
}: {
  target: ClippingTarget;
  onClosed: () => void;
  /** Komunikat po udanej akcji (arkusz sam się zamyka). */
  onDone: (message: string) => void;
  onOpenSource?: (clipping: Clipping) => void;
}) {
  const addClipping = useDiaryStore((s) => s.addClipping);
  const setComment = useDiaryStore((s) => s.setComment);
  const removeClipping = useDiaryStore((s) => s.removeClipping);
  const notes = useDiaryStore((s) => s.notes);

  const saved = target.kind === 'saved' ? target.clipping : null;
  const savedComment = saved?.comment ?? '';
  const [comment, setCommentText] = useState(savedComment);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<unknown>, failure: string, done: string, close: () => void) => {
    setError(null);
    setBusy(true);
    try {
      await action();
      successHaptic();
      onDone(done);
      close();
    } catch (e) {
      console.warn('[Wycinek] Błąd zapisu', e);
      setError(failure);
      setBusy(false);
    }
  };

  const save = (close: () => void) =>
    target.kind === 'new'
      ? run(() => addClipping(target.pageId, target.fragment, comment), SAVE_ERROR, 'Zapisano w Moim zeszycie', close)
      : run(() => setComment(target.clipping.id, comment), SAVE_ERROR, 'Zapisano podpis', close);

  const preview =
    target.kind === 'new'
      ? {
          fragment: target.fragment,
          comment: null,
          notebook_name: target.notebookName,
          color_key: target.colorKey,
          page: { notebook_id: target.notebookId, no: target.pageNo },
        }
      : { ...target.clipping, comment: null };

  const inNotes = saved ? notesWithClipping(notes, saved.id) : 0;
  const title = confirming ? 'Usunąć ten wycinek?' : saved ? 'Twój wycinek' : 'Zapisz wycinek';

  return (
    <BottomSheet onClosed={onClosed}>
      {(close) => (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          bounces={false}
        >
          <Text style={styles.title}>{title}</Text>
          <ClippingCard
            clipping={preview}
            onOpenSource={
              saved?.page && onOpenSource && !confirming
                ? () => {
                    close();
                    onOpenSource(saved);
                  }
                : undefined
            }
          />

          {saved && confirming ? (
            <>
              <Text style={styles.info}>
                {inNotes > 0
                  ? `Jest w ${inNotes} ${plural(inNotes, 'notatce', 'notatkach', 'notatkach')} i zniknie też stamtąd. Tego nie da się cofnąć.`
                  : 'Zniknie z Mojego zeszytu razem z podpisem. Tego nie da się cofnąć.'}
              </Text>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <View style={styles.buttons}>
                <FlatButton
                  label={busy ? 'Usuwam…' : 'Usuń wycinek'}
                  onPress={() => run(() => removeClipping(saved.id), DELETE_ERROR, 'Usunięto wycinek', close)}
                  disabled={busy}
                />
                <FlatButton
                  label="Zostaw"
                  tone="white"
                  onPress={() => {
                    setError(null);
                    setConfirming(false);
                  }}
                  disabled={busy}
                />
              </View>
            </>
          ) : (
            <>
              <LongTextField
                value={comment}
                onChangeText={setCommentText}
                maxLength={COMMENT_MAX}
                placeholder="Twój podpis (opcjonalnie)…"
                compact
                disabled={busy}
                accessibilityLabel="Twój podpis"
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <View style={styles.buttons}>
                <FlatButton
                  label={busy ? 'Zapisuję…' : saved ? 'Zapisz podpis' : 'Zapisz w Moim zeszycie'}
                  onPress={() => save(close)}
                  disabled={busy || (!!saved && comment.trim() === savedComment)}
                />
                {saved ? (
                  <Pressable onPress={() => setConfirming(true)} disabled={busy} hitSlop={8} accessibilityRole="button">
                    <Text style={styles.delete}>Usuń wycinek</Text>
                  </Pressable>
                ) : null}
              </View>
            </>
          )}
        </ScrollView>
      )}
    </BottomSheet>
  );
}
