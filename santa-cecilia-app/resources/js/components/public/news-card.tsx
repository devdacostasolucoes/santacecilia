import { Logo } from '@/components/brand/logo';
import { AppLink } from '@/components/ui/app-link';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/cn';
import { formatDate } from '@/lib/format';
import { routes } from '@/lib/routes';
import type { ArticleSummary } from '@/types';

/** Cartão de notícia: reutilizado na página inicial, na lista de notícias e nos "relacionados". */
export function NewsCard({ article, className }: { article: ArticleSummary; className?: string }) {
    return (
        <article className={cn('group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-soft', className)}>
            <AppLink href={routes.article(article.slug)} className="flex h-full flex-col">
                <div className="relative aspect-16/10 overflow-hidden bg-linear-to-br from-leaf/40 to-teal/30">
                    {article.cover_url ? (
                        <img src={article.cover_url} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                    ) : (
                        <Logo variant="symbol" className="m-auto size-full max-w-32 p-8 opacity-70" />
                    )}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                        {article.category && <Badge tone="green">{article.category}</Badge>}
                        <time dateTime={article.published_at ?? undefined}>{formatDate(article.published_at)}</time>
                    </div>
                    <h3 className="font-display text-xl leading-snug font-bold group-hover:text-teal">{article.title}</h3>
                    {article.excerpt && <p className="line-clamp-3 text-[0.95rem] text-muted">{article.excerpt}</p>}
                    <span className="mt-auto pt-3 text-sm font-extrabold text-teal">Ler notícia →</span>
                </div>
            </AppLink>
        </article>
    );
}
