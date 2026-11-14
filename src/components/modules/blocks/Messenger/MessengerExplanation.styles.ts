import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Figma: margines boczny 20, odstęp między sekcjami 26.
  screen: {
    gap: 26,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  // Figma: nagłówek 42 pt pod paskiem postępu; nagłówek + przewijanie dają 32.
  firstHeading: {
    marginTop: 10,
  },
  // Figma: przycisk ~31 pt pod kartą (26 odstępu + 5).
  action: {
    marginTop: 5,
  },
});
