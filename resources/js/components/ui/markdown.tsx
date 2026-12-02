import { Fragment, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Renderizador de Markdown simples e seguro (sem HTML cru, sem dependências).
 * Suporta: ## títulos, **negrito**, *itálico*, `código`, listas, citações, [ligações](url) e ![imagens](url).
 * Só aceita ligações http(s), mailto, tel, caminhos relativos e âncoras.
 */
const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/|#)/i;
const TOKEN = /(!\[[^\]]*\]\([^)\s]+\)|\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;

function inline(text: string, key: string): ReactNode[] {
    return text
        .split(TOKEN)
        .filter(Boolean)
        .map((part, i): ReactNode => {
            const k = `${key}-${i}`;
            let m = part.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
            if (m) return SAFE_URL.test(m[2]) ? <img key={k} src={m[2]} alt={m[1]} loading="lazy" className="my-2 w-full rounded-2xl" /> : null;
            m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
            if (m) {
                return SAFE_URL.test(m[2]) ? (
                    <a key={k} href={m[2]} className="font-bold text-teal underline underline-offset-2" {...(/^https?:/i.test(m[2]) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {m[1]}
                    </a>
                ) : (
                    m[1]
                );
            }
            if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={k}>{part.slice(2, -2)}</strong>;
            if (/^\*[^*\n]+\*$/.test(part)) return <em key={k}>{part.slice(1, -1)}</em>;
            if (/^`[^`]+`$/.test(part)) return <code key={k} className="rounded bg-sand px-1.5 py-0.5 text-[0.9em]">{part.slice(1, -1)}</code>;
            return part;
        });
}

function block(raw: string, i: number): ReactNode {
    const text = raw.trim();
    if (!text) return null;
    const lines = text.split('\n');
    const key = `b${i}`;

    const heading = text.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
        return heading[1].length === 3 ? (
            <h3 key={key} className="pt-2 text-xl font-bold">
                {inline(heading[2], key)}
            </h3>
        ) : (
            <h2 key={key} className="pt-4 text-2xl font-bold">
                {inline(heading[2], key)}
            </h2>
        );
    }
    if (lines.every((l) => /^>\s?/.test(l))) {
        return (
            <blockquote key={key} className="border-l-4 border-sun bg-sand/60 px-5 py-3 font-display text-lg italic">
                {lines.map((l, j) => (
                    <Fragment key={j}>
                        {j > 0 && <br />}
                        {inline(l.replace(/^>\s?/, ''), `${key}-${j}`)}
                    </Fragment>
                ))}
            </blockquote>
        );
    }
    if (lines.every((l) => /^[-*]\s+/.test(l))) {
        return (
            <ul key={key} className="list-disc space-y-1 pl-6 marker:text-teal">
                {lines.map((l, j) => (
                    <li key={j}>{inline(l.replace(/^[-*]\s+/, ''), `${key}-${j}`)}</li>
                ))}
            </ul>
        );
    }
    if (lines.every((l) => /^\d+\.\s+/.test(l))) {
        return (
            <ol key={key} className="list-decimal space-y-1 pl-6 marker:font-bold marker:text-teal">
                {lines.map((l, j) => (
                    <li key={j}>{inline(l.replace(/^\d+\.\s+/, ''), `${key}-${j}`)}</li>
                ))}
            </ol>
        );
    }
    return (
        <p key={key}>
            {lines.map((l, j) => (
                <Fragment key={j}>
                    {j > 0 && <br />}
                    {inline(l, `${key}-${j}`)}
                </Fragment>
            ))}
        </p>
    );
}

export function Markdown({ source, className }: { source: string; className?: string }) {
    // Garante que os títulos ficam sempre num bloco próprio.
    const normalised = source.replace(/\r\n/g, '\n').replace(/^(#{1,3} .*)$/gm, '\n$1\n');
    return <div className={cn('space-y-4 text-[1.05rem] leading-relaxed', className)}>{normalised.split(/\n{2,}/).map(block)}</div>;
}
