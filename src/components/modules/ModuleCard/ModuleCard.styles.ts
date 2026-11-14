import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';
import type { ModuleStatus } from '../../../api/modulesApi';

/** Kolory pigułki statusu (tekst / tło). */
export const pillColors: Record<ModuleStatus['kind'], { text: string; background: string }> = {
  new: { text: colors.primaryDarken, background: colors.gray },
  'in-progress': { text: colors.white, background: colors.primarySoft },
  completed: { text: colors.white, background: colors.primaryDarken },
};

export const styles = StyleSheet.create({
  card: {
    gap: 8,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.gray,
    backgroundColor: colors.white,
  },
  cardPressed: {
    opacity: 0.7,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 18,
    color: colors.dark,
  },
  description: {
    fontFamily: fonts.manrope.medium,
    fontSize: 15,
    lineHeight: 21,
    color: colors.lightDark,
  },
  pill: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  pillText: {
    fontFamily: fonts.manrope.bold,
    fontSize: 12,
  },
});
