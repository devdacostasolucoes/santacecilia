import { Check, Copy, Lightbulb, MessageSquareWarning, PhoneCall, ThumbsUp, type LucideIcon } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Consent, Honeypot, Notice, useSubmit } from '@/components/public/interaction';
import { PageHero } from '@/components/public/page-hero';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Field, TextArea, TextInput } from '@/components/ui/field';
import { cn } from '@/lib/cn';
import { clinic } from '@/lib/site';
import PublicLayout from '@/layouts/public-layout';
import type { FeedbackType } from '@/types';

const types: Array<{ value: FeedbackType; label: string; hint: string; icon: LucideIcon }> = [
    { value: 'reclamacao', label: 'Reclamação', hint: 'Algo correu mal e quer que seja resolvido.', icon: MessageSquareWarning },
    { value: 'sugestao', label: 'Sugestão', hint: 'Uma ideia para melhorarmos.', icon: Lightbulb },
    { value: 'elogio', label: 'Elogio', hint: 'Quer agradecer a alguém ou a um serviço.', icon: ThumbsUp },
];

export default function Feedback() {
    const [f, setF] = useState({ type: 'reclamacao' as FeedbackType, name: '', contact: '', subject: '', message: '', consent: false, website: '' });
    const { send, sending, errors, error, done } = useSubmit<{ reference?: string }>('/api/feedback');
    const [copied, setCopied] = useState(false);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        await send(f);
    };

    const copy = async (ref: string) => {
        try {
            await navigator.clipboard.writeText(ref);
            setCopied(true);
        } catch {
            /* sem permissão para copiar */
        }
    };

    return (
        <PublicLayout title="Reclamações e sugestões" description="Envie uma reclamação, sugestão ou elogio à Clínica Santa Cecília. A mensagem é privada e lida pela administração.">
            <PageHero eyebrow="A sua opinião conta" title="Reclamações, sugestões e elogios" text="A sua mensagem é privada: só a administração a lê. Recebe um código para acompanhar o assunto." />

            <section className="bg-cream py-16">
                <Container className="grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.4fr]">
                    <aside className="grid content-start gap-4">
                        <div className="rounded-3xl bg-white p-6">
                            <h2 className="text-xl font-bold">Antes de escrever</h2>
                            <ul className="mt-3 grid gap-2 text-muted">
                                <li>• Descreva o que aconteceu, onde e quando. Ajuda-nos a resolver mais depressa.</li>
                                <li>• Deixe um contacto se quiser resposta. Pode também enviar de forma anónima.</li>
                                <li>• Não é necessário incluir dados clínicos detalhados.</li>
                            </ul>
                        </div>
                        <div className="rounded-3xl bg-[#fcebcb] p-6 text-[#6b4408]">
                            <PhoneCall className="size-6" aria-hidden />
                            <p className="mt-2 font-bold">É urgente?</p>
                            <p className="mt-1">Não use este formulário em situações urgentes. Ligue já para <a className="font-extrabold underline" href={clinic.phoneHref}>{clinic.phone}</a> ou dirija-se ao Banco de Urgência.</p>
                        </div>
                    </aside>

                    <div className="rounded-3xl bg-white p-6 sm:p-8">
                        {done ? (
                            <div className="grid gap-4 text-center">
                                <span className="mx-auto grid size-14 place-items-center rounded-full bg-mint text-teal">
                                    <Check className="size-7" aria-hidden />
                                </span>
                                <h2 className="text-2xl font-bold">Mensagem recebida</h2>
                                <p className="text-muted">Guarde este código para acompanhar o seu pedido:</p>
                                <p className="mx-auto rounded-2xl bg-sand px-6 py-3 font-display text-3xl font-bold tracking-widest">{done.reference}</p>
                                <div>
                                    <Button variant="outline" size="sm" onClick={() => done.reference && copy(done.reference)}>
                                        <Copy className="size-4" /> {copied ? 'Copiado' : 'Copiar código'}
                                    </Button>
                                </div>
                                <p className="text-sm text-muted">Se deixou contacto, a equipa responde assim que analisar a situação.</p>
                            </div>
                        ) : (
                            <form onSubmit={submit} className="relative grid gap-5" noValidate>
                                <fieldset>
                                    <legend className="mb-2 text-sm font-bold">Tipo de mensagem</legend>
                                    <div className="grid gap-2 sm:grid-cols-3">
                                        {types.map((t) => (
                                            <button
                                                key={t.value}
                                                type="button"
                                                aria-pressed={f.type === t.value}
                                                onClick={() => setF({ ...f, type: t.value })}
                                                className={cn('rounded-2xl border-2 p-3 text-left transition', f.type === t.value ? 'border-teal bg-mint' : 'border-line hover:border-teal')}
                                            >
                                                <t.icon className="size-5 text-teal" aria-hidden />
                                                <span className="mt-1 block font-bold">{t.label}</span>
                                                <span className="block text-xs text-muted">{t.hint}</span>
                                            </button>
                                        ))}
                                    </div>
                                    {errors.type && <p className="mt-1 text-sm font-bold text-danger">{errors.type}</p>}
                                </fieldset>

                                <Field label="Assunto" error={errors.subject}>
                                    {(id) => <TextInput id={id} value={f.subject} maxLength={150} invalid={!!errors.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} />}
                                </Field>
                                <Field label="A sua mensagem" error={errors.message}>
                                    {(id) => <TextArea id={id} rows={6} maxLength={4000} value={f.message} invalid={!!errors.message} onChange={(e) => setF({ ...f, message: e.target.value })} />}
                                </Field>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Field label="Nome (opcional)" error={errors.name}>
                                        {(id) => <TextInput id={id} value={f.name} maxLength={120} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} />}
                                    </Field>
                                    <Field label="Telefone ou email (opcional)" error={errors.contact} hint="Só para lhe respondermos.">
                                        {(id) => <TextInput id={id} value={f.contact} maxLength={150} onChange={(e) => setF({ ...f, contact: e.target.value })} />}
                                    </Field>
                                </div>
                                <Honeypot value={f.website} onChange={(v) => setF({ ...f, website: v })} />
                                <Consent checked={f.consent} error={errors.consent} onChange={(v) => setF({ ...f, consent: v })}>
                                    Autorizo a clínica a guardar e tratar estes dados para analisar e responder a esta mensagem.
                                </Consent>
                                {error && <Notice tone="error">{error}</Notice>}
                                <div>
                                    <Button type="submit" size="lg" loading={sending}>
                                        Enviar mensagem
                                    </Button>
                                </div>
                            </form>
                        )}
                    </div>
                </Container>
            </section>
        </PublicLayout>
    );
}
