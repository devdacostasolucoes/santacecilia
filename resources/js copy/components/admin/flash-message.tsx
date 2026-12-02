import { usePage } from '@inertiajs/react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import type { SharedProps } from '@/types';

/** Mensagem de sucesso/erro vinda do servidor (flash), com fecho automático. */
export function FlashMessage() {
    const { flash } = usePage<SharedProps>().props;
    const message = flash?.success ?? flash?.error ?? null;
    const isError = !flash?.success && !!flash?.error;
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        setVisible(true);
        if (!message) return;
        const timer = setTimeout(() => setVisible(false), 6000);
        return () => clearTimeout(timer);
    }, [message]);

    if (!message || !visible) return null;

    return (
        <div role="status" className={cn('fade-up mb-6 flex items-center gap-3 rounded-2xl border px-5 py-3.5 font-bold', isError ? 'border-danger/30 bg-[#f6dedb] text-danger' : 'border-teal/25 bg-mint text-teal-d')}>
            {isError ? <CircleAlert className="size-5 shrink-0" aria-hidden /> : <CircleCheck className="size-5 shrink-0" aria-hidden />}
            <span className="flex-1">{message}</span>
            <button type="button" onClick={() => setVisible(false)} aria-label="Fechar mensagem" className="grid size-7 place-items-center rounded-full hover:bg-black/5">
                <X className="size-4" />
            </button>
        </div>
    );
}
