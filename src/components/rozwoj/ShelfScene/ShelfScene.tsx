import { Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Polygon, Rect, Stop } from 'react-native-svg';
import { colors } from '../../../theme';
import type { ShelfNotebook } from '../../../types/rozwoj.types';
import { MarkerTitle } from '../../ui/MarkerTitle';
import { Cherry } from '../Cherry';
import { NotebookSpine } from '../NotebookSpine';
import {
  styles,
  NICHE_INSET,
  PLANT_WIDTH,
  SHELF_HEIGHT,
  SPINE_MAX_WIDTH,
  SPINE_OFFSETS,
  STACK_TOP,
  TITLE_BLOCK,
} from './ShelfScene.styles';

// ─────────────────────────────────────────────────────────────
// Scena zakładki Rozwój: ściana z wnęką, słabe światło z góry,
// wiśnia na stosie zeszytów i półka. Ostro, bez rozmycia: cień na
// ścianie to ta sama scena w czerni, ledwo widoczna i lekko przekrzywiona.
// ─────────────────────────────────────────────────────────────

type Props = {
  width: number;
  topInset: number;
  stage: number;
  notebooks: ShelfNotebook[];
  onOpenNotebook: (notebook: ShelfNotebook) => void;
  /** Zamiast stosu (np. jeszcze nie ma zeszytów). */
  note?: string | null;
};

export function ShelfScene({ width, topInset, stage, notebooks, onOpenNotebook, note }: Props) {
  const nicheTop = topInset + TITLE_BLOCK;
  const nicheWidth = width - NICHE_INSET * 2;
  const spineWidth = Math.min(SPINE_MAX_WIDTH, width - 100);
  const scale = spineWidth / SPINE_MAX_WIDTH;
  const lightWidth = nicheWidth * 0.91;

  const stack = (silhouette: boolean) => (
    <View style={styles.stack}>
      <View style={styles.plant}>
        <Cherry stage={stage} width={PLANT_WIDTH} tone={silhouette ? 'silhouette' : 'color'} />
      </View>
      {notebooks.map((nb, i) => (
        <View
          key={nb.id}
          style={[styles.spineRow, { transform: [{ translateX: SPINE_OFFSETS[i % SPINE_OFFSETS.length] * scale }] }]}
        >
          <NotebookSpine
            notebook={nb}
            width={spineWidth}
            silhouette={silhouette}
            onPress={silhouette ? undefined : () => onOpenNotebook(nb)}
          />
        </View>
      ))}
    </View>
  );

  return (
    <View>
      <View style={[styles.wall, { paddingTop: nicheTop + STACK_TOP }]}>
        <View style={[styles.niche, { top: nicheTop }]} />

        <View style={[styles.light, { top: nicheTop, left: (width - lightWidth) / 2, width: lightWidth }]} pointerEvents="none">
          <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <Defs>
              <LinearGradient id="rozwojLight" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.rozwojLight} />
                <Stop offset="0.7" stopColor={colors.rozwojLight} stopOpacity={0.2} />
                <Stop offset="1" stopColor={colors.rozwojLightFade} />
              </LinearGradient>
            </Defs>
            <Polygon points="38,0 62,0 96,100 4,100" fill="url(#rozwojLight)" />
          </Svg>
        </View>
        <View style={[styles.lamp, { top: nicheTop }]} pointerEvents="none" />

        <View style={[styles.title, { top: topInset + 8 }]}>
          <MarkerTitle markerColor={colors.rozwojMarker}>Rozwój</MarkerTitle>
        </View>

        <View>
          <View style={styles.shadowLayer} pointerEvents="none">
            {stack(true)}
          </View>
          {stack(false)}
        </View>

        {note ? <Text style={styles.note}>{note}</Text> : null}
      </View>

      <View style={styles.shelf}>
        <Svg width="100%" height={SHELF_HEIGHT} style={styles.shelfFill}>
          <Defs>
            <LinearGradient id="rozwojShelf" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={colors.rozwojShelfTop} />
              <Stop offset="1" stopColor={colors.rozwojShelfBottom} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={SHELF_HEIGHT} fill="url(#rozwojShelf)" />
        </Svg>
        <View style={styles.shelfEdge} />
      </View>
    </View>
  );
}
