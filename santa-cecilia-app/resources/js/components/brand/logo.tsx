import { brand } from '@/lib/images';
import { cn } from '@/lib/cn';

/** Logótipo completo (com nome) ou só o símbolo. A altura define o tamanho. */
export function Logo({ variant = 'full', className }: { variant?: 'full' | 'symbol'; className?: string }) {
    if (variant === 'symbol') {
        return <img src={brand.symbol} alt="" aria-hidden="true" className={cn('size-10 object-contain', className)} />;
    }
    return <img src={brand.logo} alt="Clínica Santa Cecília" className={cn('h-12 w-auto', className)} />;
}
