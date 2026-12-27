import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, ScrollView, Text, View, type ScrollViewInstance } from 'react-native';
import { useLocalSearchParams, usePreventRemove, useRouter } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import { useKeyboardReveal } from '../../../../../hooks/useKeyboardReveal';
import { useAuthStore } from '../../../../../store/authStore';
import { useRozwojStore } from '../../../../../store/rozwojStore';
import { FlatButton } from '../../../../../components/rozwoj/FlatButton';
import { HeaderCircleButton, HeaderTitle, NotebookHeader } from '../../../../../components/rozwoj/NotebookHeader';
import { PaperBackground } from '../../../../../components/rozwoj/PaperBackground';
import { ThenNowCompare } from '../../../../../components/rozwoj/ThenNowCompare';
import { ConfirmDialog } from '../../../../../components/ui/ConfirmDialog';
import { isOpenTextValid } from '../../../../../types/openQuestions.types';
import { successHaptic } from '../../../../../utils/haptics';
import { colors } from '../../../../../theme';
import { styles } from '../../../../../styles/screens/myNotebook.styles';

// ─────────────────────────────────────────────────────────────
// Jedno porównanie „wtedy i teraz” (M5) w Moim zeszycie: uzupełnienie
// po „Później” albo odczyt i poprawka zapisanego „co się zmieniło”.
// Wyjście z niezapisanym tekstem pyta o potwierdzenie (także przesunięcie
// palcem, „wstecz” Androida i ponowny tap w zakładkę Rozwój).
// ─────────────────────────────────────────────────────────────

export default function ThenNowScreen() {
  const { questionId } = useLocalSearchParams<{ questionId: string }>();
  const router = useRouter();
  const loggedIn = useAuthStore((s) => s.session !== null);
  const items = useRozwojStore((s) => s.thenNow);
  const loadThenNow = useRozwojStore((s) => s.loadThenNow);
  const saveChange = useRozwojStore((s) => s.saveChange);

  const item = items?.find((t) => t.question_id === questionId);
  const savedText = item?.change_text ?? '';
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  /** Wstrzymane wyjście z ekranu (czeka na odpowiedź w oknie). */
  const [blockedLeave, setBlockedLeave] = useState<(() => void) | null>(null);

  const scrollRef = useRef<ScrollViewInstance>(null);
  const keyboardReveal = useKeyboardReveal(scrollRef);

  // Zwykle dane są już z listy; bezpośrednie wejście pobiera je samo.
  const known = items !== null;
  useEffect(() => {
    if (known || loadError) return;
    loadThenNow().catch((e) => {
      console.warn('[Mój zeszyt] Błąd pobierania porównania', e);
      setLoadError(true);
    });
  }, [known, loadError, loadThenNow]);

  const pending = item?.change_text === null;
  const writing = pending || editing;
  // Wylogowania (z innej zakładki) nie blokujemy.
  const dirty = loggedIn && writing && draft.trim() !== '' && draft.trim() !== savedText;

  usePreventRemove(dirty, ({ repeat }) => {
    Keyboard.dismiss();
    setBlockedLeave(() => repeat);
  });

  const leave = () => {
    setBlockedLeave(null);
    setDraft(''); // zdejmuje blokadę wyjścia
    blockedLeave?.();
  };

  const save = async () => {
    if (!item) return;
    Keyboard.dismiss();
    setError(null);
    setSaving(true);
    try {
      await saveChange(item.question_id, draft);
      setEditing(false);
      successHaptic();
    } catch (e) {
      console.warn('[Mój zeszyt] Błąd zapisu zmiany', e);
      setError('Nie udało się zapisać. Sprawdź internet i spróbuj ponownie.');
    } finally {
      setSaving(false);
    }
  };

  const startEditing = () => {
    setDraft(savedText);
    setError(null);
    setEditing(true);
  };

  const cancelEditing = () => {
    Keyboard.dismiss();
    setError(null);
    setEditing(false);
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.root}>
      <NotebookHeader
        color={colors.myNotebookCover}
        edge={colors.myNotebookSpine}
        band={colors.myNotebookBand}
        spine
      >
        <HeaderCircleButton onPress={() => router.back()} label="Wróć do Mojego zeszytu">
          <ChevronLeft size={22} color={colors.white} strokeWidth={3} />
        </HeaderCircleButton>
        <HeaderTitle title="Wtedy i teraz" />
      </NotebookHeader>

      <View style={styles.body}>
        <PaperBackground />

        {!item ? (
          <View style={styles.centered}>
            {loadError ? (
              <>
                <Text style={styles.infoText}>Nie udało się wczytać porównania.</Text>
                <FlatButton label="Spróbuj ponownie" tone="white" onPress={() => setLoadError(false)} />
              </>
            ) : known ? (
              <Text style={styles.infoText}>Tego porównania nie ma w Twoim zeszycie.</Text>
            ) : (
              <ActivityIndicator size="large" color={colors.myNotebookCover} />
            )}
          </View>
        ) : (
          <ScrollView
            ref={scrollRef}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            scrollEventThrottle={16}
            {...keyboardReveal}
          >
            <ThenNowCompare
              item={item}
              mode={writing ? 'edit' : 'read'}
              draft={draft}
              onChangeDraft={setDraft}
              saving={saving}
              error={error}
            />
            <View style={styles.actions}>
              {writing ? (
                <>
                  <FlatButton
                    label={saving ? 'Zapisuję…' : pending ? 'Zapisz w Moim zeszycie' : 'Zapisz zmiany'}
                    onPress={save}
                    disabled={saving || !isOpenTextValid(draft) || draft.trim() === savedText}
                  />
                  {editing && <FlatButton label="Anuluj" tone="white" onPress={cancelEditing} disabled={saving} />}
                </>
              ) : (
                <FlatButton label="Popraw" tone="white" onPress={startEditing} />
              )}
            </View>
            <Text style={styles.footnote}>Tylko Ty to widzisz.</Text>
          </ScrollView>
        )}
      </View>

      <ConfirmDialog
        visible={blockedLeave !== null}
        title="Wyjść bez zapisywania?"
        message="To, co właśnie piszesz, nie jest jeszcze zapisane i zniknie."
        cancelLabel="Zostań"
        confirmLabel="Wyjdź"
        onCancel={() => setBlockedLeave(null)}
        onConfirm={leave}
      />
    </KeyboardAvoidingView>
  );
}
