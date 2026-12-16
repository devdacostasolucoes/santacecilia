import { router } from '@inertiajs/react';
import { Inbox, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Field, SelectInput, TextArea } from '@/components/ui/field';
import { FilterChips } from '@/components/ui/filter-chips';
import { Modal } from '@/components/ui/modal';
import { formatDateTime } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { FeedbackMessage, FeedbackStatus, FeedbackType } from '@/types';

const typeLabel: Record<FeedbackType, string> = { reclamacao: 'Reclamação', sugestao: 'Sugestão', elogio: 'Elogio' };
const typeTone = { reclamacao: 'red', sugestao: 'blue', elogio: 'green' } as const;
const statusLabel: Record<FeedbackStatus, string> = { new: 'Nova', in_progress: 'Em análise', resolved: 'Resolvida' };
const statusTone = { new: 'amber', in_progress: 'blue', resolved: 'green' } as const;

interface Props {
    messages: FeedbackMessage[];
    filters: { status: FeedbackStatus | null; type: FeedbackType | null };
    counts: { all: number } & Record<FeedbackStatus, number>;
}

function Detail({ m, onClose }: { m: FeedbackMessage; onClose: () => void }) {
    const [status, setStatus] = useState<FeedbackStatus>(m.status);
    const [notes, setNotes] = useState(m.admin_notes ?? '');
    const [saving, setSaving] = useState(false);
    const [confirm, setConfirm] = useState(false);

    const save = () => {
        setSaving(true);
        router.put(routes.admin.feedbackItem(m.id), { status, admin_notes: notes }, { preserveScroll: true, onSuccess: onClose, onFinish: () => setSaving(false) });
    };

    return (
        <Modal
            title={`${typeLabel[m.type]} · ${m.reference}`}
            onClose={onClose}
            footer={
                <>
                    <Button variant="outline" onClick={() => setConfirm(true)} className="mr-auto">
                        <Trash2 className="size-4" /> Apagar
                    </Button>
                    <Button variant="outline" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button loading={saving} onClick={save}>
                        Guardar
                    </Button>
                </>
            }
        >
            <p className="text-sm text-muted">{formatDateTime(m.created_at)}</p>
            <h3 className="mt-1 text-xl font-bold">{m.subject}</h3>
            <p className="mt-3 rounded-2xl bg-sand p-4 break-words whitespace-pre-line">{m.message}</p>
            <p className="mt-3 text-sm">
                <strong>De:</strong> {m.name || 'Anónimo'} · <strong>Contacto:</strong> {m.contact || 'não indicado'}
            </p>
            <div className="mt-5 grid gap-4">
                <Field label="Estado">
                    {(id) => (
                        <SelectInput id={id} value={status} onChange={(e) => setStatus(e.target.value as FeedbackStatus)}>
                            {(Object.keys(statusLabel) as FeedbackStatus[]).map((s) => (
                                <option key={s} value={s}>
                                    {statusLabel[s]}
                                </option>
                            ))}
                        </SelectInput>
                    )}
                </Field>
                <Field label="Notas internas" hint="Só visíveis para a administração: o que foi feito, quem contactou…">
                    {(id) => <TextArea id={id} rows={4} value={notes} maxLength={4000} onChange={(e) => setNotes(e.target.value)} />}
                </Field>
            </div>
            {confirm && (
                <ConfirmDialog
                    title="Apagar mensagem?"
                    message="É apagada de forma definitiva, com as notas internas."
                    onCancel={() => setConfirm(false)}
                    onConfirm={() => router.delete(routes.admin.feedbackItem(m.id), { preserveScroll: true, onSuccess: onClose })}
                />
            )}
        </Modal>
    );
}

export default function AdminFeedback({ messages, filters, counts }: Props) {
    const [open, setOpen] = useState<FeedbackMessage | null>(null);
    const go = (next: Record<string, string>) => {
        const q = { status: filters.status ?? '', type: filters.type ?? '', ...next };
        router.get(routes.admin.feedback, Object.fromEntries(Object.entries(q).filter(([, v]) => v !== '')), { preserveState: true, preserveScroll: true });
    };

    return (
        <AdminLayout title="Reclamações e sugestões" description="Mensagens privadas enviadas pelo público. Só os administradores as veem. Cada uma tem um código de referência.">
            <div className="mb-6 flex flex-wrap items-center gap-3">
                <FilterChips
                    label="Estado"
                    value={filters.status ?? 'all'}
                    onChange={(v) => go({ status: v === 'all' ? '' : v })}
                    options={[{ value: 'all', label: 'Todas', count: counts.all }, ...(['new', 'in_progress', 'resolved'] as const).map((s) => ({ value: s, label: statusLabel[s], count: counts[s] }))]}
                />
                <SelectInput aria-label="Tipo" className="w-auto" value={filters.type ?? ''} onChange={(e) => go({ type: e.target.value })}>
                    <option value="">Todos os tipos</option>
                    {(Object.keys(typeLabel) as FeedbackType[]).map((t) => (
                        <option key={t} value={t}>
                            {typeLabel[t]}
                        </option>
                    ))}
                </SelectInput>
            </div>

            {messages.length === 0 ? (
                <EmptyState icon={Inbox} title="Caixa vazia" text="Quando alguém enviar uma reclamação, sugestão ou elogio, aparece aqui." />
            ) : (
                <div className="overflow-hidden rounded-3xl border border-line bg-white">
                    <ul className="divide-y divide-line">
                        {messages.map((m) => (
                            <li key={m.id}>
                                <button type="button" onClick={() => setOpen(m)} className="flex w-full flex-wrap items-center gap-3 px-5 py-4 text-left hover:bg-cream">
                                    <div className="min-w-0 flex-1 basis-64">
                                        <p className="truncate font-bold">{m.subject}</p>
                                        <p className="truncate text-sm text-muted">
                                            {m.reference} · {m.name || 'Anónimo'} · {formatDateTime(m.created_at)}
                                        </p>
                                    </div>
                                    <Badge tone={typeTone[m.type]}>{typeLabel[m.type]}</Badge>
                                    <Badge tone={statusTone[m.status]}>{statusLabel[m.status]}</Badge>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {open && <Detail key={open.id} m={open} onClose={() => setOpen(null)} />}
        </AdminLayout>
    );
}
