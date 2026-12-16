import { MessageSquare } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Field, TextArea, TextInput } from '@/components/ui/field';
import { api } from '@/lib/api';
import { formatDate } from '@/lib/format';
import { routes } from '@/lib/routes';
import type { CommentTarget, PublicComment } from '@/types';
import { Consent, Honeypot, Notice, useSubmit } from './interaction';

/**
 * Comentários de uma notícia, fotografia ou formação. Lê os aprovados; os novos ficam
 * pendentes até a equipa os aprovar (por isso mostramos uma mensagem em vez de os acrescentar).
 */
export function CommentSection({ type, id, compact = false }: { type: CommentTarget; id: number; compact?: boolean }) {
    const [comments, setComments] = useState<PublicComment[] | null>(null);
    const [form, setForm] = useState({ name: '', body: '', consent: false, website: '' });
    const { send, sending, errors, error, done, reset } = useSubmit(routes.api.comments(type, id));

    useEffect(() => {
        let alive = true;
        setComments(null);
        void api<{ comments: PublicComment[] }>('GET', routes.api.comments(type, id)).then((r) => alive && setComments(r.ok ? r.data.comments : []));
        return () => {
            alive = false;
        };
    }, [type, id]);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (await send(form)) setForm({ name: form.name, body: '', consent: false, website: '' });
    };

    return (
        <section aria-labelledby={`comments-${type}-${id}`}>
            <h2 id={`comments-${type}-${id}`} className="flex items-center gap-2 text-2xl font-bold">
                <MessageSquare className="size-6 text-teal" aria-hidden /> Comentários{comments && comments.length > 0 ? ` (${comments.length})` : ''}
            </h2>

            {comments === null ? (
                <p className="mt-4 text-muted">A carregar…</p>
            ) : comments.length === 0 ? (
                <p className="mt-4 text-muted">Ainda não há comentários. Seja a primeira pessoa a comentar.</p>
            ) : (
                <ul className="mt-5 grid gap-4">
                    {comments.map((c) => (
                        <li key={c.id} className="flex gap-3">
                            <Avatar name={c.author} className="size-10 shrink-0" />
                            <div className="min-w-0 flex-1 rounded-2xl bg-sand px-4 py-3">
                                <p className="font-bold">
                                    {c.author} <span className="ml-1 text-xs font-normal text-muted">{formatDate(c.created_at)}</span>
                                </p>
                                <p className="mt-1 break-words whitespace-pre-line">{c.body}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <form onSubmit={submit} className="relative mt-6 grid gap-4 rounded-2xl border border-line bg-cream p-5" noValidate>
                <p className="font-bold">Deixe o seu comentário</p>
                {done ? (
                    <div className="grid gap-3">
                        <Notice>{done.message}</Notice>
                        <div>
                            <Button type="button" variant="outline" size="sm" onClick={reset}>
                                Escrever outro
                            </Button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className={compact ? 'grid gap-4' : 'grid items-start gap-4 sm:grid-cols-[1fr_2fr]'}>
                            <Field label="Nome" error={errors.name}>
                                {(fid) => <TextInput id={fid} value={form.name} maxLength={80} invalid={!!errors.name} autoComplete="name" onChange={(e) => setForm({ ...form, name: e.target.value })} />}
                            </Field>
                            <Field label="Comentário" error={errors.body} hint="Não escreva dados de saúde nem contactos. Para isso, use «Reclamações e sugestões».">
                                {(fid) => <TextArea id={fid} rows={3} maxLength={1000} value={form.body} invalid={!!errors.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />}
                            </Field>
                        </div>
                        <Honeypot value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
                        <Consent checked={form.consent} error={errors.consent} onChange={(v) => setForm({ ...form, consent: v })}>
                            Autorizo que o meu nome e comentário sejam mostrados neste site.
                        </Consent>
                        {error && <Notice tone="error">{error}</Notice>}
                        <div>
                            <Button type="submit" loading={sending}>
                                Enviar comentário
                            </Button>
                            <p className="mt-2 text-xs text-muted">Os comentários são revistos pela equipa antes de aparecerem.</p>
                        </div>
                    </>
                )}
            </form>
        </section>
    );
}
