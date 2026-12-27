import { ScrollView, Text } from 'react-native';
import type { Clipping, NoteItem } from '../../../types/diary.types';
import type { ThenNow } from '../../../types/openQuestions.types';
import { BottomSheet } from '../../ui/BottomSheet';
import { ClippingCard } from '../ClippingCard';
import { ThenNowCard } from '../ThenNowCard';
import { styles } from './AttachSheet.styles';

/**
 * Wybór wycinka albo porównania do notatki: tylko to, czego w notatce
 * jeszcze nie ma (porównania – tylko uzupełnione). Wybór zamyka arkusz.
 */
export function AttachSheet({
  type,
  attached,
  clippings,
  thenNow,
  onPick,
  onClosed,
}: {
  type: NoteItem['type'];
  attached: NoteItem[];
  clippings: Clipping[];
  thenNow: ThenNow[];
  onPick: (item: NoteItem) => void;
  onClosed: () => void;
}) {
  const isFree = (id: string) => !attached.some((i) => i.type === type && i.id === id);
  const done = thenNow.filter((t) => t.change_text !== null);
  const freeClippings = type === 'clipping' ? clippings.filter((c) => isFree(c.id)) : [];
  const freeThenNow = type === 'then_now' ? done.filter((t) => isFree(t.question_id)) : [];

  const emptyText =
    type === 'clipping'
      ? clippings.length === 0
        ? 'Nie masz jeszcze wycinków. Przytrzymaj zdanie na stronie zeszytu, żeby je zapisać.'
        : 'Wszystkie Twoje wycinki są już w tej notatce.'
      : done.length === 0
        ? 'Nie masz jeszcze gotowych porównań. Powstają, gdy drugi raz odpowiesz na to samo pytanie i napiszesz, co się zmieniło.'
        : 'Wszystkie Twoje porównania są już w tej notatce.';

  return (
    <BottomSheet onClosed={onClosed}>
      {(close) => {
        const pick = (id: string) => {
          onPick({ type, id });
          close();
        };
        return (
          <ScrollView style={styles.scroll} contentContainerStyle={styles.content} bounces={false}>
            <Text style={styles.title}>{type === 'clipping' ? 'Dodaj wycinek' : 'Dodaj wtedy i teraz'}</Text>
            {freeClippings.length + freeThenNow.length === 0 ? <Text style={styles.empty}>{emptyText}</Text> : null}
            {freeClippings.map((c) => (
              <ClippingCard key={c.id} clipping={c} onPress={() => pick(c.id)} />
            ))}
            {freeThenNow.map((t) => (
              <ThenNowCard key={t.question_id} item={t} onOpen={() => pick(t.question_id)} />
            ))}
          </ScrollView>
        );
      }}
    </BottomSheet>
  );
}
