import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useFocusEffect, useRouter, type Href } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import SquarePen from 'lucide-react-native/icons/square-pen';
import { useAuthStore } from '../../../../../store/authStore';
import { useDiaryStore } from '../../../../../store/diaryStore';
import { useRozwojStore } from '../../../../../store/rozwojStore';
import { ClippingCard } from '../../../../../components/rozwoj/ClippingCard';
import { ClippingSheet } from '../../../../../components/rozwoj/ClippingSheet';
import { FlatButton } from '../../../../../components/rozwoj/FlatButton';
import { NoteCard } from '../../../../../components/rozwoj/NoteCard';
import { HeaderCircleButton, HeaderTitle, NotebookHeader } from '../../../../../components/rozwoj/NotebookHeader';
import { PaperBackground } from '../../../../../components/rozwoj/PaperBackground';
import { ShortList } from '../../../../../components/rozwoj/ShortList';
import { ThenNowCard } from '../../../../../components/rozwoj/ThenNowCard';
import { ConfirmDialog } from '../../../../../components/ui/ConfirmDialog';
import { Toast, type ToastContent } from '../../../../../components/ui/Toast';
import type { Clipping, Note, NoteDraft } from '../../../../../types/diary.types';
import type { ThenNow } from '../../../../../types/openQuestions.types';
import { diaryCounts } from '../../../../../utils/diary';
import { clearNoteDraft, readNoteDraft } from '../../../../../utils/noteDraft';
import { uuid } from '../../../../../utils/uuid';
import { colors } from '../../../../../theme';
import { styles } from '../../../../../styles/screens/myNotebook.styles';

// ─────────────────────────────────────────────────────────────
// „Mój zeszyt” (M1): porównania do uzupełnienia, notatki, wycinki
// (z podpisem i bez) i gotowe porównania. Listy pokazują 3 najnowsze.
// Niezapisana notatka z poprzedniego razu → „Dokończyć notatkę?”.
// ─────────────────────────────────────────────────────────────

/** Tyle znaków niezapisanej notatki pokazuje okno „Dokończyć notatkę?”. */
const PREVIEW = 60;

function draftMessage(draft: NoteDraft): string {
  const text = (draft.title.trim() || draft.body.trim()).replace(/\s+/g, ' ');
  if (!text) return 'Masz niezapisaną notatkę.';
  return `Masz niezapisaną notatkę: „${text.length > PREVIEW ? `${text.slice(0, PREVIEW).trimEnd()}…` : text}”`;
}

export default function MyNotebookScreen() {
  const router = useRouter();
  const userId = useAuthStore((s) => s.user?.id ?? null);
  const thenNow = useRozwojStore((s) => s.thenNow);
  const loadThenNow = useRozwojStore((s) => s.loadThenNow);
  const notes = useDiaryStore((s) => s.notes);
  const clippings = useDiaryStore((s) => s.clippings);
  const loadDiary = useDiaryStore((s) => s.load);
  const setDraft = useDiaryStore((s) => s.setDraft);

  const [error, setError] = useState(false);
  const [sheet, setSheet] = useState<Clipping | null>(null);
  const [toast, setToast] = useState<ToastContent | null>(null);
  /** Niezapisana notatka z telefonu (czeka na odpowiedź w oknie). */
  const [unfinished, setUnfinished] = useState<NoteDraft | null>(null);
  const hideToast = useCallback(() => setToast(null), []);
  const closeSheet = useCallback(() => setSheet(null), []);

  const load = useCallback(() => {
    Promise.all([loadThenNow(), loadDiary()])
      .then(() => setError(false))
      .catch((e) => {
        console.warn('[Mój zeszyt] Błąd pobierania', e);
        setError(true);
      });
  }, [loadThenNow, loadDiary]);

  useFocusEffect(load);

  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      let active = true;
      readNoteDraft(userId).then((draft) => {
        if (active) setUnfinished(draft);
      });
      return () => {
        active = false;
        setUnfinished(null);
      };
    }, [userId]),
  );

  const openNote = (id: string, isNew = false) =>
    router.push(`/rozwoj/moj-zeszyt/notatka/${id}${isNew ? '?nowa=1' : ''}` as Href);
  const openThenNow = (item: ThenNow) => router.push(`/rozwoj/moj-zeszyt/${item.question_id}` as Href);
  const openSource = ({ page }: Clipping) => {
    if (page) router.push(`/rozwoj/${page.notebook_id}/${page.no}?z=1` as Href);
  };

  const finishDraft = () => {
    if (!unfinished) return;
    setUnfinished(null);
    setDraft(unfinished);
    openNote(unfinished.noteId, true);
  };
  const discardDraft = () => {
    setUnfinished(null);
    if (userId) clearNoteDraft(userId);
  };
  /** „Wstecz” Androida: nic nie wyrzuca, pytanie wróci przy następnym wejściu. */
  const postponeDraft = () => {
    setUnfinished(null);
    router.back();
  };

  const ready = thenNow !== null && notes !== null && clippings !== null;
  const pending = thenNow?.filter((t) => t.change_text === null) ?? [];
  const done = thenNow?.filter((t) => t.change_text !== null) ?? [];
  const signed = clippings?.filter((c) => c.comment) ?? [];
  const unsigned = clippings?.filter((c) => !c.comment) ?? [];
  const isEmpty = ready && thenNow.length + notes.length + clippings.length === 0;

  const renderThenNow = (item: ThenNow) => (
    <ThenNowCard key={item.question_id} item={item} onOpen={() => openThenNow(item)} />
  );
  const renderNote = (item: Note) => <NoteCard key={item.id} note={item} onPress={() => openNote(item.id)} />;
  const renderClipping = (item: Clipping) => (
    <ClippingCard key={item.id} clipping={item} onPress={() => setSheet(item)} addLabel="+ dodaj podpis" />
  );

  return (
    <View style={styles.root}>
      <NotebookHeader
        color={colors.myNotebookCover}
        edge={colors.myNotebookSpine}
        band={colors.myNotebookBand}
        spine
      >
        <HeaderCircleButton onPress={() => router.back()} label="Wróć do Rozwoju">
          <ChevronLeft size={22} color={colors.white} strokeWidth={3} />
        </HeaderCircleButton>
        <HeaderTitle
          title="Mój zeszyt"
          subtitle={ready ? diaryCounts(notes.length, clippings.length, thenNow.length) : null}
        />
      </NotebookHeader>

      <View style={styles.body}>
        <PaperBackground />

        {!ready ? (
          <View style={styles.centered}>
            {error ? (
              <>
                <Text style={styles.infoText}>Nie udało się otworzyć zeszytu.</Text>
                <FlatButton label="Spróbuj ponownie" tone="white" onPress={load} />
              </>
            ) : (
              <ActivityIndicator size="large" color={colors.myNotebookCover} />
            )}
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.content}>
            {pending.length > 0 ? (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Czeka na Ciebie · {pending.length}</Text>
                <ShortList items={pending} renderItem={renderThenNow} />
              </View>
            ) : null}

            <View style={styles.section}>
              <Text style={styles.sectionLabel}>{notes.length > 0 ? `Notatki · ${notes.length}` : 'Notatki'}</Text>
              <View style={styles.newNote}>
                <FlatButton
                  label="Nowa notatka"
                  tone="teal"
                  icon={<SquarePen size={20} color={colors.white} strokeWidth={2.6} />}
                  onPress={() => openNote(uuid(), true)}
                />
              </View>
              <ShortList items={notes} renderItem={renderNote} />
            </View>

            {isEmpty ? (
              <Text style={styles.emptyText}>Tu pojawią się Twoje notatki, wycinki i porównania.</Text>
            ) : null}

            {clippings.length > 0 ? (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Wycinki · {clippings.length}</Text>
                {signed.length > 0 ? (
                  <View style={styles.group}>
                    <Text style={styles.groupLabel}>Z Twoim podpisem</Text>
                    <ShortList items={signed} renderItem={renderClipping} />
                  </View>
                ) : null}
                {unsigned.length > 0 ? (
                  <View style={styles.group}>
                    <Text style={styles.groupLabel}>Bez podpisu</Text>
                    <ShortList items={unsigned} renderItem={renderClipping} />
                  </View>
                ) : null}
              </View>
            ) : null}

            {done.length > 0 ? (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Wtedy i teraz · {done.length}</Text>
                <ShortList items={done} renderItem={renderThenNow} />
              </View>
            ) : null}

            <Text style={styles.footnote}>Tylko Ty to widzisz.</Text>
          </ScrollView>
        )}
        <Toast toast={toast} onHide={hideToast} />
      </View>

      {sheet ? (
        <ClippingSheet
          key={sheet.id}
          target={{ kind: 'saved', clipping: sheet }}
          onClosed={closeSheet}
          onDone={(text) => setToast({ text })}
          onOpenSource={openSource}
        />
      ) : null}

      <ConfirmDialog
        visible={ready && unfinished !== null}
        title="Dokończyć notatkę?"
        message={unfinished ? draftMessage(unfinished) : ''}
        cancelLabel="Odrzuć"
        confirmLabel="Dokończ"
        onCancel={discardDraft}
        onConfirm={finishDraft}
        onDismiss={postponeDraft}
      />
    </View>
  );
}
