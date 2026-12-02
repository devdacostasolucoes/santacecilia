import type { ReactNode } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { clinic, waLink } from '@/lib/site';

function Row({ icon: Icon, title, children }: { icon: typeof Phone; title: string; children: ReactNode }) {
    return (
        <li className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-sun">
                <Icon className="size-6" aria-hidden />
            </span>
            <div>
                <strong className="block">{title}</strong>
                <span className="text-[#c5dcd8]">{children}</span>
            </div>
        </li>
    );
}

export function ContactSection() {
    return (
        <Section id="contactos" tone="forest" className="bg-forest-2">
            <div className="grid items-center gap-12 lg:grid-cols-2">
                <div>
                    <p className="mb-2 text-xs font-extrabold tracking-[0.2em] text-sun uppercase">Fale connosco</p>
                    <h2 className="text-3xl font-bold sm:text-4xl">Estamos perto de si</h2>
                    <ul className="my-8 grid gap-5">
                        <Row icon={MapPin} title="Morada">
                            {clinic.address.map((l) => (
                                <span key={l} className="block">
                                    {l}
                                </span>
                            ))}
                        </Row>
                        <Row icon={Phone} title="Telefone">
                            <a href={clinic.phoneHref} className="font-bold text-white">
                                {clinic.phone}
                            </a>
                        </Row>
                        {clinic.hours.length > 0 && (
                            <Row icon={Clock} title="Horário">
                                {clinic.hours.map((h) => (
                                    <span key={h.label} className="block">
                                        {h.label}: <strong className="text-white">{h.value}</strong>
                                    </span>
                                ))}
                            </Row>
                        )}
                    </ul>
                    <div className="flex flex-wrap gap-3">
                        <Button variant="wa" size="lg" href={waLink('Olá! Gostaria de falar com a Clínica Santa Cecília.')}>
                            <MessageCircle className="size-5" /> Falar no WhatsApp
                        </Button>
                        <Button variant="ghost" size="lg" href={clinic.mapsUrl}>
                            <ExternalLink className="size-5" /> Abrir no mapa
                        </Button>
                    </div>
                </div>

                <a
                    href={clinic.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir a localização da clínica no Google Maps"
                    className="group relative grid aspect-4/3 place-items-center overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_45%,#1b6f67,#0c4640)]"
                >
                    <svg viewBox="0 0 400 260" className="absolute inset-0 size-full" aria-hidden>
                        <path d="M0 190C90 150 130 210 220 160S350 90 400 120M0 60C70 90 150 40 230 70S340 40 400 20M120 0C130 90 100 150 140 260M290 0C270 80 300 170 270 260" fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth="10" strokeLinecap="round" />
                    </svg>
                    <span className="relative grid place-items-center gap-3 text-center transition group-hover:-translate-y-1">
                        <span className="rounded-3xl bg-white p-3 shadow-2xl">
                            <Logo variant="symbol" className="size-20" />
                        </span>
                        <span className="rounded-full bg-white px-4 py-1.5 text-sm font-extrabold text-forest">Condomínio BPC · Talatona</span>
                    </span>
                </a>
            </div>
        </Section>
    );
}
