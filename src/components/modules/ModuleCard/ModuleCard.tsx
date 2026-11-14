import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import type { ModuleListEntry, ModuleStatus } from '../../../api/modulesApi';
import { styles, pillColors } from './ModuleCard.styles';

/** Karta modułu na liście: status, tytuł, opis. */
export function ModuleCard({ entry, onPress }: { entry: ModuleListEntry; onPress: () => void }) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      accessibilityRole="button"
    >
      <View style={[styles.card, pressed && styles.cardPressed]}>
        <StatusPill status={entry.status} />
        <Text style={styles.title}>{entry.title}</Text>
        {!!entry.description && <Text style={styles.description}>{entry.description}</Text>}
      </View>
    </Pressable>
  );
}

function statusLabel(status: ModuleStatus): string {
  switch (status.kind) {
    case 'new':
      return 'Nowy';
    case 'in-progress':
      return `W trakcie · ${status.currentIndex + 1} z ${status.totalViews}`;
    case 'completed':
      return 'Ukończony ✓';
  }
}

function StatusPill({ status }: { status: ModuleStatus }) {
  const { text, background } = pillColors[status.kind];
  return (
    <View style={[styles.pill, { backgroundColor: background }]}>
      <Text style={[styles.pillText, { color: text }]}>{statusLabel(status)}</Text>
    </View>
  );
}
