import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Photo } from '@/types';

/** Fotografia em ecrã inteiro, com setas, teclado (← → Esc) e legenda. */
export function Lightbox({ photos, index, onClose, onChange }: { photos: Photo[]; index: number; onClose: () => void; onChange: (index: number) => void }) {
    const photo = photos[index];
    const prev = () => onChange((index - 1 + photos.length) % photos.length);
    const next = () => onChange((index + 1) % photos.length);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        const previous = document.body.style.overflow;
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = previous;
        };
    });

    if (!photo) return null;
    const btn = 'absolute grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25';

    return createPortal(
        <div className="fixed inset-0 z-110 flex flex-col bg-black/92" role="dialog" aria-modal="true" aria-label={photo.title}>
            <button type="button" onClick={onClose} aria-label="Fechar" className={`${btn} top-4 right-4`}>
                <X className="size-6" />
            </button>
            {photos.length > 1 && (
                <>
                    <button type="button" onClick={prev} aria-label="Fotografia anterior" className={`${btn} top-1/2 left-3 -translate-y-1/2`}>
                        <ChevronLeft className="size-7" />
                    </button>
                    <button type="button" onClick={next} aria-label="Fotografia seguinte" className={`${btn} top-1/2 right-3 -translate-y-1/2`}>
                        <ChevronRight className="size-7" />
                    </button>
                </>
            )}
            <div className="flex min-h-0 flex-1 items-center justify-center p-4 pt-16" onClick={onClose}>
                <img src={photo.url} alt={photo.title} className="max-h-full max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
            </div>
            <div className="px-6 pb-6 text-center text-white">
                <p className="font-display text-xl font-bold">{photo.title}</p>
                {photo.description && <p className="mx-auto mt-1 max-w-2xl text-sm text-white/75">{photo.description}</p>}
                <p className="mt-2 text-xs tracking-widest text-white/50 uppercase">
                    {photo.category} · {index + 1} / {photos.length}
                </p>
            </div>
        </div>,
        document.body,
    );
}
