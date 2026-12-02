import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MarkerTitle } from '../MarkerTitle';
import { styles } from './ScreenHeader.styles';

/** Biały górny pasek ekranów głównych z tytułem „zakreślonym” markerem. */
export function ScreenHeader({ title }: { title: string }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <MarkerTitle>{title}</MarkerTitle>
    </View>
  );
}
