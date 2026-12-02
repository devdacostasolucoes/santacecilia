import { Newspaper } from 'lucide-react';
import { NewsCard } from '@/components/public/news-card';
import { PageHero } from '@/components/public/page-hero';
import { AppLink } from '@/components/ui/app-link';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { Section } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import PublicLayout from '@/layouts/public-layout';
import type { NewsIndexProps } from '@/types';

export default function NewsIndex({ articles, categories, filters }: NewsIndexProps) {
    const active = filters.category ?? null;
    const pill = (isActive: boolean) => cn('inline-flex min-h-10 items-center rounded-full border-2 px-4 text-sm font-bold transition', isActive ? 'border-teal bg-teal text-white' : 'border-teal/20 bg-white hover:border-teal');

    return (
        <PublicLayout title="Notícias" description="Novidades, eventos e campanhas da Clínica Santa Cecília.">
            <PageHero eyebrow="Notícias" title="Novidades e eventos" text="O que se passa na Clínica Santa Cecília: campanhas, formações e comunicados." />
            <Section>
                {categories.length > 0 && (
                    <nav aria-label="Categorias" className="mb-10 flex flex-wrap gap-2">
                        <AppLink href={routes.news} className={pill(!active)}>
                            Todas
                        </AppLink>
                        {categories.map((c) => (
                            <AppLink key={c} href={`${routes.news}?category=${encodeURIComponent(c)}`} className={pill(active === c)}>
                                {c}
                            </AppLink>
                        ))}
                    </nav>
                )}

                {articles.data.length === 0 ? (
                    <EmptyState icon={Newspaper} title="Sem notícias nesta categoria" text="Volte em breve para ver as novidades da clínica." />
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {articles.data.map((a) => (
                            <NewsCard key={a.id} article={a} />
                        ))}
                    </div>
                )}
                <Pagination paginator={articles} />
            </Section>
        </PublicLayout>
    );
}
