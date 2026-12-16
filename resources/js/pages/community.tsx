import { HeartHandshake, MessageSquareWarning } from 'lucide-react';
import { TestimonialCard } from '@/components/public/testimonial-card';
import { TestimonialForm } from '@/components/public/testimonial-form';
import { PageHero } from '@/components/public/page-hero';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Section, SectionHeading } from '@/components/ui/section';
import { routes } from '@/lib/routes';
import PublicLayout from '@/layouts/public-layout';
import type { CommunityProps } from '@/types';

export default function Community({ testimonials, courses }: CommunityProps) {
    return (
        <PublicLayout title="Comunidade" description="Testemunhos de utentes e formandos da Clínica Santa Cecília e espaço para partilhar a sua experiência.">
            <PageHero eyebrow="Comunidade" title="A voz de quem confia em nós" text="Testemunhos de utentes, familiares e formandos. Partilhe a sua experiência: ajuda outras pessoas a decidir e ajuda-nos a melhorar." />

            <Section>
                <SectionHeading eyebrow="Testemunhos" title="O que dizem de nós" />
                {testimonials.length === 0 ? (
                    <EmptyState icon={HeartHandshake} title="Ainda não há testemunhos" text="Seja a primeira pessoa a partilhar a sua experiência." />
                ) : (
                    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {testimonials.map((t) => (
                            <li key={t.id}>
                                <TestimonialCard t={t} />
                            </li>
                        ))}
                    </ul>
                )}
            </Section>

            <Section tone="sand" id="partilhar">
                <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
                    <div>
                        <SectionHeading eyebrow="Partilhe" title="Conte-nos como foi" text="Elogios, histórias, o que correu bem. Os testemunhos são revistos pela equipa antes de serem publicados." className="mb-6" />
                        <div className="rounded-3xl bg-white p-6">
                            <MessageSquareWarning className="size-7 text-ember" aria-hidden />
                            <h3 className="mt-3 text-xl font-bold">Algo correu mal?</h3>
                            <p className="mt-2 text-muted">Para reclamações, sugestões ou um problema que precise de resposta, use o canal próprio: é privado e tem um código de acompanhamento.</p>
                            <Button variant="outline" className="mt-4" href={routes.feedback}>
                                Reclamações e sugestões
                            </Button>
                        </div>
                    </div>
                    <div className="rounded-3xl bg-white p-6 sm:p-8">
                        <TestimonialForm courses={courses} />
                    </div>
                </div>
            </Section>
        </PublicLayout>
    );
}
