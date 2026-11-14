import { Fragment } from 'react';
import { View, Text } from 'react-native';
import type { PatternFlag, PatternFlagKind } from '../../../../types/modules.types';
import { RichText } from '../../../ui/RichText';
import { flagQuote } from './patternFlow';
import { styles } from './FlagPoints.styles';

// ─────────────────────────────────────────────────────────────
// Punkty wyjaśnienia – każda flaga w kolejności tekstu (Figma 1067:1294):
//   (1) Obwinianie byłych partnerów              ← flag.title, kolor flagi
//       “Mój były partner był wariatem i…”       ← cytat fragmentu
//   ┌ Dlaczego to sygnał ostrzegawczy? ───────┐  ← ramka w kolorze flagi
//   │ Zrzucanie 100% odpowiedzialności…        │  ← flag.explanation
//   └──────────────────────────────────────────┘
//   ──────────────────────────────────────────── ← separator między punktami
// ─────────────────────────────────────────────────────────────

const HEADING: Record<PatternFlagKind, string> = {
  red: 'Dlaczego to sygnał ostrzegawczy?',
  green: 'Dlaczego to pozytywny sygnał?',
};

export function FlagPoints({ text, flags }: { text: string; flags: PatternFlag[] }) {
  return (
    <View>
      {flags.map((flag, i) => {
        const quote = flagQuote(text.slice(flag.start, flag.end));
        return (
          <Fragment key={flag.id}>
            {i > 0 && <View style={styles.separator} />}
            <View style={styles.point}>
              <View style={styles.header}>
                <View style={[styles.number, styles[`${flag.kind}Number`]]}>
                  <Text style={styles.numberText}>{i + 1}</Text>
                </View>
                <View style={styles.texts}>
                  {!!flag.title.trim() && (
                    <Text style={[styles.title, styles[`${flag.kind}Title`]]}>{flag.title}</Text>
                  )}
                  {!!quote && <Text style={styles.quote}>{`“${quote}”`}</Text>}
                </View>
              </View>

              {!!flag.explanation.trim() && (
                <View style={[styles.box, styles[`${flag.kind}Box`]]}>
                  <Text style={[styles.boxTitle, styles[`${flag.kind}Title`]]}>{HEADING[flag.kind]}</Text>
                  <RichText text={flag.explanation} style={styles.boxBody} strongStyle={styles.strong} />
                </View>
              )}
            </View>
          </Fragment>
        );
      })}
    </View>
  );
}
