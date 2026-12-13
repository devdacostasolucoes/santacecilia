import { CalendarCheck, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useBooking } from './booking-context';
import { BookingWidget } from './booking-widget';

/** Botão "Marcar consulta" + modal com o BookingWidget completo. */
export function BookingModal() {
    const { service } = useBooking();
    const [open, setOpen] = useState(false);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const previousService = useRef(service);

    // Outra secção da página escolheu um serviço: abrimos o modal.
    useEffect(() => {
        if (service && service !== previousService.current) setOpen(true);
        previousService.current = service;
    }, [service]);

    // Links para #marcar (menu, rodapé, cartões) também abrem o modal.
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (!(e.target as Element).closest('a[href$="#marcar"]')) return;
            e.preventDefault();
            setOpen(true);
        };
        if (window.location.hash === '#marcar') setOpen(true);
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, []);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog || !open) return;
        if (!dialog.open) dialog.showModal();
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = overflow;
            dialog.close();
        };
    }, [open]);

    return (
        <div id="marcar" className="scroll-mt-28">
            <Button size="lg" className="bg-sun! text-forest!" aria-haspopup="dialog" onClick={() => setOpen(true)}>
                <CalendarCheck className="size-5" /> Marcar consulta
            </Button>

            {/* Fica sempre montado, para não perder o que já foi preenchido ao fechar. */}
            <dialog
                ref={dialogRef}
                aria-label="Marcar consulta"
                onClose={() => setOpen(false)}
                onClick={(e) => e.target === e.currentTarget && setOpen(false)}
                className="m-auto max-h-[92dvh] w-[min(34rem,calc(100%-1.5rem))] overflow-y-auto overscroll-contain bg-transparent p-0 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm"
            >
                <div className="mb-2 flex justify-end">
                    <button type="button" onClick={() => setOpen(false)} aria-label="Fechar" className="grid size-11 place-items-center rounded-full bg-white text-ink">
                        <X className="size-5" />
                    </button>
                </div>
                <BookingWidget />
            </dialog>
        </div>
    );
}
