import { useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { PasswordFields } from '@/components/admin/password-fields';
import { Button } from '@/components/ui/button';
import { Field, TextInput } from '@/components/ui/field';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';

export default function Account() {
    const [done, setDone] = useState(false);
    const form = useForm({ current_password: '', password: '', password_confirmation: '', _method: 'put' as const });
    const { data, setData, errors, processing } = form;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(routes.admin.account, {
            preserveScroll: true,
            onSuccess: () => {
                setDone(true);
                form.reset();
            },
        });
    };

    return (
        <AdminLayout title="A minha conta" description="Altere a sua palavra-passe.">
            <form onSubmit={submit} className="grid max-w-lg gap-5 rounded-3xl border border-line bg-white p-6 sm:p-8" noValidate>
                <Field label="Palavra-passe actual" error={errors.current_password}>
                    {(id) => <TextInput id={id} type="password" autoComplete="current-password" value={data.current_password} invalid={!!errors.current_password} onChange={(e) => setData('current_password', e.target.value)} />}
                </Field>
                <PasswordFields password={data.password} confirmation={data.password_confirmation} errors={errors} onPassword={(v) => setData('password', v)} onConfirmation={(v) => setData('password_confirmation', v)} />
                <div className="flex items-center gap-4">
                    <Button type="submit" loading={processing}>
                        Guardar palavra-passe
                    </Button>
                    {done && !processing && <p className="font-bold text-teal">Palavra-passe alterada.</p>}
                </div>
            </form>
        </AdminLayout>
    );
}
