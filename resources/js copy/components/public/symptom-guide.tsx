import { ArrowRight, Activity, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import { symptoms, type Symptom } from '@/lib/content';
import { useBooking } from './booking-context';

/** "O que está a sentir?": sugere a especialidade e leva ao formulário. Não é diagnóstico. */
export function SymptomGuide() {
    const { choose } = useBooking();
    const [active, setActive] = useState<Symptom | null>(null);

    return (
        <Section id="sintomas" tone="mint" className="pt-28">
            <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                    <p className="mb-2 text-xs font-extrabold tracking-[0.2em] text-teal uppercase">Não sabe por onde começar?</p>
                    <h2 className="text-3xl font-bold sm:text-4xl">O que está a sentir?</h2>
                    <p className="mt-3 max-w-xl text-lg text-muted">Escolha o que mais se aproxima e dizemos-lhe com que especialidade pode começar.</p>

                    <div role="group" aria-label="Sintomas" className="my-7 flex flex-wrap gap-2">
                        {symptoms.map((s) => (
                            <button
                                key={s.label}
                                type="button"
                                aria-pressed={active?.label === s.label}
                                onClick={() => setActive(s)}
                                className={cn(
                                    'min-h-11 rounded-full border-2 px-4 text-[0.93rem] font-bold transition',
                                    active?.label === s.label ? 'border-teal bg-teal text-white' : 'border-teal/25 bg-white hover:border-teal',
                                )}
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>

                    <p className="flex gap-3 rounded-xl border-l-[5px] border-danger bg-white p-4 text-[0.92rem]">
                        <TriangleAlert className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden />
                        <span>
                            <strong>Emergência?</strong> Dor forte no peito, dificuldade em respirar, desmaio, hemorragia grave ou sinais de AVC: dirija-se já ao Banco de Urgências ou ao hospital mais próximo.
                        </span>
                    </p>
                </div>

                <div className="grid min-h-72 content-center rounded-3xl bg-white p-8 shadow-soft" aria-live="polite">
                    {active ? (
                        <div key={active.label} className="fade-up">
                            <span className="text-xs font-extrabold tracking-widest text-teal uppercase">Sugestão para «{active.label}»</span>
                            <h3 className="mt-2 mb-3 text-3xl font-bold">{active.service}</h3>
                            <p className="text-muted">{active.text}</p>
                            <Button className="mt-6" onClick={() => choose(active.service)}>
                                Marcar {active.service} <ArrowRight className="size-4" />
                            </Button>
                            <small className="mt-4 block text-xs text-muted">Esta orientação não é um diagnóstico e não substitui a avaliação de um médico.</small>
                        </div>
                    ) : (
                        <div className="grid justify-items-center gap-3 text-center text-muted">
                            <Activity className="size-10 text-teal" aria-hidden />
                            <p>Escolha um sintoma para ver a nossa sugestão.</p>
                        </div>
                    )}
                </div>
            </div>
        </Section>
    );
}
