import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Field, TextArea, TextInput } from '@/components/ui/field';
import { routes } from '@/lib/routes';
import type { Course } from '@/types';
import { Consent, Honeypot, Notice, useSubmit } from './interaction';

/** Inscrição numa formação. Se as inscrições estiverem fechadas (ou a turma cheia), regista o interesse em ficar a saber da próxima. */
export function RegistrationForm({ course, full = false }: { course: Course; full?: boolean }) {
    const waitlist = !course.registration_open || full;
    const [f, setF] = useState({ name: '', phone: '', email: '', notes: '', consent: false, website: '' });
    const { send, sending, errors, error, done } = useSubmit(routes.api.registration(course.id));

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        await send(f);
    };

    if (done) return <Notice>{done.message}</Notice>;

    return (
        <form onSubmit={submit} className="relative grid gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nome completo" error={errors.name}>
                    {(id) => <TextInput id={id} value={f.name} maxLength={120} invalid={!!errors.name} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} />}
                </Field>
                <Field label="Telefone ou WhatsApp" error={errors.phone}>
                    {(id) => <TextInput id={id} type="tel" value={f.phone} maxLength={40} invalid={!!errors.phone} autoComplete="tel" placeholder="9XX XXX XXX" onChange={(e) => setF({ ...f, phone: e.target.value })} />}
                </Field>
            </div>
            <Field label="Email (opcional)" error={errors.email}>
                {(id) => <TextInput id={id} type="email" value={f.email} maxLength={150} invalid={!!errors.email} autoComplete="email" onChange={(e) => setF({ ...f, email: e.target.value })} />}
            </Field>
            <Field label="Notas (opcional)" error={errors.notes} hint="Profissão, instituição, dúvidas…">
                {(id) => <TextArea id={id} rows={2} maxLength={500} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />}
            </Field>
            <Honeypot value={f.website} onChange={(v) => setF({ ...f, website: v })} />
            <Consent checked={f.consent} error={errors.consent} onChange={(v) => setF({ ...f, consent: v })}>
                Autorizo a clínica a guardar estes dados para me contactar sobre esta formação.
            </Consent>
            {error && <Notice tone="error">{error}</Notice>}
            <div>
                <Button type="submit" loading={sending} size="lg">
                    {waitlist ? 'Avisem-me da próxima turma' : 'Inscrever-me'}
                </Button>
                <p className="mt-2 text-xs text-muted">{waitlist ? 'Sem compromisso: só lhe escrevemos quando houver nova turma ou vaga.' : 'A equipa contacta-o(a) para confirmar a inscrição e o pagamento.'}</p>
            </div>
        </form>
    );
}
