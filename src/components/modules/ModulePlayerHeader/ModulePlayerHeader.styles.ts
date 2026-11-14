import { StyleSheet } from 'react-native';
import { fonts, layout, textStyles } from '../../../theme';

export const CLOSE_ICON_SIZE = 24;
export const CLOSE_ICON_STROKE = 3;

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    // Ikona X (24) w polu 32 – wizualnie zaczyna się ~4 pt za marginesem.
    paddingLeft: layout.gutter - 8,
    paddingRight: layout.gutter,
    paddingTop: 12,
    paddingBottom: 16,
  },
  close: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progress: {
    flex: 1,
    gap: 6,
  },
  captionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  caption: {
    ...textStyles.caption,
    flexShrink: 1,
  },
  dot: {
    fontFamily: fonts.manrope.extrabold,
  },
  percent: {
    ...textStyles.caption,
    fontFamily: fonts.manrope.bold,
  },
});
