import { ArrowRight, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Section, SectionHeading } from '@/components/ui/section';
import { routes } from '@/lib/routes';
import type { ArticleSummary } from '@/types';
import { NewsCard } from './news-card';

/** Últimas notícias publicadas (a área admin decide o que aparece aqui). */
export function NewsSection({ articles }: { articles: ArticleSummary[] }) {
    return (
        <Section id="noticias" tone="sand">
            <SectionHeading eyebrow="Novidades" title="Notícias e eventos" text="O que se passa na Clínica Santa Cecília.">
                {articles.length > 0 && (
                    <Button variant="outline" href={routes.news}>
                        Todas as notícias <ArrowRight className="size-4" />
                    </Button>
                )}
            </SectionHeading>
            {articles.length === 0 ? (
                <EmptyState icon={Newspaper} title="Ainda não há notícias" text="Volte em breve para ver as novidades da clínica." />
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.slice(0, 3).map((a) => (
                        <NewsCard key={a.id} article={a} />
                    ))}
                </div>
            )}
        </Section>
    );
}
