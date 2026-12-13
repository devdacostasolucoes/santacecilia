import { Avatar } from '@/components/ui/avatar';
import type { TeamMember } from '@/types';

export const memberName = (m: TeamMember) => [m.title, m.name].filter(Boolean).join(' ');

/** Cartão de um profissional; abre os detalhes (currículo, experiência…). */
export function MemberCard({ member, onOpen }: { member: TeamMember; onOpen: () => void }) {
    return (
        <button type="button" onClick={onOpen} className="group flex w-full flex-col items-center rounded-3xl border border-line bg-white p-6 text-center transition hover:-translate-y-1 hover:border-teal hover:shadow-soft">
            <Avatar name={member.name} src={member.photo_url} className="size-28 text-3xl" />
            <strong className="mt-4 font-display text-lg leading-snug">{memberName(member)}</strong>
            <span className="text-sm font-bold text-teal">{member.role}</span>
            {member.summary && <span className="mt-2 line-clamp-3 text-sm text-muted">{member.summary}</span>}
            <em className="mt-auto pt-4 text-sm font-extrabold text-teal not-italic">Ver perfil →</em>
        </button>
    );
}
