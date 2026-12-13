import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section, SectionHeading } from '@/components/ui/section';
import { routes } from '@/lib/routes';
import { groups, specialties } from '@/lib/specialties';

/** Resumo da página inicial: as cinco áreas e quantas valências cada uma tem. O detalhe fica em /especialidades. */
export function SpecialtiesSummary() {
    return (
        <Section id="especialidades">
            <SectionHeading eyebrow="Cuidados para toda a família" title={`${specialties.length} especialidades num só lugar`} text="Da Pediatria à Neurocirurgia, com Banco de Urgências e consulta externa." />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {groups.map((g) => {
                    const items = specialties.filter((s) => s.group === g.key);
                    return (
                        <li key={g.key} className="rounded-3xl border border-line bg-white p-6">
                            <g.icon className="mb-3 size-8 text-teal" aria-hidden />
                            <strong className="block font-display text-lg leading-snug">{g.label}</strong>
                            <span className="text-sm text-muted">{items.length === 1 ? '1 valência' : `${items.length} valências`}</span>
                            <p className="mt-3 text-sm text-muted">
                                {items
                                    .slice(0, 3)
                                    .map((s) => s.name)
                                    .join(' · ')}
                                {items.length > 3 && '…'}
                            </p>
                        </li>
                    );
                })}
            </ul>
            <div className="mt-8">
                <Button variant="outline" href={routes.specialties}>
                    Ver todas as especialidades <ArrowRight className="size-4" />
                </Button>
            </div>
        </Section>
    );
}
