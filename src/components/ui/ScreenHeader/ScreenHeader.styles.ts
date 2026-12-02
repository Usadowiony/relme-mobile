import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export const styles = StyleSheet.create({
  root: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.pathHeaderBorder,
    boxShadow: '0px 2px 4px 0px rgba(0, 0, 0, 0.1)',
    zIndex: 2,
  },
});
