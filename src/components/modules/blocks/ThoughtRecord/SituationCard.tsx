import { View, Text } from 'react-native';
import Shapes from 'lucide-react-native/icons/shapes';
import { colors } from '../../../../theme';
import { Blob } from '../../../ui/Blob';
import { RichText } from '../../../ui/RichText';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { styles, ICON_SIZE, ICON_STROKE, BLOB_SOFT, BLOB_TALL } from './SituationCard.styles';

// ─────────────────────────────────────────────────────────────
// „Obraz sytuacji” – wersja BEZ ilustracji (Figma 1126:1135):
// ┌──────────────────────────────────────────────┐
// │ △○ Jak powinieneś się zachować                │
// │    w podanej sytuacji?                        │
// │   ┌──────────────────────────────────────┐    │
// │   │ Wracasz z udanej pierwszej randki…   │    │  ← turkusowa ramka
// │   └──────────────────────────────────────┘    │
// └──────────────────────────────────────────────┘
// Wersja z ilustracją (Figma 952:797) – razem z biblioteką mediów
// (decyzja autora 14.11.2026: na razie bez obrazka).
// ─────────────────────────────────────────────────────────────

const KICKER = 'Jak powinieneś się zachować w podanej sytuacji?';

export function SituationCard({ situation }: { situation: string }) {
  return (
    <ExerciseCard style={styles.card}>
      <View style={styles.blobCircle} pointerEvents="none" />
      <Blob shape="soft" {...BLOB_SOFT} color={colors.situationBlobDark} style={styles.blobSoft} />
      <Blob shape="tall" {...BLOB_TALL} color={colors.situationBlobTeal} style={styles.blobTall} />

      <View style={styles.kickerRow} accessibilityRole="header">
        <Shapes size={ICON_SIZE} color={colors.primary} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
        <Text style={styles.kicker}>{KICKER}</Text>
      </View>

      <View style={styles.situation} accessibilityLabel={`Obraz sytuacji: ${situation}`}>
        <RichText
          text={situation}
          style={styles.situationText}
          strongStyle={styles.situationStrong}
          paragraphGap={8}
        />
      </View>
    </ExerciseCard>
  );
}
