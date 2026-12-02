import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './container';

type Tone = 'cream' | 'sand' | 'mint' | 'white' | 'forest';

const tones: Record<Tone, string> = {
    cream: 'bg-cream',
    sand: 'bg-sand',
    mint: 'bg-mint',
    white: 'bg-white',
    forest: 'bg-forest text-white',
};

/** Faixa de página com fundo, espaçamento e contentor centrado. */
export function Section({ id, tone = 'cream', className, children }: { id?: string; tone?: Tone; className?: string; children: ReactNode }) {
    return (
        <section id={id} className={cn('relative py-20 sm:py-24', tones[tone], className)}>
            <Container>{children}</Container>
        </section>
    );
}

export function SectionHeading({
    eyebrow,
    title,
    text,
    dark,
    className,
    children,
}: {
    eyebrow?: string;
    title: string;
    text?: string;
    dark?: boolean;
    className?: string;
    children?: ReactNode;
}) {
    return (
        <div className={cn('mb-10 flex flex-wrap items-end justify-between gap-6', className)}>
            <div className="max-w-2xl">
                {eyebrow && <p className={cn('mb-2 text-xs font-extrabold tracking-[0.2em] uppercase', dark ? 'text-sun' : 'text-teal')}>{eyebrow}</p>}
                <h2 className="text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
                {text && <p className={cn('mt-3 text-lg', dark ? 'text-white/75' : 'text-muted')}>{text}</p>}
            </div>
            {children}
        </div>
    );
}
