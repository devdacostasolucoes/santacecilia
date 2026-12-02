import { CalendarHeart } from 'lucide-react';
import { useState } from 'react';
import { Logo } from '@/components/brand/logo';
import { Section } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import { about } from '@/lib/content';
import { clinic } from '@/lib/site';
import type { Photo } from '@/types';
import { StatsBand } from './stats-band';

const tabs = ['Missão', 'Visão', 'Valores'] as const;
type Tab = (typeof tabs)[number];

export function AboutSection({ photo }: { photo?: Photo }) {
    const [tab, setTab] = useState<Tab>('Missão');

    return (
        <Section id="sobre" tone="sand">
            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative">
                    <div
                        className="aspect-4/5 overflow-hidden rounded-[2rem] bg-linear-to-br from-leaf to-teal shadow-soft"
                        role={photo ? 'img' : undefined}
                        aria-label={photo?.title}
                        style={photo ? { backgroundImage: `url(${photo.url})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
                    >
                        {!photo && <Logo variant="symbol" className="m-auto size-full max-w-60 p-12 opacity-90" />}
                    </div>
                    <p className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-soft">
                        <CalendarHeart className="size-6 text-ember" aria-hidden />
                        <span className="text-sm leading-tight">
                            <strong className="block">Inaugurada a {clinic.opened}</strong>
                            <span className="text-muted">Talatona, Luanda</span>
                        </span>
                    </p>
                </div>

                <div>
                    <p className="mb-2 text-xs font-extrabold tracking-[0.2em] text-teal uppercase">Sobre nós</p>
                    <h2 className="text-3xl leading-tight font-bold sm:text-4xl">Cuidar com excelência, humanismo e tecnologia</h2>
                    <p className="mt-4 text-lg text-muted">{about.intro}</p>

                    <div role="tablist" aria-label="Missão, visão e valores" className="mt-7 flex gap-2">
                        {tabs.map((t) => (
                            <button
                                key={t}
                                type="button"
                                role="tab"
                                id={`tab-${t}`}
                                aria-selected={tab === t}
                                aria-controls="tabpanel-sobre"
                                onClick={() => setTab(t)}
                                className={cn('min-h-11 rounded-full px-5 font-bold transition', tab === t ? 'bg-forest text-white' : 'bg-white hover:bg-mint')}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    <div role="tabpanel" id="tabpanel-sobre" aria-labelledby={`tab-${tab}`} className="fade-up mt-5 rounded-3xl bg-white p-6" key={tab}>
                        {tab === 'Missão' && (
                            <ul className="space-y-3">
                                {about.mission.map((m) => (
                                    <li key={m} className="flex gap-3">
                                        <span className="mt-2.5 size-2 shrink-0 rounded-full bg-sun" aria-hidden />
                                        {m}
                                    </li>
                                ))}
                            </ul>
                        )}
                        {tab === 'Visão' && <p>{about.vision}</p>}
                        {tab === 'Valores' && (
                            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                                {about.values.map((v) => (
                                    <div key={v.name}>
                                        <dt className="font-display text-lg font-bold text-teal">{v.name}</dt>
                                        <dd className="text-sm text-muted">{v.text}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </div>
                </div>
            </div>

            <StatsBand />
        </Section>
    );
}
