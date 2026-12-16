import { Lock, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { partners } from '@/lib/images';
import { routes } from '@/lib/routes';
import { clinic } from '@/lib/site';

export function SiteFooter() {
    return (
        <footer className="bg-[#072926] pt-14 pb-28 text-[0.92rem] text-[#a9c7c2] sm:pb-10">
            <Container>
                <div className="grid gap-10 md:grid-cols-[1fr_1.3fr_1fr]">
                    <div>
                        <span className="inline-block rounded-2xl bg-white px-4 py-2">
                            <Logo className="h-12" />
                        </span>
                        <p className="mt-4 max-w-sm">{clinic.tagline} Cuidados de saúde de alta qualidade, com profissionalismo, empatia e tecnologia.</p>
                    </div>

                    <div>
                        <h2 className="font-sans text-sm font-bold tracking-widest text-white uppercase">Parceiros e seguradoras</h2>
                        <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-3 xl:grid-cols-4">
                            {partners.map((p) => (
                                <li key={p.name} className="grid h-14 place-items-center rounded-xl bg-white p-2">
                                    <img src={p.logo} alt={p.name} loading="lazy" className="max-h-10 w-auto max-w-full object-contain" />
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3 text-xs">Confirme a sua cobertura pelo WhatsApp antes da consulta.</p>
                    </div>

                    <div>
                        <h2 className="font-sans text-sm font-bold tracking-widest text-white uppercase">Contactos</h2>
                        <ul className="mt-4 space-y-3">
                            <li className="flex gap-2">
                                <MapPin className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden />
                                <span>{clinic.address.join(', ')}</span>
                            </li>
                            <li className="flex gap-2">
                                <Phone className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden />
                                <a href={clinic.phoneHref} className="font-bold text-white">
                                    {clinic.phone}
                                </a>
                            </li>
                        </ul>
                        <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 font-bold">
                            <li>
                                <AppLink href={routes.community} className="hover:text-white">
                                    Comunidade e testemunhos
                                </AppLink>
                            </li>
                            <li>
                                <AppLink href={routes.feedback} className="hover:text-white">
                                    Reclamações e sugestões
                                </AppLink>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs">
                    <p className="max-w-2xl">
                        © {new Date().getFullYear()} {clinic.name}. {clinic.registration}.
                    </p>
                    <AppLink href={routes.login} className="inline-flex items-center gap-1.5 hover:text-white">
                        <Lock className="size-3.5" aria-hidden /> Área reservada
                    </AppLink>
                </div>
            </Container>
        </footer>
    );
}
