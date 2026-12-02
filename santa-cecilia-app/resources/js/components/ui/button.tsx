import { LoaderCircle } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { AppLink } from './app-link';

export type ButtonVariant = 'primary' | 'sun' | 'wa' | 'outline' | 'ghost' | 'light' | 'danger' | 'soft';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
    'inline-flex items-center justify-center gap-2 rounded-full border-2 border-transparent font-bold whitespace-nowrap transition hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
    primary: 'bg-teal text-white hover:bg-teal-d',
    sun: 'bg-sun text-forest hover:bg-[#ffc566]',
    wa: 'bg-wa text-white hover:bg-[#0e7340]',
    outline: 'border-forest/25 bg-transparent text-forest hover:border-forest hover:bg-mint',
    ghost: 'border-white/50 text-white hover:bg-white/10',
    light: 'bg-white text-forest hover:bg-mint',
    soft: 'bg-mint text-teal-d hover:bg-[#cfe9e1]',
    danger: 'bg-danger text-white hover:bg-[#a82c23]',
};

const sizes: Record<ButtonSize, string> = {
    sm: 'min-h-9 px-4 text-sm',
    md: 'min-h-11 px-5 text-[0.95rem]',
    lg: 'min-h-13 px-7 text-lg',
};

type Props = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Se existir, renderiza uma ligação em vez de um <button>. */
    href?: string;
    loading?: boolean;
    className?: string;
    children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export function Button({ variant = 'primary', size = 'md', href, loading, className, children, ...rest }: Props) {
    const classes = cn(base, variants[variant], sizes[size], className);

    if (href !== undefined) {
        return (
            <AppLink href={href} className={classes}>
                {children}
            </AppLink>
        );
    }

    return (
        <button type="button" {...rest} disabled={rest.disabled || loading} className={classes}>
            {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
            {children}
        </button>
    );
}
