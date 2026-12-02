import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Check from 'lucide-react-native/icons/check';
import Lock from 'lucide-react-native/icons/lock';
import { colors } from '../../../theme';
import type { BoardNode } from '../../../utils/pathBoard';
import { NODE_SIZE, type Point } from '../boardLayout';
import { ModuleKindIcon } from '../ModuleKindIcon';
import { PulseHalo } from './PulseHalo';
import { RotatingRays } from './RotatingRays';
import { styles, ICON_SIZE, ICON_STROKE, CHECK_SIZE, LOCK_SIZE, nodeShadow, type NodeLook } from './PathNode.styles';

const ICON_COLOR: Record<NodeLook, string> = {
  completed: colors.pathGreen,
  available: colors.white,
  'in-progress': colors.pathOnYellow,
  locked: colors.pathLockedIcon,
  'locked-deep': colors.pathLockedDeepIcon,
};

/**
 * Moduł na planszy. Wygląd wg stanu (CSS z Figmy 01.12.2026):
 * ukończony – biały z zieloną ramką i ✓; dostępny – niebieski z falą pulsu;
 * rozpoczęty – żółty z kręcącymi się promieniami; zablokowany – szary
 * z kłódką (w zablokowanym rozdziale – „wypukły” szary, bez kłódki).
 * Badge rysuje osobna warstwa nad wszystkimi modułami (NodeBadge).
 */
export function PathNode({
  node,
  center,
  chapterLocked,
  onPress,
}: {
  node: BoardNode;
  center: Point;
  chapterLocked: boolean;
  onPress: () => void;
}) {
  const [pressed, setPressed] = useState(false);
  const look: NodeLook = node.state === 'locked' ? (chapterLocked ? 'locked-deep' : 'locked') : node.state;

  return (
    <View style={[styles.anchor, { left: center.x - NODE_SIZE / 2, top: center.y - NODE_SIZE / 2 }]}>
      <View style={styles.center} pointerEvents="none">
        {look === 'in-progress' && <RotatingRays />}
        {look === 'available' && <PulseHalo />}
      </View>

      <Pressable
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={node.module.title}
        style={styles.pressable}
      >
        <View style={[styles.circle, styles[look], { boxShadow: nodeShadow(look, pressed) }, pressed && styles.pressed]}>
          <ModuleKindIcon kind={node.module.kind} size={ICON_SIZE} color={ICON_COLOR[look]} strokeWidth={ICON_STROKE} />
        </View>

        {look === 'completed' && (
          <View style={[styles.corner, styles.cornerDone]}>
            <Check size={CHECK_SIZE} color={colors.white} strokeWidth={3} />
          </View>
        )}
        {look === 'locked' && (
          <View style={[styles.corner, styles.cornerLocked]}>
            <Lock size={LOCK_SIZE} color={colors.pathLockedIcon} strokeWidth={2.2} />
          </View>
        )}
      </Pressable>
    </View>
  );
}
