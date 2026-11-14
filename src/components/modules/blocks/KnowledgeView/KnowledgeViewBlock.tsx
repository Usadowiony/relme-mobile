import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import type { BlockProps } from '../types';
import { KnowledgeElement } from './KnowledgeElement';
import { elementGap, isEmptyElement, readElements } from './knowledgeFlow';
import { styles } from './KnowledgeViewBlock.styles';

// ─────────────────────────────────────────────────────────────
// Blok wiedzy „Widok wiedzy” (knowledge-view) – w pasku „ETAP n • DAWKA WIEDZY”.
// Dowolna lista elementów ułożona w panelu (nagłówki, akapity, tekst
// z grafiką, nagłówek z ikoną, lista, kroki, widżet, przykład rozmowy).
// Sam odczyt – widok zalicza się od razu, na dole zwykłe „Dalej” odtwarzacza.
// ─────────────────────────────────────────────────────────────

export function KnowledgeViewBlock({ config, complete }: BlockProps<'knowledge-view'>) {
  useEffect(() => {
    complete();
  }, [complete]);

  const elements = useMemo(() => readElements(config.elements).filter((el) => !isEmptyElement(el)), [config.elements]);

  return (
    <View style={styles.container}>
      {elements.map((el, i) => (
        <View key={el.id} style={i > 0 && { marginTop: elementGap(elements[i - 1], el) }}>
          <KnowledgeElement element={el} />
        </View>
      ))}
    </View>
  );
}
