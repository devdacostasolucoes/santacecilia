import { Container } from '@/components/ui/container';
import { BookingWidget } from './booking-widget';

/** Faixa com o formulário de marcação, para as páginas interiores (o destino de `useBooking().choose`). */
export function BookingBand({ title = 'Marque a sua consulta', text = 'Escolha o serviço e o dia: a equipa confirma consigo pelo WhatsApp.' }: { title?: string; text?: string }) {
    return (
        <section className="bg-forest py-16 text-white sm:py-20" aria-label="Marcar consulta">
            <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
                <div>
                    <p className="text-xs font-extrabold tracking-[0.2em] text-sun uppercase">Marcação</p>
                    <h2 className="mt-3 text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
                    <p className="mt-4 max-w-md text-lg text-white/75">{text}</p>
                </div>
                <BookingWidget />
            </Container>
        </section>
    );
}
