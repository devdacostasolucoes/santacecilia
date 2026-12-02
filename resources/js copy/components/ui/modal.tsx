import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';

export function Modal({
    title,
    onClose,
    children,
    footer,
    size = 'md',
}: {
    title: string;
    onClose: () => void;
    children: ReactNode;
    footer?: ReactNode;
    size?: 'md' | 'lg';
}) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        const previous = document.body.style.overflow;
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = previous;
        };
    }, [onClose]);

    return createPortal(
        <div className="fixed inset-0 z-100 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={title}>
            <div className="absolute inset-0 bg-forest/60 backdrop-blur-sm" onClick={onClose} />
            <div className={cn('fade-up relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-3xl bg-white shadow-2xl', size === 'lg' ? 'max-w-3xl' : 'max-w-xl')}>
                <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
                    <h2 className="text-xl font-bold">{title}</h2>
                    <button type="button" onClick={onClose} aria-label="Fechar" className="grid size-9 place-items-center rounded-full hover:bg-sand">
                        <X className="size-5" />
                    </button>
                </div>
                <div className="overflow-y-auto px-6 py-5">{children}</div>
                {footer && <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line bg-cream px-6 py-4">{footer}</div>}
            </div>
        </div>,
        document.body,
    );
}
