import { Head, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Logo } from '@/components/brand/logo';
import { AppLink } from '@/components/ui/app-link';
import { Button } from '@/components/ui/button';
import { Checkbox, Field, TextInput } from '@/components/ui/field';
import { routes } from '@/lib/routes';
import type { SharedProps } from '@/types';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({ email: '', password: '', remember: false });
    const [show, setShow] = useState(false);
    const { flash } = usePage<SharedProps>().props;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(routes.login);
    };

    return (
        <>
            <Head title="Entrar · Área reservada" />
            <div className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
                <aside className="relative hidden overflow-hidden bg-forest p-12 text-white lg:flex lg:flex-col lg:justify-between">
                    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(700px_500px_at_100%_0%,#15605a_0%,transparent_60%)]" />
                    <span className="relative inline-block self-start rounded-2xl bg-white px-4 py-2">
                        <Logo className="h-12" />
                    </span>
                    <div className="relative">
                        <ShieldCheck className="mb-5 size-12 text-sun" aria-hidden />
                        <h1 className="text-4xl leading-tight font-bold">Área reservada à equipa</h1>
                        <p className="mt-4 max-w-md text-lg text-white/75">Administradores e equipa comercial podem gerir a galeria de fotografias e publicar notícias, sem mexer no código.</p>
                    </div>
                    <p className="relative text-sm text-white/50">Clínica Santa Cecília · Talatona, Luanda</p>
                </aside>

                <main className="grid place-items-center bg-cream p-6">
                    <div className="w-full max-w-md">
                        <AppLink href={routes.home} className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-teal">
                            <ArrowLeft className="size-4" /> Voltar ao site
                        </AppLink>
                        <h2 className="text-3xl font-bold">Entrar</h2>
                        <p className="mt-2 text-muted">Use o email e a palavra-passe que lhe foram atribuídos.</p>

                        {(flash.error || flash.success) && (
                            <p role="status" className={`mt-6 rounded-xl px-4 py-3 font-bold ${flash.error ? 'bg-[#f6dedb] text-danger' : 'bg-mint text-teal-d'}`}>
                                {flash.error || flash.success}
                            </p>
                        )}
                        <form onSubmit={submit} className="mt-8 grid gap-5" noValidate>
                            <Field label="Email" error={errors.email}>
                                {(id) => <TextInput id={id} type="email" autoComplete="username" autoFocus value={data.email} invalid={!!errors.email} onChange={(e) => setData('email', e.target.value)} />}
                            </Field>
                            <Field label="Palavra-passe" error={errors.password}>
                                {(id) => (
                                    <div className="relative">
                                        <TextInput id={id} type={show ? 'text' : 'password'} autoComplete="current-password" className="pr-12" value={data.password} invalid={!!errors.password} onChange={(e) => setData('password', e.target.value)} />
                                        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Esconder palavra-passe' : 'Mostrar palavra-passe'} className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-sand">
                                            {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                                        </button>
                                    </div>
                                )}
                            </Field>
                            <Checkbox label="Manter sessão iniciada" checked={data.remember} onChange={(v) => setData('remember', v)} />
                            <Button type="submit" size="lg" loading={processing} className="w-full">
                                Entrar
                            </Button>
                        </form>
                    </div>
                </main>
            </div>
        </>
    );
}
