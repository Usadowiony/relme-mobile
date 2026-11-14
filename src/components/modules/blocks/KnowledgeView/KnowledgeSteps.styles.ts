import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

// Kroki widoku wiedzy (1:1 z panelem): kółko 40 #E2E8F0, numer Jakarta 700
// 16 #475569, przerywana oś przez środki kółek, kroki co 24, kolumna tekstu
// od 8 pt (pierwsza linia tytułu na środku kółka), tytuł–opis 4.

const CIRCLE = 40;
const ROW_GAP = 24;

export const styles = StyleSheet.create({
  list: {
    gap: ROW_GAP,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  // Od środka tego kółka do środka następnego (kółka przykrywają końce).
  axis: {
    position: 'absolute',
    left: CIRCLE / 2 - 0.5,
    top: CIRCLE / 2,
    bottom: -(ROW_GAP + CIRCLE / 2),
  },
  circle: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.reactionStep,
  },
  number: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.inkSlate,
  },
  texts: {
    flex: 1,
    gap: 4,
    paddingTop: 8,
  },
  title: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.knowledgeHeading,
  },
  text: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.knowledgeText,
  },
});
