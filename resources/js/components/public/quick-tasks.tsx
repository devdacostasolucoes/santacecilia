import { ArrowRight, CalendarCheck, Newspaper, Siren, Stethoscope, type LucideIcon } from 'lucide-react';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/cn';
import { clinic } from '@/lib/site';
import { routes } from '@/lib/routes';

interface Task {
    icon: LucideIcon;
    title: string;
    text: string;
    href: string;
    tone: string;
}

const tasks: Task[] = [
    { icon: CalendarCheck, title: 'Marcar consulta', text: 'Em menos de um minuto, com confirmação por WhatsApp.', href: '#marcar', tone: 'bg-mint text-teal' },
    { icon: Siren, title: 'Banco de Urgências', text: 'Atendimento para situações que não podem esperar.', href: clinic.phoneHref, tone: 'bg-[#f6dedb] text-danger' },
    { icon: Stethoscope, title: 'Especialidades', text: '26 áreas, de Pediatria a Neurocirurgia.', href: '/#especialidades', tone: 'bg-[#dcebf6] text-ocean' },
    { icon: Newspaper, title: 'Notícias e galeria', text: 'Novidades e fotografias da nossa clínica.', href: routes.news, tone: 'bg-[#fcebcb] text-[#8a5a0a]' },
];

/** Os quatro caminhos mais comuns, logo abaixo do topo (navegação por necessidade, não por departamento). */
export function QuickTasks() {
    return (
        <section className="relative z-10 -mt-24" aria-label="Como podemos ajudar">
            <Container>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {tasks.map((t) => (
                        <AppLink
                            key={t.title}
                            href={t.href}
                            className="group relative flex flex-col gap-1 rounded-3xl border border-line bg-white p-6 shadow-soft transition hover:-translate-y-1.5"
                        >
                            <span className={cn('mb-3 grid size-13 place-items-center rounded-2xl', t.tone)}>
                                <t.icon className="size-7" />
                            </span>
                            <strong className="font-display text-xl">{t.title}</strong>
                            <span className="text-[0.92rem] text-muted">{t.text}</span>
                            <ArrowRight className="absolute top-6 right-5 size-5 text-teal transition group-hover:translate-x-1" aria-hidden />
                        </AppLink>
                    ))}
                </div>
            </Container>
        </section>
    );
}
