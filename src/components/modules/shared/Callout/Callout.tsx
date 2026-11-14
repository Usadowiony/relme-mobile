import { View, Text } from 'react-native';
import Sparkles from 'lucide-react-native/icons/sparkles';
import Info from 'lucide-react-native/icons/info';
import Lightbulb from 'lucide-react-native/icons/lightbulb';
import type { CalloutVariant } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { Blob } from '../../../ui/Blob';
import { RichText } from '../../../ui/RichText';
import { CALLOUT_TITLES, readCallout } from './readCallout';
import { styles, ICON_SIZE, ICON_STROKE, BLOB_TOP_LEFT } from './Callout.styles';

// ─────────────────────────────────────────────────────────────
// Widżet – JEDEN w całej aplikacji (decyzja autora 14.11.2026):
//   ✨ Zapamiętaj      (remember, indygo)
//   ⓘ Warto wiedzieć  (info, niebieski)
//   💡 Złota zasada    (golden, bursztyn)
// Tytuł wynika z wariantu (nie jest daną). Treść: akapity zapisane w panelu
// Enterem (bez dodatkowego odstępu – jak w podglądzie panelu) i **pogrubienia**.
// ─────────────────────────────────────────────────────────────

const VARIANTS = {
  remember: {
    Icon: Sparkles,
    accent: colors.remember,
    text: colors.rememberText,
    surface: colors.rememberSurface,
    border: colors.rememberBorder,
    blob: colors.rememberBlob,
  },
  info: {
    Icon: Info,
    accent: colors.info,
    text: colors.infoText,
    surface: colors.infoSurface,
    border: colors.infoBorder,
    blob: colors.infoBlob,
  },
  golden: {
    Icon: Lightbulb,
    accent: colors.golden,
    text: colors.goldenText,
    surface: colors.goldenSurface,
    border: colors.goldenBorder,
    blob: colors.goldenBlob,
  },
} as const;

export function Callout({
  value,
  fallback = 'remember',
}: {
  /** Widżet z danych modułu (też stare kształty – patrz readCallout). */
  value: unknown;
  /** Wariant dla starych danych bez wariantu (np. dawna „Wskazówka” → info). */
  fallback?: CalloutVariant;
}) {
  const callout = readCallout(value, fallback);
  if (!callout) return null;
  const v = VARIANTS[callout.variant];
  const { Icon } = v;

  return (
    <View style={[styles.card, { backgroundColor: v.surface, borderColor: v.border }]}>
      <Blob {...BLOB_TOP_LEFT} color={v.blob} style={styles.blobTopLeft} />
      <View style={[styles.blobBottomRight, { backgroundColor: v.blob }]} />
      {callout.variant === 'golden' && <View style={[styles.blobGolden, { backgroundColor: v.blob }]} />}

      <View style={styles.titleRow}>
        <Icon size={ICON_SIZE} color={v.accent} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
        <Text style={[styles.title, { color: v.accent }]}>{CALLOUT_TITLES[callout.variant]}</Text>
      </View>

      {!!callout.text.trim() && (
        <RichText
          lines
          text={callout.text}
          style={[styles.text, { color: v.text }]}
          strongStyle={styles.strong}
        />
      )}
    </View>
  );
}
