import { router } from '@inertiajs/react';
import { Ban, CheckCircle2, KeyRound, MailPlus, Pencil, Plus, Send, Users } from 'lucide-react';
import { useState } from 'react';
import { UserFormModal, roleLabel } from '@/components/admin/user-form-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { cn } from '@/lib/cn';
import { formatShortDate } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminUsersProps, ManagedUser, UserStatus } from '@/types';

const statusInfo: Record<UserStatus, { label: string; tone: 'green' | 'amber' | 'neutral' }> = {
    active: { label: 'Activo', tone: 'green' },
    invited: { label: 'Convite pendente', tone: 'amber' },
    inactive: { label: 'Desactivado', tone: 'neutral' },
};

export default function AdminUsers({ users }: AdminUsersProps) {
    const [editing, setEditing] = useState<ManagedUser | 'new' | null>(null);
    const [toggling, setToggling] = useState<ManagedUser | null>(null);
    const [busy, setBusy] = useState(false);

    const toggle = () => {
        if (!toggling) return;
        setBusy(true);
        router.put(routes.admin.user(toggling.id), { active: toggling.status === 'inactive' }, {
            preserveScroll: true,
            onFinish: () => {
                setBusy(false);
                setToggling(null);
            },
        });
    };

    const iconBtn = 'grid size-10 place-items-center rounded-full text-muted transition hover:bg-sand hover:text-forest';

    return (
        <AdminLayout
            title="Utilizadores"
            description="Quem pode entrar na área reservada. Os novos utilizadores recebem um convite por email para definirem a sua palavra-passe."
            actions={
                <Button onClick={() => setEditing('new')}>
                    <Plus className="size-4" /> Convidar utilizador
                </Button>
            }
        >
            {users.length === 0 ? (
                <EmptyState icon={Users} title="Ainda não há utilizadores" text="Convide a primeira pessoa da equipa.">
                    <Button onClick={() => setEditing('new')}>
                        <MailPlus className="size-4" /> Convidar utilizador
                    </Button>
                </EmptyState>
            ) : (
                <div className="overflow-hidden rounded-3xl border border-line bg-white">
                    <ul className="divide-y divide-line">
                        {users.map((u) => (
                            <li key={u.id} className={cn('flex flex-wrap items-center gap-4 px-5 py-4', u.status === 'inactive' && 'opacity-70')}>
                                <div className="min-w-0 flex-1 basis-60">
                                    <p className="truncate font-bold">
                                        {u.name} {u.is_self && <span className="text-sm font-normal text-muted">(você)</span>}
                                    </p>
                                    <p className="truncate text-sm text-muted">
                                        {u.email}
                                        {u.status === 'invited' && u.invited_at && ` · convidado a ${formatShortDate(u.invited_at)}`}
                                    </p>
                                </div>
                                <Badge tone={u.role === 'admin' ? 'blue' : 'neutral'}>{roleLabel[u.role]}</Badge>
                                <Badge tone={statusInfo[u.status].tone}>{statusInfo[u.status].label}</Badge>
                                <div className="flex gap-0.5">
                                    {u.status !== 'inactive' && !u.is_self && (
                                        <button
                                            type="button"
                                            onClick={() => router.post(routes.admin.userInvite(u.id), {}, { preserveScroll: true })}
                                            className={iconBtn}
                                            aria-label={u.status === 'invited' ? `Reenviar convite a ${u.name}` : `Enviar a ${u.name} ligação para repor a palavra-passe`}
                                            title={u.status === 'invited' ? 'Reenviar convite' : 'Repor palavra-passe (envia email)'}
                                        >
                                            {u.status === 'invited' ? <Send className="size-5" /> : <KeyRound className="size-5" />}
                                        </button>
                                    )}
                                    <button type="button" onClick={() => setEditing(u)} className={iconBtn} aria-label={`Editar ${u.name}`} title="Editar">
                                        <Pencil className="size-5" />
                                    </button>
                                    {!u.is_self && (
                                        <button
                                            type="button"
                                            onClick={() => setToggling(u)}
                                            className={cn(iconBtn, u.status !== 'inactive' && 'hover:bg-[#f6dedb] hover:text-danger')}
                                            aria-label={u.status === 'inactive' ? `Reactivar ${u.name}` : `Desactivar ${u.name}`}
                                            title={u.status === 'inactive' ? 'Reactivar' : 'Desactivar'}
                                        >
                                            {u.status === 'inactive' ? <CheckCircle2 className="size-5" /> : <Ban className="size-5" />}
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {editing && <UserFormModal user={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
            {toggling && (
                <ConfirmDialog
                    title={toggling.status === 'inactive' ? 'Reactivar utilizador?' : 'Desactivar utilizador?'}
                    message={toggling.status === 'inactive' ? `${toggling.name} volta a poder entrar na área reservada.` : `${toggling.name} deixa de poder entrar e a sessão aberta termina. As notícias e fotografias que publicou mantêm-se.`}
                    confirmLabel={toggling.status === 'inactive' ? 'Reactivar' : 'Desactivar'}
                    loading={busy}
                    onConfirm={toggle}
                    onCancel={() => setToggling(null)}
                />
            )}
        </AdminLayout>
    );
}
