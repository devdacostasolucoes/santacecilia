import { Heart, Target } from 'lucide-react';
import { CalendarHeart } from 'lucide-react';
import { PageHero } from '@/components/public/page-hero';
import { StatsBand } from '@/components/public/stats-band';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { about } from '@/lib/content';
import { routes } from '@/lib/routes';
import { clinic } from '@/lib/site';
import PublicLayout from '@/layouts/public-layout';

export default function About() {
    return (
        <PublicLayout title="Sobre nós" description="Missão, visão e valores da Clínica Santa Cecília.">
            <PageHero eyebrow="Sobre nós" title="Cuidar com excelência, humanismo e tecnologia" text={about.intro} />

            <Section>
                <p className="mb-8 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-soft">
                    <CalendarHeart className="size-6 text-ember" aria-hidden />
                    <span>
                        Inaugurada a <strong>{clinic.opened}</strong>, em Talatona, Luanda.
                    </span>
                </p>

                <div className="grid gap-6 lg:grid-cols-2">
                    <article className="rounded-3xl border border-line bg-white p-7">
                        <Target className="mb-3 size-8 text-teal" aria-hidden />
                        <h2 className="text-2xl font-bold">Missão</h2>
                        <ul className="mt-4 space-y-3">
                            {about.mission.map((m) => (
                                <li key={m} className="flex gap-3">
                                    <span className="mt-2.5 size-2 shrink-0 rounded-full bg-sun" aria-hidden />
                                    {m}
                                </li>
                            ))}
                        </ul>
                    </article>
                    <article className="rounded-3xl border border-line bg-white p-7">
                        <Heart className="mb-3 size-8 text-ember" aria-hidden />
                        <h2 className="text-2xl font-bold">Visão</h2>
                        <p className="mt-4">{about.vision}</p>
                    </article>
                </div>

                <h2 className="mt-14 mb-6 text-3xl font-bold">Os nossos valores</h2>
                <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {about.values.map((v) => (
                        <div key={v.name} className="rounded-3xl bg-mint/60 p-6">
                            <dt className="font-display text-xl font-bold text-teal-d">{v.name}</dt>
                            <dd className="mt-1 text-muted">{v.text}</dd>
                        </div>
                    ))}
                </dl>

                <StatsBand />

                <div className="mt-12 flex flex-wrap gap-3">
                    <Button href={routes.team}>Conheça a equipa</Button>
                    <Button variant="outline" href={routes.specialties}>
                        Ver especialidades
                    </Button>
                </div>
            </Section>
        </PublicLayout>
    );
}
