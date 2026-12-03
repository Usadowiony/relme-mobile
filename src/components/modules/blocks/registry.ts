import type { BlockType } from '../../../types/modules.types';
import type { ScreenBackgroundVariant } from '../../ui/ScreenBackground';
import type { BlockComponent } from './types';
import { BehavioralContrastBlock } from './BehavioralContrast';
import { CommunityPollBlock } from './CommunityPoll';
import { IMessageBlock } from './IMessage';
import { KnowledgeViewBlock } from './KnowledgeView';
import { MessengerBlock } from './Messenger';
import { OpenQuestionBlock } from './OpenQuestion';
import { PatternDetectorBlock } from './PatternDetector';
import { QuizBlock } from './Quiz';
import { ThoughtRecordBlock } from './ThoughtRecord';

// ─────────────────────────────────────────────────────────────
// Rejestr bloków: block_type → definicja (komponent + tło ekranu).
// Nowy blok: folder w blocks/ (komponent + .styles.ts) i wpis poniżej.
// Typ bez wpisu odtwarzacz pokazuje jako UnsupportedBlock.
// ─────────────────────────────────────────────────────────────

export type BlockDefinition<T extends BlockType> = {
  Component: BlockComponent<T>;
  /** Tło całego ekranu za blokiem (domyślnie białe). */
  background?: ScreenBackgroundVariant;
};

export const BLOCK_REGISTRY: { [T in BlockType]?: BlockDefinition<T> } = {
  'knowledge-behavioral-contrast': {
    Component: BehavioralContrastBlock,
    background: 'neutralGradient',
  },
  'exercise-poll': {
    Component: CommunityPollBlock,
    background: 'neutral',
  },
  'exercise-messenger': {
    Component: MessengerBlock,
    background: 'neutral',
  },
  'exercise-thought-record': {
    Component: ThoughtRecordBlock,
    background: 'neutral',
  },
  'exercise-i-message': {
    Component: IMessageBlock,
    background: 'neutral',
  },
  'exercise-pattern-detector': {
    Component: PatternDetectorBlock,
    background: 'neutral',
  },
  // Zrzut autora 14.11.2026: białe tło (domyślne).
  'exercise-quiz': {
    Component: QuizBlock,
  },
  // Mockup „Dawka wiedzy”: białe tło (domyślne), stopka = zwykłe „Dalej”.
  'knowledge-view': {
    Component: KnowledgeViewBlock,
  },
  // T8.2, wg docs/rozwoj M6: jasne tło, bez karty.
  'exercise-open-question': {
    Component: OpenQuestionBlock,
    background: 'neutral',
  },
};

export function getBlockDefinition<T extends BlockType>(type: T): BlockDefinition<T> | null {
  return (BLOCK_REGISTRY[type] as BlockDefinition<T> | undefined) ?? null;
}
