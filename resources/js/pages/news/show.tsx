import { ArrowLeft, MessageCircle } from 'lucide-react';
import { CommentSection } from '@/components/public/comment-section';
import { NewsCard } from '@/components/public/news-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Markdown } from '@/components/ui/markdown';
import { Section, SectionHeading } from '@/components/ui/section';
import { formatDate } from '@/lib/format';
import { routes } from '@/lib/routes';
import PublicLayout from '@/layouts/public-layout';
import type { NewsShowProps } from '@/types';

export default function NewsShow({ article, related }: NewsShowProps) {
    const shareText = `${article.title} — Clínica Santa Cecília ${typeof window !== 'undefined' ? window.location.href : ''}`;

    return (
        <PublicLayout title={article.title} description={article.excerpt ?? undefined}>
            <article>
                <header className="bg-forest pt-12 pb-32 text-white">
                    <Container className="max-w-4xl">
                        <Button variant="ghost" size="sm" href={routes.news} className="mb-8">
                            <ArrowLeft className="size-4" /> Todas as notícias
                        </Button>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-white/75">
                            {article.category && <Badge tone="amber">{article.category}</Badge>}
                            <time dateTime={article.published_at ?? undefined}>{formatDate(article.published_at)}</time>
                            {article.author && <span>· {article.author}</span>}
                        </div>
                        <h1 className="mt-4 text-4xl leading-tight font-bold sm:text-5xl">{article.title}</h1>
                        {article.excerpt && <p className="mt-4 text-xl text-white/80">{article.excerpt}</p>}
                    </Container>
                </header>

                <Container className="-mt-20 max-w-4xl">
                    {article.cover_url && <img src={article.cover_url} alt="" className="aspect-16/9 w-full rounded-3xl object-cover shadow-soft" />}
                    <div className="mt-10 rounded-3xl bg-white p-6 sm:p-10">
                        <Markdown source={article.body} />
                        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                            <span className="font-bold">Partilhar:</span>
                            <Button variant="wa" size="sm" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}>
                                <MessageCircle className="size-4" /> WhatsApp
                            </Button>
                        </div>
                    </div>
                    <div className="mt-8 rounded-3xl bg-white p-6 sm:p-10">
                        <CommentSection type="noticia" id={article.id} />
                    </div>
                </Container>
            </article>

            {related.length > 0 && (
                <Section tone="sand" className="mt-16">
                    <SectionHeading eyebrow="Continue a ler" title="Outras notícias" />
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {related.map((a) => (
                            <NewsCard key={a.id} article={a} />
                        ))}
                    </div>
                </Section>
            )}
        </PublicLayout>
    );
}
