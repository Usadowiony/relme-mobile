import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const PEN_SIZE = 15;
export const PEN_STROKE = 2.4;

export const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.diaryCardBorder,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  pressed: {
    transform: [{ scale: 0.985 }],
  },
  bar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
  },
  content: {
    gap: 4,
    paddingVertical: 11,
    paddingLeft: 18,
    paddingRight: 14,
  },
  fragment: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.pathInk,
  },
  marker: {
    backgroundColor: colors.paperMarker,
  },
  source: {
    fontFamily: fonts.outfit.bold,
    fontSize: 13,
    lineHeight: 17,
  },
  link: {
    textDecorationLine: 'underline',
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 4,
    paddingTop: 8,
    borderTopWidth: 1.5,
    borderTopColor: colors.diaryCardBorder,
  },
  pen: {
    paddingTop: 2,
  },
  comment: {
    flex: 1,
    fontFamily: fonts.jakarta.italic,
    fontSize: 14,
    lineHeight: 20,
    color: colors.pathInk,
  },
  add: {
    marginTop: 2,
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.pathBlue,
  },
});
