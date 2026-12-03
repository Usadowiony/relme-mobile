import type { ComponentType, ReactNode } from 'react';
import type { BlockType, BlockConfigMap } from '../../../types/modules.types';

// ─────────────────────────────────────────────────────────────
// Kontrakt bloku w odtwarzaczu modułu
//
// Odtwarzacz renderuje jeden blok na widok i trzyma stopkę:
//   [        Dalej        ]   ← domyślnie (cofanie: swipe w prawo)
// Dalej jest aktywne dopiero, gdy blok wywoła complete():
//   - blok wiedzy: od razu po wyświetleniu,
//   - ćwiczenie: dopiero po poprawnym rozwiązaniu.
// Ćwiczenie z własną logiką podmienia przyciski przez setFooter() albo
// chowa stopkę ('hidden') i trzyma przyciski w treści (Messenger: „Wyślij”,
// „Sprawdź dlaczego”, „Następna strona” / „Spróbuj ponownie” w karcie).
// Blok może też przypiąć do dołu ekranu własną treść ({ content }, np. panel
// „Treść odpowiedzi:” w Komunikacie JA) – sam dba wtedy o dolny odstęp (insets).
// Blok z podekranem (np. wyjaśnienie) przejmuje „wstecz” przez setBackHandler().
//
// Stan bloku (wybrane odpowiedzi, wynik) trzyma odtwarzacz per widok
// (state / setState), więc po „Wstecz” rozwiązane ćwiczenie wygląda tak,
// jak zostało rozwiązane. Uwaga: ten stan żyje tylko w pamięci sesji –
// po wznowieniu modułu widoki sprzed wznowienia mają completed = true,
// ale state = undefined (blok pokazuje wtedy stan „rozwiązane”).
// ─────────────────────────────────────────────────────────────

export type FooterTone = 'primary' | 'success' | 'danger';

export type FooterAction = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  tone?: FooterTone;
  /** Strzałka „›” przy prawej krawędzi (np. Dalej). */
  showChevron?: boolean;
};

export type BlockFooter = {
  /** Główny przycisk (zastępuje Dalej). */
  primary: FooterAction;
  /** Opcjonalny drugi przycisk nad głównym, np. „Sprawdź dlaczego”. */
  secondary?: FooterAction;
};

/** Własna treść przypięta do dołu ekranu zamiast przycisków stopki. */
export type BlockFooterContent = { content: ReactNode };

/**
 * Ustawienie stopki przez blok: własne przyciski, własna treść ({ content }),
 * 'hidden' (blok ma przyciski w treści, np. Messenger) albo null = domyślne Dalej.
 */
export type BlockFooterSetting = BlockFooter | BlockFooterContent | 'hidden' | null;

export type BlockProps<T extends BlockType = BlockType, S = unknown> = {
  /** Moduł, w którym jest widok (np. sondaż zapisuje głos po module + widoku). */
  moduleId: string;
  viewId: string;
  config: BlockConfigMap[T];
  /** Stan bloku zapamiętany przez odtwarzacz (undefined = pierwsze wejście). */
  state: S | undefined;
  setState: (state: S) => void;
  /** Widok był już zaliczony (powrót przez Wstecz albo wznowienie). */
  completed: boolean;
  /** Zalicza widok – odblokowuje domyślne Dalej. */
  complete: () => void;
  /** Przejście do następnego widoku (dla własnej stopki bloku). */
  goNext: () => void;
  /** Własne przyciski stopki, własna treść ({ content }); 'hidden' = bez stopki; null = domyślne Dalej. */
  setFooter: (footer: BlockFooterSetting) => void;
  /**
   * Przejmuje „wstecz” (swipe w prawo, systemowe wstecz Androida), np. z ekranu
   * wyjaśnienia z powrotem do wyniku. null = zwykłe cofnięcie do poprzedniego widoku.
   */
  setBackHandler: (handler: (() => void) | null) => void;
  /** Moduł był już ukończony – powtórka nic nie zapisuje. */
  isReplay: boolean;
  /** Wpisany, jeszcze niezapisany tekst: okno wyjścia z modułu o nim uprzedzi. */
  setUnsaved: (unsaved: boolean) => void;
};

export type BlockComponent<T extends BlockType = BlockType> = ComponentType<BlockProps<T, any>>;
