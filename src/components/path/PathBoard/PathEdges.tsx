import Svg, { Line } from 'react-native-svg';
import type { Board } from '../../../utils/pathBoard';
import { NODE_SIZE, type BoardLayout } from '../boardLayout';
import { styles, EDGE_COLORS, EDGE_WIDTH, EDGE_DASH, EDGE_GAP } from './PathEdges.styles';

/**
 * Linie między modułami (jedna warstwa SVG na całą planszę):
 * ukończone – ciągła zielona; do dostępnego – przerywana niebieska;
 * do rozpoczętego – przerywana żółta; do zablokowanego – przerywana szara.
 * Linia kończy się przed krawędzią koła.
 */
export function PathEdges({ board, layout }: { board: Board; layout: BoardLayout }) {
  const trim = NODE_SIZE / 2 + EDGE_GAP;

  return (
    <Svg width={layout.width} height={layout.contentHeight} style={styles.layer} pointerEvents="none">
      {board.chapters.flatMap((chapter) =>
        chapter.edges.map((edge) => {
          const a = layout.nodeCenters[edge.from.id];
          const b = layout.nodeCenters[edge.to.id];
          if (!a || !b) return null;
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          if (len <= trim * 2) return null;
          const ux = (b.x - a.x) / len;
          const uy = (b.y - a.y) / len;
          return (
            <Line
              key={`${edge.from.id}>${edge.to.id}`}
              x1={a.x + ux * trim}
              y1={a.y + uy * trim}
              x2={b.x - ux * trim}
              y2={b.y - uy * trim}
              stroke={EDGE_COLORS[edge.style]}
              strokeWidth={EDGE_WIDTH}
              strokeDasharray={edge.style === 'done' ? undefined : EDGE_DASH}
            />
          );
        }),
      )}
    </Svg>
  );
}
