import { useMemo } from 'react';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../../../theme';
import { styles, TARGET_CELL, LINE_WIDTH } from './GridBackground.styles';

/**
 * Lekka kratka pod planszą. Rysowana w treści przewijanej (przesuwa się
 * razem z nią). Bok kratki = szerokość / całkowita liczba kratek, więc
 * skrajne linie zawsze trafiają dokładnie w krawędzie ekranu.
 */
export function GridBackground({ width, height }: { width: number; height: number }) {
  const d = useMemo(() => {
    if (width <= 0 || height <= 0) return '';
    const columns = Math.max(1, Math.round(width / TARGET_CELL));
    const cell = width / columns;
    const half = LINE_WIDTH / 2;
    const parts: string[] = [];
    for (let i = 0; i <= columns; i++) {
      const x = Math.min(width - half, Math.max(half, i * cell));
      parts.push(`M${x} 0V${height}`);
    }
    for (let y = 0; y <= height; y += cell) parts.push(`M0 ${y}H${width}`);
    return parts.join('');
  }, [width, height]);

  return (
    <Svg width={width} height={height} style={styles.layer} pointerEvents="none">
      <Path d={d} stroke={colors.pathGrid} strokeWidth={LINE_WIDTH} />
    </Svg>
  );
}
