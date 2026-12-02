import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { stateLabel } from '@/lib/format';
import type { PublishState } from '@/types';

type Tone = 'neutral' | 'green' | 'blue' | 'amber' | 'red';

const tones: Record<Tone, string> = {
    neutral: 'bg-sand text-muted',
    green: 'bg-mint text-teal-d',
    blue: 'bg-[#dcebf6] text-ocean',
    amber: 'bg-[#fcebcb] text-[#8a5a0a]',
    red: 'bg-[#f6dedb] text-danger',
};

export function Badge({ tone = 'neutral', className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
    return <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap', tones[tone], className)}>{children}</span>;
}

const stateTone: Record<PublishState, Tone> = { draft: 'neutral', scheduled: 'blue', published: 'green' };

/** Rascunho / Agendada / Publicada. */
export function StatusBadge({ state }: { state: PublishState }) {
    return <Badge tone={stateTone[state]}>{stateLabel[state]}</Badge>;
}
