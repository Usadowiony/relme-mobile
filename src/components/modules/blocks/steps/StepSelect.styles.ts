import { StyleSheet } from 'react-native';
import { colors, fonts, radii } from '../../../../theme';

export const CHEVRON_SIZE = 18;
export const ICON_STROKE = 1.5;
/** Ptaszek / ✕ w kółku 16 pt. */
export const MARK_ICON_SIZE = 11;
export const LIST_FADE_MS = 150;

const BORDER = 1;
const VERDICT_BORDER = 1.5;
const MARK = 16;

export const styles = StyleSheet.create({
  // Figma: padding 18 / 12 (z ramką), promień 8.
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    minHeight: 42,
    paddingHorizontal: 18 - BORDER,
    paddingVertical: 12 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.bubble,
  },
  emptyBox: {
    borderColor: colors.muted,
    backgroundColor: colors.selectSurface,
  },
  boxOpen: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  placeholder: {
    flex: 1,
    fontFamily: fonts.manrope.bold,
    fontSize: 12,
    lineHeight: 18,
    color: colors.muted,
  },

  // ── Wybrana odpowiedź: przed sprawdzeniem (picked) i po (correct / wrong) ──
  pickedBox: {
    borderColor: colors.stepDone,
    backgroundColor: colors.selectSelectedSurface,
  },
  correctBox: {
    paddingHorizontal: 18 - VERDICT_BORDER,
    paddingVertical: 12 - VERDICT_BORDER,
    borderWidth: VERDICT_BORDER,
    borderColor: colors.verdictCorrect,
    backgroundColor: colors.white,
  },
  wrongBox: {
    paddingHorizontal: 18 - VERDICT_BORDER,
    paddingVertical: 12 - VERDICT_BORDER,
    borderWidth: VERDICT_BORDER,
    borderColor: colors.verdictWrong,
    backgroundColor: colors.white,
  },
  selectedLabel: {
    flex: 1,
    fontFamily: fonts.manrope.bold,
    fontSize: 12,
    lineHeight: 18,
  },
  pickedText: { color: colors.primaryDarken },
  correctText: { color: colors.verdictCorrectText },
  wrongText: { color: colors.verdictWrongText },
  mark: {
    width: MARK,
    height: MARK,
    borderRadius: MARK / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickedMark: { backgroundColor: colors.stepDone },
  correctMark: { backgroundColor: colors.verdictCorrect },
  wrongMark: { backgroundColor: colors.verdictWrong },

  // ── Rozwinięta lista (Figma 953:1090) ──
  list: {
    paddingHorizontal: 6,
    borderWidth: BORDER,
    borderTopWidth: 0,
    borderColor: colors.muted,
    borderBottomLeftRadius: radii.bubble,
    borderBottomRightRadius: radii.bubble,
    backgroundColor: colors.white,
  },
  item: {
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  itemDivider: {
    borderBottomWidth: BORDER,
    borderBottomColor: colors.selectDivider,
  },
  itemLabel: {
    fontFamily: fonts.manrope.bold,
    fontSize: 11,
    lineHeight: 18,
    color: colors.selectLabel,
  },
  itemLabelPicked: {
    color: colors.stepDone,
  },
  itemDescription: {
    fontFamily: fonts.manrope.medium,
    fontSize: 10,
    lineHeight: 14,
    color: colors.selectDescription,
  },
});
