import { useEffect, useState } from 'react';
import { BackHandler, Pressable, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import ListChecks from 'lucide-react-native/icons/list-checks';
import Lock from 'lucide-react-native/icons/lock';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import { colors } from '../../../theme';
import { MODULE_KIND_LABELS } from '../../../types/paths.types';
import type { BoardChapter, BoardNode } from '../../../utils/pathBoard';
import { ModuleKindIcon } from '../ModuleKindIcon';
import {
  styles,
  OPEN_MS,
  CLOSE_MS,
  OFFSCREEN,
  CLOSE_DISTANCE,
  CLOSE_VELOCITY,
  CHIP_ICON,
  HEADER_ICON,
  INFO_ICON,
} from './ModuleSheet.styles';

export type SheetTarget = { chapter: BoardChapter; node: BoardNode; lockedReason: string | null };

const steps = (n: number) => {
  const tens = n % 100;
  const last = n % 10;
  if (n === 1) return '1 krok';
  if (last >= 2 && last <= 4 && (tens < 12 || tens > 14)) return `${n} kroki`;
  return `${n} kroków`;
};

/**
 * Podgląd modułu wysuwany od dołu (układ wg mockupu autora 01.12.2026):
 * ikona typu, „ROZDZIAŁ n · MODUŁ k Z m”, tytuł, chipy (typ, liczba kroków),
 * opis i przycisk zależny od stanu. Zablokowany: zamiast przycisku – co
 * trzeba najpierw ukończyć. Ukończony: „Powtórz” (powtórka nie zmienia postępu).
 * Leży nad planszą, ale pod dolnym paskiem zakładek. Zamknięcie: tło,
 * przeciągnięcie w dół, systemowe „wstecz”.
 */
export function ModuleSheet({
  target,
  onClose,
  onOpenModule,
}: {
  target: SheetTarget | null;
  onClose: () => void;
  onOpenModule: (node: BoardNode) => void;
}) {
  // Treść zostaje na czas animacji zamykania.
  const [shown, setShown] = useState<SheetTarget | null>(target);
  const offset = useSharedValue(OFFSCREEN);
  const backdrop = useSharedValue(0);

  useEffect(() => {
    if (target) {
      setShown(target);
      offset.value = withTiming(0, { duration: OPEN_MS, easing: Easing.out(Easing.cubic) });
      backdrop.value = withTiming(1, { duration: OPEN_MS });
    } else {
      offset.value = withTiming(OFFSCREEN, { duration: CLOSE_MS, easing: Easing.in(Easing.cubic) }, (done) => {
        if (done) scheduleOnRN(setShown, null);
      });
      backdrop.value = withTiming(0, { duration: CLOSE_MS });
    }
  }, [target, offset, backdrop]);

  useEffect(() => {
    if (!target) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => sub.remove();
  }, [target, onClose]);

  const pan = usePanGesture({
    activeOffsetY: [-10, 10],
    runOnJS: true,
    onUpdate: (e) => {
      offset.value = Math.max(0, e.translationY);
    },
    onDeactivate: (e) => {
      if (!e.canceled && (e.translationY > CLOSE_DISTANCE || e.velocityY > CLOSE_VELOCITY)) onClose();
      else offset.value = withSpring(0, { damping: 22, stiffness: 260 });
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));
  const backdropStyle = useAnimatedStyle(() => ({ opacity: backdrop.value }));

  if (!shown) return null;
  const { chapter, node, lockedReason } = shown;
  const total = chapter.nodes.length;
  const look = node.state;

  return (
    <View style={styles.overlay} pointerEvents={target ? 'auto' : 'none'}>
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={styles.fill} onPress={onClose} accessibilityLabel="Zamknij podgląd modułu" />
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.sheet, sheetStyle]}>
          <View style={styles.handle} />

          <View style={styles.headerRow}>
            <View style={[styles.iconCircle, styles[`icon_${look}`]]}>
              <ModuleKindIcon
                kind={node.module.kind}
                size={HEADER_ICON}
                color={look === 'available' ? colors.white : look === 'in-progress' ? colors.pathOnYellow : look === 'completed' ? colors.pathGreen : colors.pathLockedIcon}
              />
            </View>
            <View style={styles.headerText}>
              <Text style={styles.kicker}>
                Rozdział {chapter.index + 1} · Moduł {node.number} z {total}
              </Text>
              <Text style={styles.title}>{node.module.title}</Text>
            </View>
          </View>

          <View style={styles.chips}>
            <View style={[styles.chip, styles.chipKind]}>
              <ModuleKindIcon kind={node.module.kind} size={CHIP_ICON} color={colors.pathBlueDark} strokeWidth={2.2} />
              <Text style={[styles.chipText, styles.chipKindText]}>{MODULE_KIND_LABELS[node.module.kind]}</Text>
            </View>
            {node.module.totalViews > 0 && (
              <View style={styles.chip}>
                <ListChecks size={CHIP_ICON} color={colors.pathLockedTitle} strokeWidth={2.2} />
                <Text style={styles.chipText}>{steps(node.module.totalViews)}</Text>
              </View>
            )}
          </View>

          {!!node.module.description && <Text style={styles.description}>{node.module.description}</Text>}

          {look === 'in-progress' && (
            <Text style={styles.note}>
              Zaliczone kroki: {Math.round(node.fraction * node.module.totalViews)} z {node.module.totalViews}. Moduł otworzy się tam, gdzie przerwano.
            </Text>
          )}
          {look === 'completed' && (
            <View style={styles.doneRow}>
              <CircleCheck size={INFO_ICON} color={colors.pathGreen} strokeWidth={2.2} />
              <Text style={styles.doneText}>Ukończony. Możesz go powtórzyć – powtórka nie zmieni Twojego postępu.</Text>
            </View>
          )}

          {look === 'locked' ? (
            <View style={styles.lockedBox}>
              <Lock size={INFO_ICON} color={colors.pathLockedLabel} strokeWidth={2.2} />
              <Text style={styles.lockedText}>{lockedReason}</Text>
            </View>
          ) : (
            <Pressable onPress={() => onOpenModule(node)} accessibilityRole="button">
              {({ pressed }) => (
                <View style={[styles.cta, styles[`cta_${look}`], pressed && styles.ctaPressed]}>
                  <Text style={[styles.ctaText, styles[`ctaText_${look}`]]}>
                    {look === 'in-progress' ? 'Kontynuuj' : look === 'completed' ? 'Powtórz moduł' : 'Rozpocznij'}
                  </Text>
                </View>
              )}
            </Pressable>
          )}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}
