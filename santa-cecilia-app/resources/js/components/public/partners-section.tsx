import { Section, SectionHeading } from '@/components/ui/section';
import { partners } from '@/lib/images';

export function PartnersSection() {
    return (
        <Section id="parceiros" tone="white" className="border-y border-line py-16 sm:py-20">
            <SectionHeading eyebrow="Confiança" title="Parceiros e seguradoras" text="Trabalhamos com entidades que cuidam de si: confirme a sua cobertura pelo WhatsApp antes da consulta." />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {partners.map((p) => (
                    <li key={p.name} className="grid h-28 place-items-center rounded-2xl border border-line bg-cream/60 p-5 grayscale transition hover:bg-white hover:shadow-soft hover:grayscale-0">
                        <img src={p.logo} alt={p.name} loading="lazy" className="max-h-16 w-auto max-w-full object-contain" />
                    </li>
                ))}
            </ul>
        </Section>
    );
}
