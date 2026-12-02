import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { clinic, waLink } from '@/lib/site';

/** Barra fixa no telemóvel: Ligar · WhatsApp · Marcar. É o que a maioria dos utentes usa. */
export function MobileDock() {
    const item = 'flex min-h-12 items-center justify-center gap-2 rounded-2xl text-sm font-extrabold text-white';
    return (
        <nav aria-label="Acções rápidas" className="fixed inset-x-2 bottom-2 z-60 grid grid-cols-[1fr_1fr_1.4fr] gap-1.5 rounded-3xl bg-forest/95 p-1.5 shadow-2xl backdrop-blur sm:hidden">
            <a href={clinic.phoneHref} className={item}>
                <Phone className="size-4" aria-hidden /> Ligar
            </a>
            <a href={waLink('Olá! Gostaria de falar com a Clínica Santa Cecília.')} target="_blank" rel="noopener noreferrer" className={item}>
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
            </a>
            <a href="/#marcar" className={`${item} bg-sun text-forest!`}>
                <CalendarCheck className="size-4" aria-hidden /> Marcar
            </a>
        </nav>
    );
}
