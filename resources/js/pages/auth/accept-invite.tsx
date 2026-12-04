import { Head, useForm } from '@inertiajs/react';
import { MailCheck } from 'lucide-react';
import type { FormEvent } from 'react';
import { PasswordFields } from '@/components/admin/password-fields';
import { Logo } from '@/components/brand/logo';
import { Button } from '@/components/ui/button';
import { routes } from '@/lib/routes';
import type { AcceptInviteProps } from '@/types';

/** Página aberta a partir do email de convite: a pessoa escolhe a sua palavra-passe e entra. */
export default function AcceptInvite({ token, name, email }: AcceptInviteProps) {
    const form = useForm({ password: '', password_confirmation: '' });
    const { data, setData, errors, processing } = form;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(routes.invitation(token));
    };

    return (
        <>
            <Head title="Aceitar convite · Clínica Santa Cecília" />
            <main className="grid min-h-screen place-items-center bg-cream p-6">
                <div className="w-full max-w-md rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8">
                    <Logo className="mb-6 h-12" />
                    <MailCheck className="mb-3 size-10 text-teal" aria-hidden />
                    <h1 className="text-3xl font-bold">Bem-vindo, {name.split(' ')[0]}</h1>
                    <p className="mt-2 text-muted">
                        Defina a palavra-passe para entrar na área reservada com <strong className="text-ink">{email}</strong>.
                    </p>
                    <form onSubmit={submit} className="mt-6 grid gap-5" noValidate>
                        <PasswordFields autoFocus password={data.password} confirmation={data.password_confirmation} errors={errors} onPassword={(v) => setData('password', v)} onConfirmation={(v) => setData('password_confirmation', v)} />
                        <Button type="submit" size="lg" loading={processing} className="w-full">
                            Definir palavra-passe e entrar
                        </Button>
                    </form>
                </div>
            </main>
        </>
    );
}
