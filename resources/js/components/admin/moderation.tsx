import { router } from '@inertiajs/react';
import { Check, Trash2, Undo2, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { FilterChips } from '@/components/ui/filter-chips';
import type { ModerationStatus } from '@/types';

export const modLabel: Record<ModerationStatus, string> = { pending: 'Pendentes', approved: 'Aprovados', rejected: 'Rejeitados' };

/** Separadores Pendentes / Aprovados / Rejeitados (com contagem) que recarregam a lista pelo servidor. */
export function StatusTabs({ url, value, counts }: { url: string; value: ModerationStatus; counts: Record<ModerationStatus, number> }) {
    return (
        <FilterChips
            className="mb-6"
            label="Estado"
            value={value}
            onChange={(status) => router.get(url, { status }, { preserveState: true, preserveScroll: true })}
            options={(['pending', 'approved', 'rejected'] as const).map((s) => ({ value: s, label: modLabel[s], count: counts[s] }))}
        />
    );
}

/** Aprovar / rejeitar / repor e apagar (com confirmação). `url` é o endereço do item. */
export function ModerationActions({ url, status, what, extra }: { url: string; status: ModerationStatus; what: string; extra?: React.ReactNode }) {
    const [confirm, setConfirm] = useState(false);
    const [busy, setBusy] = useState(false);
    const set = (s: ModerationStatus) => router.put(url, { status: s }, { preserveScroll: true });

    return (
        <div className="flex flex-wrap items-center gap-2">
            {status !== 'approved' && (
                <Button size="sm" onClick={() => set('approved')}>
                    <Check className="size-4" /> Aprovar
                </Button>
            )}
            {status === 'pending' && (
                <Button size="sm" variant="outline" onClick={() => set('rejected')}>
                    <X className="size-4" /> Rejeitar
                </Button>
            )}
            {status === 'approved' && (
                <Button size="sm" variant="outline" onClick={() => set('pending')}>
                    <Undo2 className="size-4" /> Retirar do site
                </Button>
            )}
            {status === 'rejected' && (
                <Button size="sm" variant="outline" onClick={() => set('pending')}>
                    <Undo2 className="size-4" /> Repor
                </Button>
            )}
            {extra}
            <button type="button" onClick={() => setConfirm(true)} aria-label={`Apagar ${what}`} title="Apagar" className="ml-auto grid size-9 place-items-center rounded-full text-muted hover:bg-[#f6dedb] hover:text-danger">
                <Trash2 className="size-5" />
            </button>
            {confirm && (
                <ConfirmDialog
                    title={`Apagar ${what}?`}
                    message="Esta acção é definitiva. Se só quer tirá-lo do site, use «Retirar do site» ou «Rejeitar»."
                    loading={busy}
                    onCancel={() => setConfirm(false)}
                    onConfirm={() => {
                        setBusy(true);
                        router.delete(url, { preserveScroll: true, onFinish: () => (setBusy(false), setConfirm(false)) });
                    }}
                />
            )}
        </div>
    );
}
