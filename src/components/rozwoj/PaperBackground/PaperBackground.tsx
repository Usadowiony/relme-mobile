import { useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import { colors } from '../../../theme';
import { GridBackground } from '../../ui/GridBackground';
import { styles, PAPER_CELL } from './PaperBackground.styles';

export { MARGIN_X } from './PaperBackground.styles';

/**
 * Kartka zeszytu pod treścią: papier, kratka i (opcjonalnie) podwójna
 * czerwona linia marginesu. Wypełnia rodzica, nie przewija się z treścią.
 */
export function PaperBackground({ margin = false, tone = 'paper' }: { margin?: boolean; tone?: 'paper' | 'muted' }) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== size.width || height !== size.height) setSize({ width, height });
  };

  return (
    <View style={[styles.fill, tone === 'muted' && styles.muted]} onLayout={onLayout} pointerEvents="none">
      <GridBackground width={size.width} height={size.height} color={colors.paperGrid} cell={PAPER_CELL} />
      {margin && (
        <>
          <View style={[styles.marginLine, styles.marginFirst]} />
          <View style={[styles.marginLine, styles.marginSecond]} />
        </>
      )}
    </View>
  );
}
