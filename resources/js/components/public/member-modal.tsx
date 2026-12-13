import { Download, MessageCircle } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Markdown } from '@/components/ui/markdown';
import { Modal } from '@/components/ui/modal';
import { waLink } from '@/lib/site';
import type { TeamMember } from '@/types';
import { memberName } from './member-card';

function Block({ title, source }: { title: string; source: string | null }) {
    if (!source?.trim()) return null;
    return (
        <section className="mt-6">
            <h3 className="mb-2 font-sans text-sm font-extrabold tracking-widest text-muted uppercase">{title}</h3>
            <Markdown source={source} />
        </section>
    );
}

/** Perfil completo: apresentação, experiência, formação e currículo. */
export function MemberModal({ member, onClose }: { member: TeamMember; onClose: () => void }) {
    const name = memberName(member);
    return (
        <Modal
            title={name}
            size="lg"
            onClose={onClose}
            footer={
                <>
                    {member.cv_url && (
                        <Button variant="outline" href={member.cv_url}>
                            <Download className="size-4" /> Currículo (PDF)
                        </Button>
                    )}
                    <Button variant="wa" href={waLink(`Olá! Gostaria de marcar uma consulta com ${name} (${member.role}).`)}>
                        <MessageCircle className="size-4" /> Marcar consulta
                    </Button>
                </>
            }
        >
            <div className="flex items-center gap-5">
                <Avatar name={member.name} src={member.photo_url} className="size-24 shrink-0 text-2xl" />
                <div>
                    <p className="font-bold text-teal">{member.role}</p>
                    <p className="text-sm text-muted">{member.department}</p>
                </div>
            </div>
            {member.summary && <p className="mt-5 text-lg">{member.summary}</p>}
            <Block title="Apresentação" source={member.bio} />
            <Block title="Experiência" source={member.experience} />
            <Block title="Formação académica" source={member.education} />
            {!member.bio && !member.experience && !member.education && !member.summary && <p className="mt-5 text-muted">Perfil detalhado em breve.</p>}
        </Modal>
    );
}
