import { View, Text } from 'react-native';
import Check from 'lucide-react-native/icons/check';
import X from 'lucide-react-native/icons/x';
import CircleQuestionMark from 'lucide-react-native/icons/circle-question-mark';
import CircleX from 'lucide-react-native/icons/circle-x';
import MessageCircleCheck from 'lucide-react-native/icons/message-circle-check';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import type { KnowledgeElement as KnowledgeElementData, KnowledgeListMarker, KnowledgeSectionIcon } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { RichText } from '../../../ui/RichText';
import { Callout } from '../../shared/Callout';
import { KnowledgeChat } from './KnowledgeChat';
import { KnowledgeSteps } from './KnowledgeSteps';
import {
  styles,
  LIST_ICON_SIZE,
  LIST_ICON_STROKE,
  SECTION_ICON_SIZE,
  SECTION_ICON_STROKE,
} from './KnowledgeElement.styles';

// ─────────────────────────────────────────────────────────────
// Jeden element „Widoku wiedzy” – wygląd 1:1 z podglądem w panelu
// (relme-web knowledge-view/elements.tsx). Formatowanie per pole:
//   nagłówki, nagłówek z ikoną – kolor; akapit, tekst z grafiką – pogrubienie
//   + kolor; widżet – pogrubienie; lista, kroki, dymki – zwykły tekst.
// Pola WYSIWYG: każdy Enter = nowa linia (RichText `lines`).
// ─────────────────────────────────────────────────────────────

const SECTION_ICONS: Record<KnowledgeSectionIcon, { Icon: typeof CircleX; color: string }> = {
  question: { Icon: CircleQuestionMark, color: colors.sectionQuestion },
  wrong: { Icon: CircleX, color: colors.sectionWrong },
  'chat-good': { Icon: MessageCircleCheck, color: colors.sectionGood },
  good: { Icon: CircleCheck, color: colors.sectionGood },
};

const LIST_MARKERS: Record<KnowledgeListMarker, { Icon: typeof Check | null; color: string }> = {
  check: { Icon: Check, color: colors.sectionGood },
  cross: { Icon: X, color: colors.sectionWrong },
  dot: { Icon: null, color: colors.knowledgeText },
};

export function KnowledgeElement({ element }: { element: KnowledgeElementData }) {
  switch (element.type) {
    case 'heading':
      return <RichText lines text={element.text} style={element.level === 1 ? styles.h1 : styles.h2} />;

    case 'paragraph':
      return <RichText lines text={element.text} style={styles.text} strongStyle={styles.strong} />;

    case 'image-text': {
      // Grafika przyjdzie z biblioteką mediów – na razie puste pole.
      const image = <View style={styles.image} />;
      return (
        <View style={styles.imageRow}>
          {element.image_side === 'left' && image}
          <View style={styles.imageText}>
            <RichText lines text={element.text} style={styles.text} strongStyle={styles.strong} />
          </View>
          {element.image_side === 'right' && image}
        </View>
      );
    }

    case 'section-title': {
      const { Icon, color } = SECTION_ICONS[element.icon] ?? SECTION_ICONS.question;
      return (
        <View style={styles.sectionRow}>
          <Icon size={SECTION_ICON_SIZE} color={color} strokeWidth={SECTION_ICON_STROKE} />
          <View style={styles.sectionText}>
            <RichText lines text={element.text} style={styles.h2} />
          </View>
        </View>
      );
    }

    case 'list': {
      const marker = LIST_MARKERS[element.marker] ?? LIST_MARKERS.dot;
      const items = element.items.filter((item) => item.trim());
      return (
        <View style={styles.list}>
          {items.map((item, i) => (
            <View key={i} style={styles.listRow}>
              <View style={styles.marker}>
                {marker.Icon ? (
                  <marker.Icon size={LIST_ICON_SIZE} color={marker.color} strokeWidth={LIST_ICON_STROKE} />
                ) : (
                  <View style={styles.dot} />
                )}
              </View>
              <Text style={[styles.text, styles.listText]}>{item}</Text>
            </View>
          ))}
        </View>
      );
    }

    case 'steps':
      return <KnowledgeSteps steps={element.steps} />;

    case 'callout':
      return <Callout value={element} />;

    case 'chat-example':
      return <KnowledgeChat message={element.message} reply={element.reply} verdict={element.verdict} />;
  }
}
