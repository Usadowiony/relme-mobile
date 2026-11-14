import MessageSquareText from 'lucide-react-native/icons/message-square-text';
import type { IMessageConclusion } from '../../../../types/modules.types';
import { ConclusionCard } from '../../shared/ConclusionCard';
import { Callout } from '../../shared/Callout';
import { ReasonsList } from '../../shared/ReasonsList';
import { MessagePanel } from './MessagePanel';

// ─────────────────────────────────────────────────────────────
// Po błędnej odpowiedzi (styl przewodni, wzór: „Jak powinna wyglądać reakcja?”
// z Dziennika – Figmy dla Komunikatu JA brak, decyzja autora 14.11.2026):
// ┌──────────────────────────────────────────────┐
// │ (💬) Tak mogła brzmieć Twoja odpowiedź         │
// │ ┌ Gdy słyszę…, czuję…, bo…. Czy możemy…? ┐   │  ← z prawidłowych odpowiedzi
// │ Dlaczego to działa?  ✓ … ✓ …                  │
// │ [ widżet (opcjonalny) ]                       │
// └──────────────────────────────────────────────┘
// ─────────────────────────────────────────────────────────────

export function BetterMessageCard({
  conclusion,
  message,
}: {
  conclusion: IMessageConclusion;
  message: string;
}) {
  const { reasons, remember } = conclusion;

  return (
    <ConclusionCard title={conclusion.better_title} icon={MessageSquareText}>
      {!!message && <MessagePanel text={message} showLabel={false} />}
      <ReasonsList title={reasons.title} points={reasons.points} />
      <Callout value={remember} />
    </ConclusionCard>
  );
}
