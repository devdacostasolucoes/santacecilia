import { router } from '@inertiajs/react';
import { Download, MessageCircle, Phone, Trash2, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { SelectInput } from '@/components/ui/field';
import { FilterChips } from '@/components/ui/filter-chips';
import { formatDateTime } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { Registration, RegistrationStatus } from '@/types';

const label: Record<RegistrationStatus, string> = { new: 'Nova', contacted: 'Contactada', confirmed: 'Confirmada', cancelled: 'Cancelada' };
const tone = { new: 'amber', contacted: 'blue', confirmed: 'green', cancelled: 'neutral' } as const;

interface Props {
    registrations: Registration[];
    filters: { status: RegistrationStatus | null; course: number | null };
    counts: { all: number } & Record<RegistrationStatus, number>;
    courses: Array<{ id: number; title: string }>;
}

const wa = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '').replace(/^(?=9\d{8}$)/, '244')}`;

export default function AdminRegistrations({ registrations, filters, counts, courses }: Props) {
    const [deleting, setDeleting] = useState<Registration | null>(null);
    const [busy, setBusy] = useState(false);
    const query = (next: Partial<{ status: string; course: string }>) => {
        const q = { status: filters.status ?? '', course: filters.course ? String(filters.course) : '', ...next };
        return Object.fromEntries(Object.entries(q).filter(([, v]) => v !== ''));
    };
    const go = (next: Partial<{ status: string; course: string }>) => router.get(routes.admin.registrations, query(next), { preserveState: true, preserveScroll: true });
    const exportUrl = `${routes.admin.registrationsExport}?${new URLSearchParams(query({}) as Record<string, string>)}`;

    return (
        <AdminLayout
            title="Inscrições"
            description="Pessoas que se inscreveram nas formações ou pediram aviso da próxima turma. Contacte-as e vá actualizando o estado."
            actions={
                <a href={exportUrl} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-forest/25 px-5 font-bold text-forest transition hover:-translate-y-0.5 hover:border-forest hover:bg-mint">
                    <Download className="size-4" aria-hidden /> Exportar CSV
                </a>
            }
        >
            <div className="mb-6 flex flex-wrap items-center gap-3">
                <FilterChips
                    label="Estado"
                    value={filters.status ?? 'all'}
                    onChange={(v) => go({ status: v === 'all' ? '' : v })}
                    options={[{ value: 'all', label: 'Todas', count: counts.all }, ...(['new', 'contacted', 'confirmed', 'cancelled'] as const).map((s) => ({ value: s, label: label[s], count: counts[s] }))]}
                />
                <SelectInput aria-label="Formação" className="max-w-72" value={filters.course ?? ''} onChange={(e) => go({ course: e.target.value })}>
                    <option value="">Todas as formações</option>
                    {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.title}
                        </option>
                    ))}
                </SelectInput>
            </div>

            {registrations.length === 0 ? (
                <EmptyState icon={UserCheck} title="Sem inscrições" text="Quando alguém se inscrever numa formação, aparece aqui." />
            ) : (
                <ul className="grid gap-3">
                    {registrations.map((r) => (
                        <li key={r.id} className="rounded-3xl border border-line bg-white p-5">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="font-display text-lg font-bold">{r.name}</p>
                                    <p className="text-sm text-muted">
                                        {r.course_title} · {formatDateTime(r.created_at)}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {r.waitlist && <Badge tone="blue">Lista de espera</Badge>}
                                    <Badge tone={tone[r.status]}>{label[r.status]}</Badge>
                                </div>
                            </div>
                            <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                                <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1.5 font-bold text-teal hover:underline">
                                    <Phone className="size-4" aria-hidden /> {r.phone}
                                </a>
                                <a href={wa(r.phone)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-wa hover:underline">
                                    <MessageCircle className="size-4" aria-hidden /> WhatsApp
                                </a>
                                {r.email && (
                                    <a href={`mailto:${r.email}`} className="break-all text-muted hover:underline">
                                        {r.email}
                                    </a>
                                )}
                            </p>
                            {r.notes && <p className="mt-2 rounded-xl bg-sand px-3 py-2 text-sm">{r.notes}</p>}
                            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                                <label className="flex items-center gap-2 text-sm font-bold">
                                    Estado
                                    <SelectInput className="w-auto py-2" value={r.status} onChange={(e) => router.put(routes.admin.registration(r.id), { status: e.target.value }, { preserveScroll: true })}>
                                        {(Object.keys(label) as RegistrationStatus[]).map((s) => (
                                            <option key={s} value={s}>
                                                {label[s]}
                                            </option>
                                        ))}
                                    </SelectInput>
                                </label>
                                <button type="button" onClick={() => setDeleting(r)} aria-label={`Apagar inscrição de ${r.name}`} title="Apagar" className="ml-auto grid size-9 place-items-center rounded-full text-muted hover:bg-[#f6dedb] hover:text-danger">
                                    <Trash2 className="size-5" />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {deleting && (
                <ConfirmDialog
                    title="Apagar inscrição?"
                    message={`Os dados de ${deleting.name} são apagados de forma definitiva. Se só desistiu, mude o estado para «Cancelada».`}
                    loading={busy}
                    onCancel={() => setDeleting(null)}
                    onConfirm={() => {
                        setBusy(true);
                        router.delete(routes.admin.registration(deleting.id), { preserveScroll: true, onFinish: () => (setBusy(false), setDeleting(null)) });
                    }}
                />
            )}
        </AdminLayout>
    );
}
