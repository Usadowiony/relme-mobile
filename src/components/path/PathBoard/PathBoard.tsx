import { View } from 'react-native';
import type { Board, BoardChapter, BoardNode } from '../../../utils/pathBoard';
import { GridBackground } from '../../ui/GridBackground';
import type { BoardLayout } from '../boardLayout';
import { NodeBadge } from '../NodeBadge';
import { PathNode } from '../PathNode';
import { ChapterHeader } from './ChapterHeader';
import { PathEdges } from './PathEdges';
import { styles } from './PathBoard.styles';

/**
 * Treść przewijanej planszy: kratka, nagłówki rozdziałów, linie, moduły
 * i – na samej górze – badge (nie może go przykryć moduł niżej).
 * Wszystko ustawione bezwzględnie wg `layout` (boardLayout.ts).
 */
export function PathBoard({
  board,
  layout,
  onPressNode,
}: {
  board: Board;
  layout: BoardLayout;
  onPressNode: (chapter: BoardChapter, node: BoardNode) => void;
}) {
  const badgeTarget = (() => {
    if (!board.badge) return null;
    for (const chapter of board.chapters) {
      const node = chapter.nodes.find((n) => n.id === board.badge?.nodeId);
      if (node) return { chapter, node };
    }
    return null;
  })();

  return (
    <View style={[styles.root, { width: layout.width, height: layout.contentHeight }]}>
      <GridBackground width={layout.width} height={layout.contentHeight} />

      {board.chapters.map((chapter, i) => (
        <ChapterHeader key={chapter.id} chapter={chapter} top={layout.chapterTops[i]} />
      ))}

      <PathEdges board={board} layout={layout} />

      {board.chapters.map((chapter) =>
        chapter.nodes.map((node) => (
          <PathNode
            key={node.id}
            node={node}
            center={layout.nodeCenters[node.id]}
            chapterLocked={chapter.state === 'locked'}
            onPress={() => onPressNode(chapter, node)}
          />
        )),
      )}

      {board.badge && badgeTarget && (
        <NodeBadge
          label={board.badge.label}
          center={layout.nodeCenters[badgeTarget.node.id]}
          onPress={() => onPressNode(badgeTarget.chapter, badgeTarget.node)}
        />
      )}
    </View>
  );
}
