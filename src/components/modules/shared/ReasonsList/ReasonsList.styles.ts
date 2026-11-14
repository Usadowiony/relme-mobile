import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export const CHECK_SIZE = 19;
export const CHECK_STROKE = 1.5;

const LINE = 20;

export const styles = StyleSheet.create({
  container: {
    gap: 18,
  },
  title: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 18,
    lineHeight: 20,
    color: colors.ink,
  },
  list: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  // Ptaszek na wysokości pierwszej linii.
  check: {
    height: LINE,
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: LINE,
    color: colors.chatText,
  },
});
