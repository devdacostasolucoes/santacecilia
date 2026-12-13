import { cn } from '@/lib/cn';
import { initials } from '@/lib/format';

/** Fotografia redonda ou, se não houver, as iniciais do nome. */
export function Avatar({ name, src, className }: { name: string; src?: string | null; className?: string }) {
    return src ? (
        <img src={src} alt="" loading="lazy" className={cn('rounded-full bg-sand object-cover', className)} />
    ) : (
        <span aria-hidden className={cn('grid place-items-center rounded-full bg-mint font-display font-bold text-teal-d', className)}>
            {initials(name)}
        </span>
    );
}
