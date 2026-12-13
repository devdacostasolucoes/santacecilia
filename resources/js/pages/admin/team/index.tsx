import { router } from '@inertiajs/react';
import { Eye, EyeOff, FileText, Pencil, Plus, Trash2, UserRound } from 'lucide-react';
import { useState } from 'react';
import { TeamFormModal } from '@/components/admin/team-form-modal';
import { memberName } from '@/components/public/member-card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminTeamProps, TeamMember } from '@/types';

export default function AdminTeam({ members, departments }: AdminTeamProps) {
    const [editing, setEditing] = useState<TeamMember | 'new' | null>(null);
    const [deleting, setDeleting] = useState<TeamMember | null>(null);
    const [busy, setBusy] = useState(false);

    const toggle = (m: TeamMember) => router.put(routes.admin.teamMember(m.id), { published: !m.published }, { preserveScroll: true });
    const remove = () => {
        if (!deleting) return;
        setBusy(true);
        router.delete(routes.admin.teamMember(deleting.id), {
            preserveScroll: true,
            onFinish: () => {
                setBusy(false);
                setDeleting(null);
            },
        });
    };
    const iconBtn = 'grid size-10 place-items-center rounded-full text-muted transition hover:bg-sand hover:text-forest';

    return (
        <AdminLayout
            title="Equipa"
            description="Médicos e direcção que aparecem na página Equipa do site: fotografia, especialidade, experiência e currículo."
            actions={
                <Button onClick={() => setEditing('new')}>
                    <Plus className="size-4" /> Adicionar profissional
                </Button>
            }
        >
            {members.length === 0 ? (
                <EmptyState icon={UserRound} title="Ainda não há profissionais" text="Adicione o primeiro: nome, especialidade e, se quiser, fotografia e currículo.">
                    <Button onClick={() => setEditing('new')}>
                        <Plus className="size-4" /> Adicionar profissional
                    </Button>
                </EmptyState>
            ) : (
                <div className="overflow-hidden rounded-3xl border border-line bg-white">
                    <ul className="divide-y divide-line">
                        {members.map((m) => (
                            <li key={m.id} className={cn('flex flex-wrap items-center gap-4 px-5 py-4', !m.published && 'opacity-75')}>
                                <Avatar name={m.name} src={m.photo_url} className="size-14 shrink-0 text-lg" />
                                <div className="min-w-0 flex-1 basis-60">
                                    <button type="button" onClick={() => setEditing(m)} className="block max-w-full truncate text-left font-display text-lg font-bold hover:text-teal">
                                        {memberName(m)}
                                    </button>
                                    <p className="truncate text-sm text-muted">
                                        {m.role} · {m.department}
                                    </p>
                                </div>
                                {m.cv_url && (
                                    <Badge tone="blue">
                                        <FileText className="size-3.5" aria-hidden /> Currículo
                                    </Badge>
                                )}
                                <Badge tone={m.published ? 'green' : 'neutral'}>{m.published ? 'Visível' : 'Oculto'}</Badge>
                                <div className="flex gap-0.5">
                                    <button type="button" onClick={() => toggle(m)} className={iconBtn} aria-label={m.published ? `Ocultar ${m.name}` : `Mostrar ${m.name}`} title={m.published ? 'Ocultar do site' : 'Mostrar no site'}>
                                        {m.published ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                                    </button>
                                    <button type="button" onClick={() => setEditing(m)} className={iconBtn} aria-label={`Editar ${m.name}`} title="Editar">
                                        <Pencil className="size-5" />
                                    </button>
                                    <button type="button" onClick={() => setDeleting(m)} className={cn(iconBtn, 'hover:bg-[#f6dedb] hover:text-danger')} aria-label={`Remover ${m.name}`} title="Remover">
                                        <Trash2 className="size-5" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {editing && <TeamFormModal key={editing === 'new' ? 'new' : editing.id} member={editing === 'new' ? null : editing} departments={departments} onClose={() => setEditing(null)} />}
            {deleting && <ConfirmDialog title="Remover profissional?" message={`«${deleting.name}» é apagado de forma definitiva, com a fotografia e o currículo. Se só quer escondê-lo, use «Ocultar».`} loading={busy} onConfirm={remove} onCancel={() => setDeleting(null)} />}
        </AdminLayout>
    );
}
