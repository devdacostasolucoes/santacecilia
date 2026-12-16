import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Field, SelectInput, TextArea, TextInput } from '@/components/ui/field';
import { routes } from '@/lib/routes';
import { Consent, Honeypot, Notice, StarInput, useSubmit } from './interaction';

/** Partilhar um testemunho (publicado só depois de revisto). `courseId` fixa a formação; `courses` deixa escolher. */
export function TestimonialForm({ courseId, courses, contextPlaceholder = 'Ex.: Utente, Familiar, Formando' }: { courseId?: number; courses?: Array<{ id: number; title: string }>; contextPlaceholder?: string }) {
    const [f, setF] = useState({ name: '', context: '', body: '', rating: 0, course_id: courseId ? String(courseId) : '', consent: false, website: '' });
    const { send, sending, errors, error, done, reset } = useSubmit(routes.api.testimonials);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        const ok = await send({ ...f, rating: f.rating || null, course_id: f.course_id ? Number(f.course_id) : null });
        if (ok) setF({ ...f, body: '', rating: 0, consent: false });
    };

    if (done)
        return (
            <div className="grid gap-4">
                <Notice>{done.message}</Notice>
                <div>
                    <Button variant="outline" size="sm" onClick={reset}>
                        Partilhar outro
                    </Button>
                </div>
            </div>
        );

    return (
        <form onSubmit={submit} className="relative grid gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="O seu nome" error={errors.name}>
                    {(id) => <TextInput id={id} value={f.name} maxLength={80} invalid={!!errors.name} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} />}
                </Field>
                <Field label="Quem é? (opcional)" error={errors.context}>
                    {(id) => <TextInput id={id} value={f.context} maxLength={120} placeholder={contextPlaceholder} onChange={(e) => setF({ ...f, context: e.target.value })} />}
                </Field>
            </div>
            {courses && courses.length > 0 && !courseId && (
                <Field label="Sobre uma formação? (opcional)">
                    {(id) => (
                        <SelectInput id={id} value={f.course_id} onChange={(e) => setF({ ...f, course_id: e.target.value })}>
                            <option value="">Não, é sobre a clínica</option>
                            {courses.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.title}
                                </option>
                            ))}
                        </SelectInput>
                    )}
                </Field>
            )}
            <div className="grid gap-1.5">
                <span className="text-sm font-bold">Como avalia a sua experiência? (opcional)</span>
                <StarInput value={f.rating} onChange={(rating) => setF({ ...f, rating })} />
            </div>
            <Field label="O seu testemunho" error={errors.body} hint="Conte, por palavras suas, como foi. Evite dados clínicos detalhados.">
                {(id) => <TextArea id={id} rows={4} maxLength={1000} value={f.body} invalid={!!errors.body} onChange={(e) => setF({ ...f, body: e.target.value })} />}
            </Field>
            <Honeypot value={f.website} onChange={(v) => setF({ ...f, website: v })} />
            <Consent checked={f.consent} error={errors.consent} onChange={(v) => setF({ ...f, consent: v })}>
                Autorizo que o meu nome e testemunho sejam publicados neste site.
            </Consent>
            {error && <Notice tone="error">{error}</Notice>}
            <div>
                <Button type="submit" loading={sending}>
                    Enviar testemunho
                </Button>
                <p className="mt-2 text-xs text-muted">A equipa revê todos os testemunhos antes de os publicar.</p>
            </div>
        </form>
    );
}
