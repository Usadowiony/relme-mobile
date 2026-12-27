import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { useLocalSearchParams, usePreventRemove, useRouter, type Href } from 'expo-router';
import { useKeyboardReveal } from '../../../../../../hooks/useKeyboardReveal';
import { useNoteEditor } from '../../../../../../hooks/useNoteEditor';
import { useDiaryStore } from '../../../../../../store/diaryStore';
import { useRozwojStore } from '../../../../../../store/rozwojStore';
import { AttachSheet } from '../../../../../../components/rozwoj/AttachSheet';
import { FlatButton } from '../../../../../../components/rozwoj/FlatButton';
import { NoteAttachments } from '../../../../../../components/rozwoj/NoteAttachments';
import { NoteFields } from '../../../../../../components/rozwoj/NoteFields';
import { NoteHeader } from '../../../../../../components/rozwoj/NoteHeader';
import { NoteToolbar } from '../../../../../../components/rozwoj/NoteToolbar';
import { ConfirmDialog } from '../../../../../../components/ui/ConfirmDialog';
import { Toast, type ToastContent } from '../../../../../../components/ui/Toast';
import { NOTE_ITEMS_MAX, type Clipping, type NoteItem } from '../../../../../../types/diary.types';
import type { ThenNow } from '../../../../../../types/openQuestions.types';
import { shortDate } from '../../../../../../utils/shortDate';
import { colors } from '../../../../../../theme';
import { styles } from '../../../../../../styles/screens/note.styles';

// ─────────────────────────────────────────────────────────────
// Notatka (M2–M4): czytanie i edycja na jednym ekranie. Nowa notatka
// ma id nadane na telefonie i parametr `nowa=1`. Wyjście z niezapisanymi
// zmianami pyta „Zapisać zmiany?” (też przesunięcie palcem, „wstecz”
// Androida i ponowny tap w zakładkę Rozwój).
// ─────────────────────────────────────────────────────────────

export default function NoteScreen() {
  const { noteId, nowa } = useLocalSearchParams<{ noteId: string; nowa?: string }>();
  const router = useRouter();
  const known = useDiaryStore((s) => s.notes !== null && s.clippings !== null);
  const thenNowKnown = useRozwojStore((s) => s.thenNow !== null);
  const [loadError, setLoadError] = useState(false);

  // Zwykle dane są już z listy; bezpośrednie wejście pobiera je samo.
  const ready = known && thenNowKnown;
  useEffect(() => {
    if (ready || loadError) return;
    Promise.all([useDiaryStore.getState().load(), useRozwojStore.getState().loadThenNow()]).catch((e) => {
      console.warn('[Notatka] Błąd pobierania', e);
      setLoadError(true);
    });
  }, [ready, loadError]);

  if (ready) return <NoteContent key={noteId} noteId={noteId} isNew={nowa === '1'} />;

  return (
    <View style={styles.root}>
      <NoteHeader onBack={() => router.back()} />
      <View style={styles.centered}>
        {loadError ? (
          <>
            <Text style={styles.infoText}>Nie udało się wczytać notatki.</Text>
            <FlatButton label="Spróbuj ponownie" tone="white" onPress={() => setLoadError(false)} />
          </>
        ) : (
          <ActivityIndicator size="large" color={colors.pathBlue} />
        )}
      </View>
    </View>
  );
}

function NoteContent({ noteId, isNew }: { noteId: string; isNew: boolean }) {
  const router = useRouter();
  // Punkt wyjścia z chwili otwarcia: zapisana notatka i ewentualny szkic.
  const [opened] = useState(() => {
    const { notes, draft } = useDiaryStore.getState();
    return {
      note: notes?.find((n) => n.id === noteId) ?? null,
      draft: draft?.noteId === noteId ? draft : null,
    };
  });
  const setDraft = useDiaryStore((s) => s.setDraft);
  useEffect(() => setDraft(null), [setDraft]);

  const clippings = useDiaryStore((s) => s.clippings) ?? [];
  const thenNow = useRozwojStore((s) => s.thenNow) ?? [];
  const removeNote = useDiaryStore((s) => s.removeNote);
  const note = useNoteEditor(noteId, opened.note, opened.draft);

  const [picker, setPicker] = useState<NoteItem['type'] | null>(null);
  const [toast, setToast] = useState<ToastContent | null>(null);
  /** Wstrzymane wyjście z ekranu (czeka na odpowiedź w oknie). */
  const [blockedLeave, setBlockedLeave] = useState<(() => void) | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(false);

  const scrollRef = useRef<ScrollViewInstance>(null);
  const caretAtEnd = useRef(true);
  const keyboardReveal = useKeyboardReveal(scrollRef, caretAtEnd);
  const hideToast = useCallback(() => setToast(null), []);
  const closePicker = useCallback(() => setPicker(null), []);

  usePreventRemove(note.dirty || note.saving, ({ repeat }) => {
    if (note.saving) return;
    Keyboard.dismiss();
    setBlockedLeave(() => repeat);
  });

  if (!opened.note && !opened.draft && !isNew) {
    return (
      <View style={styles.root}>
        <NoteHeader onBack={() => router.back()} />
        <View style={styles.centered}>
          <Text style={styles.infoText}>Tej notatki nie ma już w Twoim zeszycie.</Text>
        </View>
      </View>
    );
  }

  const save = () => {
    Keyboard.dismiss();
    setToast(null);
    note.save();
  };

  const saveAndLeave = async () => {
    const leave = blockedLeave;
    setBlockedLeave(null);
    if (await note.save()) leave?.();
  };

  const discardAndLeave = () => {
    setBlockedLeave(null);
    note.discard();
    blockedLeave?.();
  };

  const remove = async () => {
    setConfirmDelete(false);
    setDeleteError(false);
    setDeleting(true);
    try {
      await removeNote(noteId);
      router.back();
    } catch (e) {
      console.warn('[Notatka] Błąd usuwania', e);
      setDeleteError(true);
      setDeleting(false);
    }
  };

  const openPicker = (type: NoteItem['type']) => {
    Keyboard.dismiss();
    if (note.items.length >= NOTE_ITEMS_MAX) {
      setToast({ text: `Do notatki można dołączyć najwyżej ${NOTE_ITEMS_MAX} rzeczy.` });
      return;
    }
    setPicker(type);
  };

  const detach = (item: NoteItem) => {
    const index = note.items.findIndex((i) => i.type === item.type && i.id === item.id);
    note.removeItem(item);
    setToast({
      text: item.type === 'clipping' ? 'Usunięto wycinek z notatki' : 'Usunięto porównanie z notatki',
      action: { label: 'Cofnij', onPress: () => note.restoreItem(item, index) },
    });
  };

  const openSource = ({ page }: Clipping) => {
    if (page) router.push(`/rozwoj/${page.notebook_id}/${page.no}?z=1` as Href);
  };
  const openThenNow = (item: ThenNow) => router.push(`/rozwoj/moj-zeszyt/${item.question_id}` as Href);

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.root}>
      <NoteHeader onBack={() => router.back()}>
        {note.editing ? (
          <FlatButton
            label={note.saving ? 'Zapisuję…' : 'Zapisz'}
            tone="teal"
            size="sm"
            onPress={save}
            disabled={note.saving || !note.filled || !note.dirty}
          />
        ) : (
          <FlatButton label="Edytuj" tone="tealOutline" size="sm" onPress={note.startEditing} disabled={deleting} />
        )}
      </NoteHeader>

      <View style={styles.body}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          scrollEventThrottle={16}
          {...keyboardReveal}
        >
          {note.error ? <Text style={styles.error}>{note.error}</Text> : null}
          {!note.editing && note.base ? (
            <Text style={styles.date}>Zmieniono {shortDate(note.base.updated_at)}</Text>
          ) : null}

          <NoteFields
            editable={note.editing}
            disabled={note.saving}
            autoFocusTitle={isNew && !opened.note && !opened.draft}
            title={note.title}
            body={note.body}
            onChangeTitle={note.setTitle}
            onChangeBody={note.setBody}
            caretAtEndRef={caretAtEnd}
          />

          <NoteAttachments
            items={note.items}
            clippings={clippings}
            thenNow={thenNow}
            onRemove={note.editing && !note.saving ? detach : undefined}
            onOpenSource={openSource}
            onOpenThenNow={openThenNow}
          />

          {note.editing ? null : (
            <View style={styles.deleteBox}>
              {deleteError ? (
                <Text style={styles.error}>Nie udało się usunąć. Sprawdź internet i spróbuj ponownie.</Text>
              ) : null}
              <Pressable
                onPress={() => setConfirmDelete(true)}
                disabled={deleting}
                hitSlop={8}
                accessibilityRole="button"
              >
                <Text style={styles.delete}>{deleting ? 'Usuwam…' : 'Usuń notatkę'}</Text>
              </Pressable>
            </View>
          )}
        </ScrollView>
        <Toast toast={toast} onHide={hideToast} />
      </View>

      {note.editing ? (
        <NoteToolbar
          disabled={note.saving}
          onAddClipping={() => openPicker('clipping')}
          onAddThenNow={() => openPicker('then_now')}
        />
      ) : null}

      {picker ? (
        <AttachSheet
          type={picker}
          attached={note.items}
          clippings={clippings}
          thenNow={thenNow}
          onPick={note.addItem}
          onClosed={closePicker}
        />
      ) : null}

      {note.filled ? (
        <ConfirmDialog
          visible={blockedLeave !== null}
          title="Zapisać zmiany?"
          message="Ta notatka ma niezapisane zmiany."
          cancelLabel="Odrzuć"
          confirmLabel="Zapisz"
          onCancel={discardAndLeave}
          onConfirm={saveAndLeave}
          dismissLabel="Wróć do pisania"
          onDismiss={() => setBlockedLeave(null)}
        />
      ) : (
        <ConfirmDialog
          visible={blockedLeave !== null}
          title="Wyjść bez zapisywania?"
          message="Notatka bez tytułu i tekstu nie zapisze się."
          cancelLabel="Zostań"
          confirmLabel="Odrzuć"
          onCancel={() => setBlockedLeave(null)}
          onConfirm={discardAndLeave}
        />
      )}

      <ConfirmDialog
        visible={confirmDelete}
        title="Usunąć notatkę?"
        message="Tego nie da się cofnąć. Wycinki i porównania zostaną w Twoim zeszycie."
        cancelLabel="Zostaw"
        confirmLabel="Usuń"
        onCancel={() => setConfirmDelete(false)}
        onConfirm={remove}
      />
    </KeyboardAvoidingView>
  );
}
