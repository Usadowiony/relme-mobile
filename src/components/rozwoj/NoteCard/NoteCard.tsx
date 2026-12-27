import { Pressable, Text, View } from 'react-native';
import type { Note } from '../../../types/diary.types';
import { plural } from '../../../utils/plural';
import { shortDate } from '../../../utils/shortDate';
import { styles } from './NoteCard.styles';

/** Notatka na liście: tytuł (albo początek tekstu), data i dołączone rzeczy. */
export function NoteCard({ note, onPress }: { note: Note; onPress: () => void }) {
  const clippings = note.items.filter((i) => i.type === 'clipping').length;
  const thenNow = note.items.length - clippings;
  const date = shortDate(note.updated_at);

  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Notatka: ${note.title || note.body}`}>
      {({ pressed }) => (
        <View style={[styles.card, pressed && styles.pressed]}>
          <View style={styles.top}>
            {note.title ? (
              <Text style={styles.title} numberOfLines={2}>
                {note.title}
              </Text>
            ) : (
              <Text style={[styles.body, styles.bodyFirst]} numberOfLines={3}>
                {note.body}
              </Text>
            )}
            <Text style={styles.date}>{date}</Text>
          </View>
          {note.title && note.body ? (
            <Text style={styles.body} numberOfLines={2}>
              {note.body}
            </Text>
          ) : null}
          {note.items.length > 0 ? (
            <View style={styles.chips}>
              {clippings > 0 ? (
                <View style={[styles.chip, styles.clippingChip]}>
                  <Text style={[styles.chipText, styles.clippingText]}>
                    {clippings} {plural(clippings, 'wycinek', 'wycinki', 'wycinków')}
                  </Text>
                </View>
              ) : null}
              {thenNow > 0 ? (
                <View style={[styles.chip, styles.thenNowChip]}>
                  <Text style={[styles.chipText, styles.thenNowText]}>
                    {thenNow > 1 ? `${thenNow} × wtedy i teraz` : 'Wtedy i teraz'}
                  </Text>
                </View>
              ) : null}
            </View>
          ) : null}
        </View>
      )}
    </Pressable>
  );
}
