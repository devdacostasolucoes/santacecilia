import { Section, SectionHeading } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import { initials } from '@/lib/format';
import { clinicalStaff, direction, type Member } from '@/lib/team';

const palette = ['bg-teal', 'bg-ocean', 'bg-ember', 'bg-forest-2', 'bg-[#8a5a0a]', 'bg-[#6b4c9a]'];

function Avatar({ member, index, size = 'size-16' }: { member: Member; index: number; size?: string }) {
    if (member.photo) return <img src={member.photo} alt={member.name} className={cn('shrink-0 rounded-full object-cover', size)} />;
    return (
        <span aria-hidden className={cn('grid shrink-0 place-items-center rounded-full font-display text-xl font-bold text-white', size, palette[index % palette.length])}>
            {initials(member.name)}
        </span>
    );
}

export function TeamSection() {
    return (
        <Section id="equipa">
            <SectionHeading eyebrow="A grande família" title="Quem cuida de si" text="Profissionais dedicados, com a experiência e a sensibilidade que o seu cuidado exige." />

            <h3 className="mb-4 font-sans text-sm font-bold tracking-widest text-muted uppercase">Direcção</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {direction.map((m, i) => (
                    <li key={m.name} className="flex items-center gap-4 rounded-3xl border border-line bg-white p-5">
                        <Avatar member={m} index={i} />
                        <div>
                            <p className="leading-snug font-bold">{m.name}</p>
                            <p className="text-sm text-teal">{m.role}</p>
                        </div>
                    </li>
                ))}
            </ul>

            <h3 className="mt-12 mb-4 font-sans text-sm font-bold tracking-widest text-muted uppercase">Corpo clínico</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {clinicalStaff.map((m, i) => (
                    <li key={m.name} className="flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-line">
                        <Avatar member={m} index={i + 2} size="size-14" />
                        <div>
                            <p className="leading-snug font-bold">{m.name}</p>
                            <p className="text-sm text-teal">{m.role}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
