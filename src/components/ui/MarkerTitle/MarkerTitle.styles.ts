import { StyleSheet } from 'react-native';
import { colors, textStyles } from '../../../theme';

export const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    paddingVertical: 2,
    paddingHorizontal: 1,
  },
  /** Gradient z Figmy: przezroczysty do 56% wysokości, niżej pełny kolor. */
  marker: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '56%',
    bottom: 0,
    borderRadius: 3,
    backgroundColor: colors.pathMarker,
  },
  text: textStyles.screenTitle,
});
