import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Field, SelectInput, TextInput } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';
import { routes } from '@/lib/routes';
import type { ManagedUser, Role } from '@/types';

export const roleLabel: Record<Role, string> = { admin: 'Administrador', comercial: 'Comercial' };
const roleHint: Record<Role, string> = {
    admin: 'Gere galeria, notícias e utilizadores.',
    comercial: 'Gere galeria e notícias. Não vê os utilizadores.',
};

/** Convidar um novo utilizador (user = null) ou alterar o nome e o perfil de um existente. */
export function UserFormModal({ user, onClose }: { user: ManagedUser | null; onClose: () => void }) {
    const form = useForm<{ name: string; email: string; role: Role; _method?: 'put' }>({
        name: user?.name ?? '',
        email: user?.email ?? '',
        role: user?.role ?? 'comercial',
        ...(user ? { _method: 'put' as const } : {}),
    });
    const { data, setData, errors, processing } = form;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(user ? routes.admin.user(user.id) : routes.admin.users, { preserveScroll: true, onSuccess: onClose });
    };

    return (
        <Modal
            title={user ? 'Editar utilizador' : 'Convidar utilizador'}
            onClose={onClose}
            footer={
                <>
                    <Button variant="outline" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="user-form" loading={processing}>
                        {user ? 'Guardar' : 'Enviar convite'}
                    </Button>
                </>
            }
        >
            <form id="user-form" onSubmit={submit} className="grid gap-5" noValidate>
                <Field label="Nome" error={errors.name}>
                    {(id) => <TextInput id={id} autoFocus value={data.name} invalid={!!errors.name} onChange={(e) => setData('name', e.target.value)} />}
                </Field>
                <Field label="Email" error={errors.email} hint={user ? 'O email não se altera depois de criada a conta.' : 'O convite é enviado para este endereço.'}>
                    {(id) => <TextInput id={id} type="email" value={data.email} disabled={!!user} invalid={!!errors.email} onChange={(e) => setData('email', e.target.value)} />}
                </Field>
                <Field label="Perfil" error={errors.role} hint={roleHint[data.role]}>
                    {(id) => (
                        <SelectInput id={id} value={data.role} onChange={(e) => setData('role', e.target.value as Role)}>
                            {(Object.keys(roleLabel) as Role[]).map((r) => (
                                <option key={r} value={r}>
                                    {roleLabel[r]}
                                </option>
                            ))}
                        </SelectInput>
                    )}
                </Field>
            </form>
        </Modal>
    );
}
