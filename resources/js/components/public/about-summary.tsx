import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { routes } from '@/lib/routes';
import { StatsBand } from './stats-band';

/** Resumo da página inicial: só os números. Missão, visão e valores ficam em /sobre. */
export function AboutSummary() {
    return (
        <Section id="sobre" tone="sand" className="py-16 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="mb-2 text-xs font-extrabold tracking-[0.2em] text-teal uppercase">Sobre nós</p>
                    <h2 className="text-3xl leading-tight font-bold sm:text-4xl">Uma clínica jovem, com ritmo humano</h2>
                </div>
                <Button variant="outline" href={routes.about}>
                    Conheça a Santa Cecília <ArrowRight className="size-4" />
                </Button>
            </div>
            <StatsBand className="mt-8" />
        </Section>
    );
}
