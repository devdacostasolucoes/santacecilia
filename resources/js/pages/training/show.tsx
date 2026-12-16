import { ArrowLeft, CalendarDays, Clock, Coins, MessageCircle, MonitorPlay, Target, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { CourseCard } from '@/components/public/course-card';
import { CommentSection } from '@/components/public/comment-section';
import { RegistrationForm } from '@/components/public/registration-form';
import { TestimonialCard } from '@/components/public/testimonial-card';
import { TestimonialForm } from '@/components/public/testimonial-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Markdown } from '@/components/ui/markdown';
import { Section, SectionHeading } from '@/components/ui/section';
import { formatDay } from '@/lib/format';
import { routes } from '@/lib/routes';
import { waLink } from '@/lib/site';
import PublicLayout from '@/layouts/public-layout';
import type { TrainingShowProps } from '@/types';

function Fact({ icon: Icon, label, children }: { icon: typeof Clock; label: string; children: ReactNode }) {
    return (
        <div className="flex gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-teal">
                <Icon className="size-5" aria-hidden />
            </span>
            <div>
                <dt className="text-xs font-extrabold tracking-widest text-muted uppercase">{label}</dt>
                <dd className="font-bold">{children}</dd>
            </div>
        </div>
    );
}

export default function TrainingShow({ course, related = [], seats_left = null, testimonials = [] }: TrainingShowProps) {
    const full = seats_left !== null && seats_left <= 0;
    const enrol = waLink(`Olá! Gostaria de me inscrever na formação «${course.title}»${course.starts_on ? ` (início a ${formatDay(course.starts_on)})` : ''}.`);

    return (
        <PublicLayout title={course.title} description={course.summary ?? undefined}>
            <article>
                <header className="bg-forest pt-12 pb-32 text-white">
                    <Container className="max-w-4xl">
                        <Button variant="ghost" size="sm" href={routes.training} className="mb-8">
                            <ArrowLeft className="size-4" /> Todas as formações
                        </Button>
                        <div className="flex flex-wrap items-center gap-2">
                            {course.category && <Badge tone="amber">{course.category}</Badge>}
                            <Badge tone={course.registration_open ? 'green' : 'neutral'}>{course.registration_open ? 'Inscrições abertas' : 'Inscrições fechadas'}</Badge>
                        </div>
                        <h1 className="mt-4 text-4xl leading-tight font-bold sm:text-5xl">{course.title}</h1>
                        {course.summary && <p className="mt-4 text-xl text-white/80">{course.summary}</p>}
                    </Container>
                </header>

                <Container className="-mt-20 max-w-4xl">
                    {course.cover_url && <img src={course.cover_url} alt="" className="aspect-16/9 w-full rounded-3xl object-cover shadow-soft" />}
                    <div className="mt-8 rounded-3xl bg-white p-6 sm:p-10">
                        <dl className="grid gap-5 sm:grid-cols-2">
                            <Fact icon={MonitorPlay} label="Modalidade">
                                {course.mode}
                            </Fact>
                            {course.duration && (
                                <Fact icon={Clock} label="Duração">
                                    {course.duration}
                                </Fact>
                            )}
                            {course.starts_on && (
                                <Fact icon={CalendarDays} label="Início">
                                    {formatDay(course.starts_on)}
                                </Fact>
                            )}
                            {course.schedule && (
                                <Fact icon={Clock} label="Horário">
                                    {course.schedule}
                                </Fact>
                            )}
                            {course.price && (
                                <Fact icon={Coins} label="Preço">
                                    {course.price}
                                </Fact>
                            )}
                            {course.seats != null && (
                                <Fact icon={Users} label="Vagas">
                                    {course.seats}
                                </Fact>
                            )}
                            {course.audience && (
                                <Fact icon={Target} label="Destinatários">
                                    {course.audience}
                                </Fact>
                            )}
                        </dl>

                        {course.description && (
                            <div className="mt-8 border-t border-line pt-8">
                                <Markdown source={course.description} />
                            </div>
                        )}

                        <div id="inscricao" className="mt-10 border-t border-line pt-8">
                            <h2 className="text-2xl font-bold">{course.registration_open && !full ? 'Inscreva-se' : 'Fique a saber da próxima turma'}</h2>
                            {course.registration_open && seats_left !== null && seats_left > 0 && <p className="mt-1 font-bold text-teal">{seats_left === 1 ? 'Resta 1 vaga' : `Restam ${seats_left} vagas`}</p>}
                            {full && course.registration_open && <p className="mt-1 text-muted">A turma está cheia. Deixe os seus dados e avisamos se abrir uma vaga ou nova turma.</p>}
                            {!course.registration_open && <p className="mt-1 text-muted">As inscrições estão fechadas neste momento.</p>}
                            <div className="mt-5 rounded-2xl bg-cream p-5 sm:p-6">
                                <RegistrationForm course={course} full={full} />
                            </div>
                            <p className="mt-4 text-sm text-muted">
                                Prefere falar connosco?{' '}
                                <a className="font-bold text-teal underline" href={enrol}>
                                    Escreva no WhatsApp
                                </a>
                                .
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 rounded-3xl bg-white p-6 sm:p-10">
                        <h2 className="text-2xl font-bold">Testemunhos de formandos</h2>
                        {testimonials.length > 0 ? (
                            <ul className="mt-5 grid gap-4 md:grid-cols-2">
                                {testimonials.map((t) => (
                                    <li key={t.id}>
                                        <TestimonialCard t={t} />
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="mt-2 text-muted">Ainda não há testemunhos desta formação.</p>
                        )}
                        <details className="mt-6 rounded-2xl border border-line bg-cream p-5">
                            <summary className="cursor-pointer font-bold text-teal">Já fez esta formação? Partilhe o seu testemunho</summary>
                            <div className="mt-5">
                                <TestimonialForm courseId={course.id} contextPlaceholder="Ex.: Enfermeira, Formando" />
                            </div>
                        </details>
                    </div>

                    <div className="mt-8 rounded-3xl bg-white p-6 sm:p-10">
                        <CommentSection type="formacao" id={course.id} />
                    </div>
                </Container>
            </article>

            {related.length > 0 && (
                <Section tone="sand" className="mt-16">
                    <SectionHeading eyebrow="Continue a explorar" title="Outras formações" />
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {related.map((c) => (
                            <CourseCard key={c.id} course={c} />
                        ))}
                    </div>
                </Section>
            )}
        </PublicLayout>
    );
}
