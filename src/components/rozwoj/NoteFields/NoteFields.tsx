import { useRef, type RefObject } from 'react';
import { Text, TextInput, View, type TextInputInstance } from 'react-native';
import { colors } from '../../../theme';
import { NOTE_BODY_MAX, NOTE_TITLE_MAX } from '../../../types/diary.types';
import { styles } from './NoteFields.styles';

/** Od tylu znaków przed limitem pokazujemy licznik. */
const COUNTER_FROM = 200;

/** Tytuł i tekst notatki: do pisania albo do czytania (`editable`). */
export function NoteFields({
  editable,
  disabled,
  autoFocusTitle,
  title,
  body,
  onChangeTitle,
  onChangeBody,
  caretAtEndRef,
}: {
  editable: boolean;
  /** Trwa zapis: pola widać, ale nie da się pisać. */
  disabled: boolean;
  autoFocusTitle: boolean;
  title: string;
  body: string;
  onChangeTitle: (text: string) => void;
  onChangeBody: (text: string) => void;
  /** Uzupełniane przez pole: czy kursor stoi na końcu tekstu. */
  caretAtEndRef: RefObject<boolean>;
}) {
  const bodyRef = useRef<TextInputInstance>(null);

  if (!editable) {
    return (
      <View style={styles.root}>
        {title ? <Text style={styles.title}>{title}</Text> : null}
        {body ? <Text style={styles.body}>{body}</Text> : null}
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <TextInput
        value={title}
        // Wklejony tytuł z enterami zostaje w jednej linii tekstu.
        onChangeText={(text) => onChangeTitle(text.replace(/[\r\n]+/g, ' '))}
        editable={!disabled}
        autoFocus={autoFocusTitle}
        multiline
        scrollEnabled={false}
        submitBehavior="submit"
        returnKeyType="next"
        onSubmitEditing={() => bodyRef.current?.focus()}
        maxLength={NOTE_TITLE_MAX}
        placeholder="Tytuł"
        placeholderTextColor={colors.notePlaceholder}
        selectionColor={colors.pathBlue}
        accessibilityLabel="Tytuł notatki"
        style={[styles.title, styles.input]}
      />
      <TextInput
        ref={bodyRef}
        value={body}
        onChangeText={onChangeBody}
        editable={!disabled}
        onSelectionChange={(e) => {
          caretAtEndRef.current = e.nativeEvent.selection.end >= body.length;
        }}
        multiline
        scrollEnabled={false}
        maxLength={NOTE_BODY_MAX}
        placeholder="Zapisz, co myślisz…"
        placeholderTextColor={colors.notePlaceholder}
        selectionColor={colors.pathBlue}
        textAlignVertical="top"
        accessibilityLabel="Tekst notatki"
        style={[styles.body, styles.input, styles.bodyInput]}
      />
      {NOTE_BODY_MAX - body.length <= COUNTER_FROM ? (
        <Text style={styles.counter}>
          {body.length} / {NOTE_BODY_MAX}
        </Text>
      ) : null}
    </View>
  );
}
