import { Check, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { clinic, waLink } from '@/lib/site';
import { BookingModal } from './booking-modal';

const points = ['26 especialidades num só lugar', 'Banco de Urgências e consulta externa', 'Utentes particulares e com seguro'];

function PulseLine() {
    return (
        <svg className="pulse-line absolute inset-x-0 bottom-24 -z-10 h-35 w-full" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M0 80H300L330 80L350 40L380 112L410 14L440 80H700L720 80L736 54L758 104L780 80H1200" />
        </svg>
    );
}

/** `image`: fotografia fixa da clínica (ou, na falta dela, uma da galeria). */
export function Hero({ image }: { image?: string | null }) {
    return (
        <section className="relative isolate overflow-hidden bg-forest pt-14 pb-44 text-white sm:pt-20">
            {image && <img src={image} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />}
            {!image && <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(900px_500px_at_85%_10%,#15605a_0%,transparent_60%),radial-gradient(700px_400px_at_0%_100%,#0d4a45_0%,transparent_60%)]" />}
            {/* véu leve: só o suficiente para o texto continuar legível, deixando ver a fotografia */}
            {image && <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-forest/85 via-forest/45 to-forest/10 max-lg:from-forest/75 max-lg:via-forest/55 max-lg:to-forest/40" />}
            <PulseLine />

            <Container>
                <div className="max-w-2xl">
                    <p className="text-xs font-extrabold tracking-[0.2em] text-sun uppercase">Clínica Santa Cecília · Talatona, Luanda</p>
                    <h1 className="mt-4 mb-5 text-[2.6rem] leading-[1.05] font-bold sm:text-6xl">
                        Saúde com <em className="text-sun">ritmo</em> humano.
                    </h1>
                    <p className="max-w-136 text-lg text-[#cfe3df]">Uma equipa que o ouve sem pressas, do Banco de Urgências à consulta externa. Marque em menos de um minuto e fale connosco pelo WhatsApp.</p>
                    <ul className="my-6 grid gap-2">
                        {points.map((p) => (
                            <li key={p} className="flex items-center gap-3 font-bold">
                                <span className="grid size-6 place-items-center rounded-full bg-sun/15 text-sun">
                                    <Check className="size-4" strokeWidth={3} />
                                </span>
                                {p}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-wrap gap-3">
                        <BookingModal />
                        <Button variant="wa" size="lg" href={waLink('Olá! Gostaria de falar com a Clínica Santa Cecília.')}>
                            <MessageCircle className="size-5" /> Falar no WhatsApp
                        </Button>
                        <Button variant="ghost" size="lg" href={clinic.phoneHref}>
                            <Phone className="size-5" /> Ligar
                        </Button>
                    </div>
                </div>
            </Container>
        </section>
    );
}
    