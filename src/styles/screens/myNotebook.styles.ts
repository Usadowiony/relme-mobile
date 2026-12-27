import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

// Wspólne dla ekranów Mojego zeszytu: główna lista i jedno porównanie.

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  body: {
    flex: 1,
  },
  content: {
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 32,
  },
  sectionLabel: {
    marginLeft: 2,
    marginBottom: 10,
    fontFamily: fonts.outfit.bold,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.stageLabel,
  },
  section: {
    marginBottom: 24,
  },
  newNote: {
    marginBottom: 16,
  },
  /** Wycinki z podpisem / bez podpisu. */
  group: {
    marginBottom: 14,
  },
  groupLabel: {
    marginLeft: 2,
    marginBottom: 8,
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.pathInk,
  },
  emptyText: {
    marginBottom: 24,
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 21,
    color: colors.tabInactive,
  },
  footnote: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.tabInactive,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 40,
  },
  infoText: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 22,
    color: colors.pathInk,
  },
  // ── Jedno porównanie ──
  actions: {
    gap: 14,
    marginTop: 18,
    marginBottom: 16,
  },
});
