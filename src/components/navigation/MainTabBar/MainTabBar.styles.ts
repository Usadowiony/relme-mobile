import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const ACTIVE_ICON = 18;
export const INACTIVE_ICON = 22;
export const ICON_STROKE = 2;

export const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 10,
    paddingHorizontal: 8,
    backgroundColor: colors.white,
    borderTopWidth: 1.5,
    borderTopColor: colors.tabBarBorder,
  },
  item: {
    flex: 1,
  },
  itemInner: {
    height: 63,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  /** Aktywna: 39×40, niebieskie kółko z ramką. */
  activeCircle: {
    width: 39,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.pathBlue,
    borderWidth: 1.5,
    borderColor: colors.pathBlueDark,
  },
  iconBox: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  /** Czerwona kropka „coś nowego” (Rozwój) – prawy górny róg ikony. */
  dot: {
    position: 'absolute',
    top: 0,
    left: '50%',
    marginLeft: 9,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.notebookNew,
    borderWidth: 2,
    borderColor: colors.white,
    zIndex: 1,
  },
  label: {
    fontFamily: fonts.onest.bold,
    fontSize: 12,
    lineHeight: 15,
    color: colors.tabInactive,
  },
  labelActive: {
    fontFamily: fonts.onest.extrabold,
    color: colors.pathBlue,
  },
});
