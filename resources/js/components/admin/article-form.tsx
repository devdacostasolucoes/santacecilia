import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { CalendarClock, Save, Send, Zap } from 'lucide-react';
import { StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox, Field, TextArea, TextInput } from '@/components/ui/field';
import { previewState, toLocalInput } from '@/lib/format';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import type { Article } from '@/types';
import { ImageDropzone } from './image-dropzone';
import { MarkdownEditor } from './markdown-editor';

type FormData = {
    title: string;
    category: string;
    excerpt: string;
    body: string;
    status: 'draft' | 'published';
    published_at: string;
    featured: boolean;
    cover: File | null;
    remove_cover: boolean;
    _method?: 'put';
};

/** Formulário de notícia (criar e editar): texto, capa, estado, data de publicação e destaque. */
export function ArticleForm({ article, categories }: { article: Article | null; categories: string[] }) {
    const form = useForm<FormData>({
        title: article?.title ?? '',
        category: article?.category ?? '',
        excerpt: article?.excerpt ?? '',
        body: article?.body ?? '',
        status: article && article.state !== 'draft' ? 'published' : 'draft',
        published_at: toLocalInput(article?.published_at),
        featured: article?.featured ?? false,
        cover: null,
        remove_cover: false,
        ...(article ? { _method: 'put' as const } : {}),
    });
    const { data, setData, errors, processing } = form;
    // "Publicar agora" ou "Agendar": escolha explícita, em vez de depender de a data estar preenchida.
    const wasLive = article !== null && article.state !== 'draft';
    const [mode, setMode] = useState<'now' | 'schedule'>(article?.state === 'scheduled' ? 'schedule' : 'now');

    const save = (status: 'draft' | 'published') => {
        form.transform((d) => ({
            ...d,
            status,
            // agora: sem data (o servidor usa o momento actual) ou mantém a data original se já estava publicada
            published_at: status === 'draft' ? '' : mode === 'schedule' ? d.published_at : wasLive ? d.published_at : '',
        }));
        form.post(article ? routes.admin.newsItem(article.id) : routes.admin.news, { forceFormData: true, preserveScroll: true });
    };

    const publishState = mode === 'schedule' ? previewState('published', data.published_at) : 'published';
    const publishLabel = mode === 'schedule' ? 'Agendar publicação' : wasLive ? 'Guardar alterações' : 'Publicar agora';

    return (
        <form
            noValidate
            onSubmit={(e) => {
                e.preventDefault();
                save('published');
            }}
            className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]"
        >
            <div className="grid gap-6 rounded-3xl border border-line bg-white p-6 sm:p-8">
                <Field label="Título" error={errors.title}>
                    {(id) => <TextInput id={id} value={data.title} invalid={!!errors.title} placeholder="Título da notícia" className="font-display text-xl font-bold" onChange={(e) => setData('title', e.target.value)} />}
                </Field>
                <Field label="Resumo" error={errors.excerpt} hint="Aparece nos cartões e na partilha. Duas frases chegam.">
                    {(id) => <TextArea id={id} rows={3} value={data.excerpt} maxLength={300} placeholder="Resumo curto da notícia" onChange={(e) => setData('excerpt', e.target.value)} />}
                </Field>
                <Field label="Texto" error={errors.body} hint="Use a barra para negrito, títulos, listas, ligações e imagens (por endereço).">
                    {(id) => <MarkdownEditor id={id} value={data.body} error={errors.body} onChange={(v) => setData('body', v)} />}
                </Field>
            </div>

            <aside className="grid gap-5 lg:sticky lg:top-6">
                <section className="grid gap-4 rounded-3xl border border-line bg-white p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-sans text-sm font-extrabold tracking-widest text-muted uppercase">Publicação</h2>
                        {article && <StatusBadge state={article.state} />}
                    </div>
                    <div role="radiogroup" aria-label="Quando publicar" className="grid grid-cols-2 gap-2">
                        {([
                            ['now', 'Agora', Zap],
                            ['schedule', 'Agendar', CalendarClock],
                        ] as const).map(([value, label, Icon]) => (
                            <button
                                key={value}
                                type="button"
                                role="radio"
                                aria-checked={mode === value}
                                onClick={() => setMode(value)}
                                className={cn('flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 text-sm font-bold transition', mode === value ? 'border-teal bg-teal text-white' : 'border-line bg-cream hover:border-teal')}
                            >
                                <Icon className="size-4" aria-hidden /> {label}
                            </button>
                        ))}
                    </div>
                    {mode === 'schedule' && (
                        <Field label="Data e hora de publicação" error={errors.published_at} hint="A notícia fica visível ao público a partir desta data e hora.">
                            {(id) => <TextInput id={id} type="datetime-local" value={data.published_at} invalid={!!errors.published_at} onChange={(e) => setData('published_at', e.target.value)} />}
                        </Field>
                    )}
                    {mode === 'schedule' && publishState === 'scheduled' && (
                        <p className="flex items-start gap-2 rounded-xl bg-[#dcebf6] px-3 py-2 text-sm text-ocean">
                            <CalendarClock className="mt-0.5 size-4 shrink-0" aria-hidden /> Ficará visível ao público só nessa data.
                        </p>
                    )}
                    {mode === 'schedule' && publishState === 'published' && data.published_at && (
                        <p className="rounded-xl bg-[#fcebcb] px-3 py-2 text-sm text-[#8a5a0a]">Esta data já passou: a notícia será publicada de imediato.</p>
                    )}
                    <Checkbox label="Destaque" hint="Mantém a notícia no topo das listas." checked={data.featured} onChange={(v) => setData('featured', v)} />
                    <div className="grid gap-2 pt-1">
                        <Button type="submit" loading={processing} size="lg" disabled={mode === 'schedule' && !data.published_at}>
                            <Send className="size-4" /> {publishLabel}
                        </Button>
                        <Button variant="outline" disabled={processing} onClick={() => save('draft')}>
                            <Save className="size-4" /> {wasLive ? 'Passar a rascunho' : 'Guardar rascunho'}
                        </Button>
                    </div>
                </section>

                <section className="grid gap-3 rounded-3xl border border-line bg-white p-5">
                    <h2 className="font-sans text-sm font-extrabold tracking-widest text-muted uppercase">Imagem de capa</h2>
                    <ImageDropzone
                        aspect="aspect-16/10"
                        file={data.cover}
                        currentUrl={data.remove_cover ? null : article?.cover_url}
                        error={errors.cover}
                        onChange={(f) => setData((d) => ({ ...d, cover: f, remove_cover: false }))}
                        onRemove={() => setData('remove_cover', true)}
                    />
                </section>

                <section className="grid gap-3 rounded-3xl border border-line bg-white p-5">
                    <Field label="Categoria" error={errors.category}>
                        {(id) => (
                            <>
                                <TextInput id={id} list="article-categories" value={data.category} placeholder="Ex.: Eventos" onChange={(e) => setData('category', e.target.value)} />
                                <datalist id="article-categories">
                                    {categories.map((c) => (
                                        <option key={c} value={c} />
                                    ))}
                                </datalist>
                            </>
                        )}
                    </Field>
                </section>
            </aside>
        </form>
    );
}
