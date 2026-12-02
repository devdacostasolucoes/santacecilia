import { Lock, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { clinic, nav } from '@/lib/site';
import { routes } from '@/lib/routes';

export function SiteFooter() {
    return (
        <footer className="bg-[#072926] pt-14 pb-28 text-[0.92rem] text-[#a9c7c2] sm:pb-10">
            <Container>
                <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
                    <div>
                        <span className="inline-block rounded-2xl bg-white px-4 py-2">
                            <Logo className="h-12" />
                        </span>
                        <p className="mt-4 max-w-sm">{clinic.tagline} Cuidados de saúde de alta qualidade, com profissionalismo, empatia e tecnologia.</p>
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
                    </div>

                    <div>
                        <h2 className="font-sans text-sm font-bold tracking-widest text-white uppercase">Navegação</h2>
                        <ul className="mt-4 space-y-2">
                            {nav.map((n) => (
                                <li key={n.href}>
                                    <AppLink href={n.href} className="hover:text-white">
                                        {n.label}
                                    </AppLink>
                                </li>
                            ))}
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
