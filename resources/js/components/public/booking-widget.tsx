import { ArrowLeft, ArrowRight, Check, Lock, MessageCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Field, TextInput } from '@/components/ui/field';
import { cn } from '@/lib/cn';
import { bookingOptions } from '@/lib/specialties';
import { clinic, waLink } from '@/lib/site';
import { useBooking } from './booking-context';

const PERIODS = ['Manhã', 'Tarde', 'Indiferente'];
const STEPS = ['Serviço', 'Data', 'Contacto'];

/**
 * Pedido de marcação em 3 passos. Não inventa vagas: prepara a mensagem e abre o WhatsApp da clínica.
 * Quando existir um sistema de marcações, basta trocar o `submit` por um pedido ao servidor.
 */
export function BookingWidget() {
    const { service, setService } = useBooking();
    const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
    const [date, setDate] = useState('');
    const [period, setPeriod] = useState('Indiferente');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [first, setFirst] = useState(false);
    const [error, setError] = useState('');

    // Quando outra secção da página escolhe um serviço, avançamos para o passo 2.
    useEffect(() => {
        if (service) setStep((s) => (s === 1 ? 2 : s));
    }, [service]);

    const options = service && !bookingOptions.includes(service) ? [service, ...bookingOptions] : bookingOptions;
    const today = new Date().toISOString().slice(0, 10);

    const message = () =>
        `Olá! Gostaria de marcar: ${service}.` +
        (date ? ` Data preferida: ${new Date(date + 'T12:00:00').toLocaleDateString('pt-PT')} (${period.toLowerCase()}).` : ` Período: ${period.toLowerCase()}.`) +
        ` Nome: ${name.trim()}. Telemóvel: ${phone.trim()}.` +
        (first ? ' É a minha primeira vez na clínica.' : '');

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (name.trim().length < 3) return setError('Indique o seu nome completo.');
        if (phone.replace(/\D/g, '').length < 9) return setError('Indique um número de telemóvel válido (9 dígitos).');
        setError('');
        window.open(waLink(message()), '_blank', 'noopener');
        setStep(4);
    };

    const reset = () => {
        setService('');
        setStep(1);
        setDate('');
        setName('');
        setPhone('');
        setFirst(false);
    };

    return (
        <div id="marcar" className="scroll-mt-28 rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)]">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold">Marcar consulta</h2>
                {step < 4 && (
                    <ol className="flex gap-2 text-xs font-bold text-muted" aria-label="Progresso">
                        {STEPS.map((label, i) => (
                            <li key={label} aria-current={step === i + 1 ? 'step' : undefined} className={cn('flex items-center gap-1.5', step === i + 1 && 'text-forest')}>
                                <span className={cn('grid size-6 place-items-center rounded-full', step === i + 1 ? 'bg-teal text-white' : step > i + 1 ? 'bg-mint text-teal' : 'bg-sand')}>
                                    {step > i + 1 ? <Check className="size-3.5" /> : i + 1}
                                </span>
                                <span className="hidden min-[420px]:inline">{label}</span>
                            </li>
                        ))}
                    </ol>
                )}
            </div>

            {step === 1 && (
                <div>
                    <p className="mb-3 font-extrabold">O que precisa?</p>
                    <div role="radiogroup" aria-label="Serviço" className="grid gap-2 sm:grid-cols-2">
                        {options.map((o) => (
                            <button
                                key={o}
                                type="button"
                                role="radio"
                                aria-checked={service === o}
                                onClick={() => setService(o)}
                                className={cn(
                                    'min-h-13 rounded-xl border-2 px-4 py-3 text-left text-[0.95rem] font-bold transition',
                                    service === o ? 'border-teal bg-mint' : 'border-line bg-cream hover:border-teal',
                                )}
                            >
                                {o}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 2 && (
                <div>
                    <p className="font-extrabold">
                        Quando prefere?
                        <span className="block text-sm font-semibold text-teal">{service}</span>
                    </p>
                    <div className="mt-4 grid gap-4">
                        <Field label="Dia preferido (opcional)">{(id) => <TextInput id={id} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />}</Field>
                        <div role="radiogroup" aria-label="Período do dia" className="flex flex-wrap gap-2">
                            {PERIODS.map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    role="radio"
                                    aria-checked={period === p}
                                    onClick={() => setPeriod(p)}
                                    className={cn('min-h-11 rounded-full border-2 px-5 font-bold', period === p ? 'border-forest bg-forest text-white' : 'border-line bg-cream hover:border-teal')}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                        <Button variant="ghost" className="text-teal! hover:bg-mint!" onClick={() => setStep(1)}>
                            <ArrowLeft className="size-4" /> Voltar
                        </Button>
                        <Button onClick={() => setStep(3)}>
                            Continuar <ArrowRight className="size-4" />
                        </Button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <form onSubmit={submit} noValidate>
                    <p className="mb-3 font-extrabold">Quase pronto. Como o contactamos?</p>
                    <div className="grid gap-3">
                        <Field label="Nome completo">{(id) => <TextInput id={id} autoComplete="name" placeholder="O seu nome" value={name} onChange={(e) => setName(e.target.value)} />}</Field>
                        <Field label="Telemóvel">
                            {(id) => <TextInput id={id} type="tel" inputMode="tel" autoComplete="tel" placeholder="9xx xxx xxx" value={phone} onChange={(e) => setPhone(e.target.value)} />}
                        </Field>
                        <label className="flex items-center gap-3 text-sm">
                            <input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} className="size-5 accent-teal" />É a primeira vez na clínica
                        </label>
                        {error && (
                            <p role="alert" className="text-sm font-bold text-danger">
                                {error}
                            </p>
                        )}
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                        <Button variant="ghost" className="text-teal! hover:bg-mint!" onClick={() => setStep(2)}>
                            <ArrowLeft className="size-4" /> Voltar
                        </Button>
                        <Button type="submit" variant="wa">
                            <MessageCircle className="size-4" /> Enviar pelo WhatsApp
                        </Button>
                    </div>
                </form>
            )}

            {step === 4 && (
                <div className="fade-up text-center" aria-live="polite">
                    <span className="mx-auto mb-3 grid size-16 place-items-center rounded-full bg-mint text-teal">
                        <Check className="size-8" strokeWidth={3} />
                    </span>
                    <h3 className="text-2xl font-bold">Pedido preparado!</h3>
                    <p className="mt-3 rounded-xl bg-cream px-4 py-3 text-sm font-bold">{service}</p>
                    <p className="mt-3 text-sm text-muted">
                        Abrimos o WhatsApp com a sua mensagem. Se não abriu, toque no botão abaixo ou ligue para <strong>{clinic.phone}</strong>. A equipa confirma a marcação consigo.
                    </p>
                    <div className="mt-4 grid gap-2">
                        <Button variant="wa" href={waLink(message())}>
                            <MessageCircle className="size-4" /> Abrir o WhatsApp
                        </Button>
                        <Button variant="outline" onClick={reset}>
                            Fazer outro pedido
                        </Button>
                    </div>
                </div>
            )}

            <p className="mt-5 flex items-center gap-2 text-xs text-muted">
                <Lock className="size-3.5 shrink-0" aria-hidden /> Os seus dados só são usados para esta marcação.
            </p>
        </div>
    );
}
