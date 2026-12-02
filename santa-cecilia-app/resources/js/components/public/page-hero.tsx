import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';

/** Cabeçalho das páginas interiores (galeria, notícias…). */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
    return (
        <section className="relative overflow-hidden bg-forest py-16 text-white sm:py-20">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(800px_400px_at_90%_0%,#15605a_0%,transparent_60%)]" />
            <Container className="relative">
                <p className="text-xs font-extrabold tracking-[0.2em] text-sun uppercase">{eyebrow}</p>
                <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-bold sm:text-5xl">{title}</h1>
                {text && <p className="mt-4 max-w-2xl text-lg text-white/75">{text}</p>}
                {children}
            </Container>
        </section>
    );
}
