import { Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MemberCard } from '@/components/public/member-card';
import { MemberModal } from '@/components/public/member-modal';
import { PageHero } from '@/components/public/page-hero';
import { EmptyState } from '@/components/ui/empty-state';
import { Section } from '@/components/ui/section';
import PublicLayout from '@/layouts/public-layout';
import type { TeamMember, TeamPageProps } from '@/types';

export default function Team({ members = [] }: TeamPageProps) {
    const [open, setOpen] = useState<TeamMember | null>(null);

    // mantém a ordem em que os departamentos aparecem na lista (já vem ordenada pelo servidor)
    const departments = useMemo(() => {
        const map = new Map<string, TeamMember[]>();
        members.forEach((m) => map.set(m.department, [...(map.get(m.department) ?? []), m]));
        return [...map.entries()];
    }, [members]);

    return (
        <PublicLayout title="Equipa" description="Conheça os médicos e a direcção da Clínica Santa Cecília.">
            <PageHero eyebrow="Equipa" title="Quem cuida de si" text="Médicos, enfermeiros e técnicos que o ouvem sem pressas. Abra um perfil para conhecer a formação e a experiência de cada profissional." />
            <Section>
                {departments.length === 0 ? (
                    <EmptyState icon={Users} title="Equipa em actualização" text="Volte em breve para conhecer os nossos profissionais." />
                ) : (
                    departments.map(([name, list]) => (
                        <div key={name} className="mb-14 last:mb-0">
                            <h2 className="mb-6 text-2xl font-bold">{name}</h2>
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {list.map((m) => (
                                    <MemberCard key={m.id} member={m} onOpen={() => setOpen(m)} />
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </Section>
            {open && <MemberModal member={open} onClose={() => setOpen(null)} />}
        </PublicLayout>
    );
}
