import { router } from '@inertiajs/react';
import { ExternalLink, Newspaper, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AppLink } from '@/components/ui/app-link';
import { StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { cn } from '@/lib/cn';
import { formatDateTime } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminNewsIndexProps, ArticleSummary } from '@/types';

const tabs = [
    { key: '', label: 'Todas', count: 'all' },
    { key: 'published', label: 'Publicadas', count: 'published' },
    { key: 'scheduled', label: 'Agendadas', count: 'scheduled' },
    { key: 'draft', label: 'Rascunhos', count: 'draft' },
] as const;

export default function AdminNewsIndex({ articles, filters, counts }: AdminNewsIndexProps) {
    const status = filters.status ?? '';
    const [query, setQuery] = useState(filters.q ?? '');
    const [deleting, setDeleting] = useState<ArticleSummary | null>(null);
    const [busy, setBusy] = useState(false);

    const search = (e: FormEvent) => {
        e.preventDefault();
        router.get(routes.admin.news, { status: status || undefined, q: query || undefined }, { preserveState: true });
    };

    const remove = () => {
        if (!deleting) return;
        setBusy(true);
        router.delete(routes.admin.newsItem(deleting.id), {
            preserveScroll: true,
            onFinish: () => {
                setBusy(false);
                setDeleting(null);
            },
        });
    };

    const iconBtn = 'grid size-10 place-items-center rounded-full text-muted transition hover:bg-sand hover:text-forest';

    return (
        <AdminLayout
            title="Notícias"
            description="Publique novidades, guarde rascunhos e agende a data de publicação."
            actions={
                <Button href={routes.admin.newsCreate}>
                    <Plus className="size-4" /> Nova notícia
                </Button>
            }
        >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <nav aria-label="Estado" className="flex flex-wrap gap-2">
                    {tabs.map((t) => (
                        <AppLink
                            key={t.key}
                            href={t.key ? `${routes.admin.news}?status=${t.key}` : routes.admin.news}
                            aria-current={status === t.key ? 'page' : undefined}
                            className={cn('inline-flex min-h-10 items-center gap-2 rounded-full border-2 px-4 text-sm font-bold', status === t.key ? 'border-teal bg-teal text-white' : 'border-teal/20 bg-white hover:border-teal')}
                        >
                            {t.label}
                            <span className={cn('text-xs', status === t.key ? 'text-white/80' : 'text-muted')}>{counts[t.count]}</span>
                        </AppLink>
                    ))}
                </nav>
                <form onSubmit={search} role="search" className="flex min-h-11 items-center gap-2 rounded-full border-2 border-line bg-white px-4 focus-within:border-teal">
                    <Search className="size-4 text-muted" aria-hidden />
                    <label className="sr-only" htmlFor="news-search">
                        Pesquisar notícias
                    </label>
                    <input id="news-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pesquisar título…" className="w-48 bg-transparent py-2 outline-none" />
                </form>
            </div>

            {articles.data.length === 0 ? (
                <EmptyState icon={Newspaper} title="Nenhuma notícia encontrada" text="Altere o filtro ou crie uma nova notícia.">
                    <Button href={routes.admin.newsCreate}>
                        <Plus className="size-4" /> Nova notícia
                    </Button>
                </EmptyState>
            ) : (
                <div className="overflow-hidden rounded-3xl border border-line bg-white">
                    <ul className="divide-y divide-line">
                        {articles.data.map((a) => (
                            <li key={a.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">{a.cover_url && <img src={a.cover_url} alt="" className="size-full object-cover" loading="lazy" />}</div>
                                <div className="min-w-0 flex-1 basis-60">
                                    <AppLink href={routes.admin.newsEdit(a.id)} className="block truncate font-display text-lg font-bold hover:text-teal">
                                        {a.title}
                                    </AppLink>
                                    <p className="text-sm text-muted">
                                        {a.category ?? 'Sem categoria'} · {a.state === 'draft' ? 'Sem data de publicação' : formatDateTime(a.published_at)}
                                    </p>
                                </div>
                                <StatusBadge state={a.state} />
                                <div className="flex gap-0.5">
                                    {a.state === 'published' && (
                                        <a href={routes.article(a.slug)} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label={`Ver «${a.title}» no site`} title="Ver no site">
                                            <ExternalLink className="size-5" />
                                        </a>
                                    )}
                                    <AppLink href={routes.admin.newsEdit(a.id)} className={iconBtn} aria-label={`Editar «${a.title}»`} title="Editar">
                                        <Pencil className="size-5" />
                                    </AppLink>
                                    <button type="button" onClick={() => setDeleting(a)} className={cn(iconBtn, 'hover:bg-[#f6dedb] hover:text-danger')} aria-label={`Remover «${a.title}»`} title="Remover">
                                        <Trash2 className="size-5" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            <Pagination paginator={articles} />

            {deleting && <ConfirmDialog title="Remover notícia?" message={`«${deleting.title}» será apagada de forma definitiva. Se só quer escondê-la do público, passe-a a rascunho.`} loading={busy} onConfirm={remove} onCancel={() => setDeleting(null)} />}
        </AdminLayout>
    );
}
