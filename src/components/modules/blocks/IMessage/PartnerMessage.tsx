import { View, Text } from 'react-native';
import { ChatAvatar } from '../../shared/ChatAvatar';
import { styles, AVATAR_SIZE } from './PartnerMessage.styles';

/** Wiadomość partnera: awatar 35 pt + dymek czatu (Figma 1058:1199). */
export function PartnerMessage({ text }: { text: string }) {
  return (
    <View style={styles.row} accessibilityLabel={`Wiadomość partnera: ${text}`}>
      <ChatAvatar size={AVATAR_SIZE} />
      <View style={styles.bubble}>
        <Text style={styles.text}>{text}</Text>
      </View>
    </View>
  );
}
