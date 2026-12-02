import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterChips } from '@/components/ui/filter-chips';
import { Section, SectionHeading } from '@/components/ui/section';
import { groups, specialties, type SpecialtyGroup } from '@/lib/specialties';
import { useBooking } from './booking-context';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function SpecialtiesSection() {
    const { choose } = useBooking();
    const [group, setGroup] = useState<SpecialtyGroup | 'todas'>('todas');
    const [query, setQuery] = useState('');

    const visible = useMemo(() => {
        const q = norm(query.trim());
        return specialties.filter((s) => (group === 'todas' || s.group === group) && (!q || norm(`${s.name} ${s.blurb}`).includes(q)));
    }, [group, query]);

    return (
        <Section id="especialidades">
            <SectionHeading eyebrow="Cuidados para toda a família" title="Especialidades e valências" text="26 áreas médicas, cirúrgicas e de diagnóstico no mesmo espaço.">
                <label className="flex min-h-13 min-w-0 items-center gap-3 rounded-full border-2 border-line bg-white px-5 focus-within:border-teal sm:min-w-80">
                    <Search className="size-5 text-muted" aria-hidden />
                    <span className="sr-only">Pesquisar especialidade</span>
                    <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pesquisar: pediatria, pele, coração…" className="min-w-0 flex-1 bg-transparent py-3 outline-none" />
                </label>
            </SectionHeading>

            <FilterChips
                label="Filtrar por área"
                value={group}
                onChange={setGroup}
                options={[{ value: 'todas', label: 'Todas', count: specialties.length }, ...groups.map((g) => ({ value: g.key, label: g.label, count: specialties.filter((s) => s.group === g.key).length }))]}
            />

            <p className="my-5 text-sm text-muted" aria-live="polite">
                {visible.length === 1 ? '1 resultado' : `${visible.length} resultados`}
            </p>

            {visible.length === 0 ? (
                <EmptyState icon={Search} title="Não encontrámos essa especialidade" text="Fale connosco pelo WhatsApp e ajudamos a encontrar o médico certo." />
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {visible.map((s) => {
                        const Icon = groups.find((g) => g.key === s.group)!.icon;
                        return (
                            <button
                                key={s.name}
                                type="button"
                                onClick={() => choose(s.name)}
                                className="group flex flex-col items-start gap-1 rounded-3xl border border-line bg-white p-6 text-left transition hover:-translate-y-1 hover:border-teal hover:shadow-soft"
                            >
                                <Icon className="mb-3 size-8 text-teal" aria-hidden />
                                <strong className="font-display text-lg leading-snug">{s.name}</strong>
                                <span className="text-sm text-muted">{s.blurb}</span>
                                <em className="mt-auto pt-4 text-sm font-extrabold text-teal not-italic">Marcar →</em>
                            </button>
                        );
                    })}
                </div>
            )}
        </Section>
    );
}
