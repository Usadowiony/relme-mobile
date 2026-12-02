import { Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { colors } from '../../../theme';
import { ScreenHeader } from '../ScreenHeader';
import { styles, ICON_SIZE } from './ComingSoon.styles';

/** Zakładka, której jeszcze nie ma (Rozwój, Utrwalanie) – nagłówek + krótka informacja. */
export function ComingSoon({ title, Icon, message }: { title: string; Icon: LucideIcon; message: string }) {
  return (
    <View style={styles.root}>
      <ScreenHeader title={title} />
      <View style={styles.body}>
        <View style={styles.iconCircle}>
          <Icon size={ICON_SIZE} color={colors.pathBlue} strokeWidth={2} />
        </View>
        <Text style={styles.title}>Wkrótce</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
    </View>
  );
}
