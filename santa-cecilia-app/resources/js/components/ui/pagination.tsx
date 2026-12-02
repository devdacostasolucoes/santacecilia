import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { Paginated } from '@/types';
import { AppLink } from './app-link';

/** Paginação a partir do objecto do paginador do Laravel. Não mostra nada se só houver uma página. */
export function Pagination({ paginator }: { paginator: Paginated<unknown> }) {
    if (paginator.last_page <= 1) return null;

    const pages = paginator.links.filter((l) => /^\d+$/.test(l.label) && l.url);
    const arrow = 'grid size-10 place-items-center rounded-full border-2 border-line bg-white';

    return (
        <nav aria-label="Paginação" className="mt-12 flex items-center justify-center gap-2">
            {paginator.prev_page_url ? (
                <AppLink href={paginator.prev_page_url} aria-label="Página anterior" className={cn(arrow, 'hover:border-teal')}>
                    <ChevronLeft className="size-5" />
                </AppLink>
            ) : (
                <span className={cn(arrow, 'opacity-40')}>
                    <ChevronLeft className="size-5" />
                </span>
            )}
            {pages.map((l) => (
                <AppLink
                    key={l.label}
                    href={l.url as string}
                    aria-current={l.active ? 'page' : undefined}
                    className={cn('grid size-10 place-items-center rounded-full border-2 font-bold', l.active ? 'border-teal bg-teal text-white' : 'border-line bg-white hover:border-teal')}
                >
                    {l.label}
                </AppLink>
            ))}
            {paginator.next_page_url ? (
                <AppLink href={paginator.next_page_url} aria-label="Página seguinte" className={cn(arrow, 'hover:border-teal')}>
                    <ChevronRight className="size-5" />
                </AppLink>
            ) : (
                <span className={cn(arrow, 'opacity-40')}>
                    <ChevronRight className="size-5" />
                </span>
            )}
        </nav>
    );
}
