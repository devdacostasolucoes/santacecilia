import { useForm } from '@inertiajs/react';
import { CalendarClock, Save, Send } from 'lucide-react';
import { StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox, Field, TextArea, TextInput } from '@/components/ui/field';
import { previewState, toLocalInput } from '@/lib/format';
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
    // Já visível ao público (não é rascunho nem agendada): o botão principal só guarda as alterações.
    const isLive = article?.state === 'published';

    /** draft = rascunho · now = publicar já · schedule = data escolhida · keep = guardar mantendo a data. */
    const save = (action: 'draft' | 'now' | 'schedule' | 'keep') => {
        form.transform((d) => ({
            ...d,
            status: action === 'draft' ? 'draft' : 'published',
            publish_now: action === 'now' ? 1 : 0, // o servidor usa a hora actual
            published_at: action === 'schedule' || action === 'keep' ? d.published_at : '',
        }));
        form.post(article ? routes.admin.newsItem(article.id) : routes.admin.news, { forceFormData: true, preserveScroll: true });
    };

    const scheduleState = previewState('published', data.published_at);

    return (
        <form
            noValidate
            onSubmit={(e) => {
                e.preventDefault();
                save(isLive ? 'keep' : 'now');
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
                    <Checkbox label="Destaque" hint="Mantém a notícia no topo das listas." checked={data.featured} onChange={(v) => setData('featured', v)} />
                    <div className="grid gap-2 pt-1">
                        <Button type="submit" loading={processing} size="lg">
                            <Send className="size-4" /> {isLive ? 'Guardar alterações' : 'Publicar agora'}
                        </Button>
                        <Button variant="outline" disabled={processing} onClick={() => save('draft')}>
                            <Save className="size-4" /> {isLive ? 'Passar a rascunho' : 'Guardar rascunho'}
                        </Button>
                    </div>

                    {!isLive && (
                        <div className="grid gap-3 border-t border-line pt-4">
                            <Field label="Ou agendar para mais tarde" error={errors.published_at} hint="Fica visível ao público a partir desta data e hora.">
                                {(id) => <TextInput id={id} type="datetime-local" value={data.published_at} invalid={!!errors.published_at} onChange={(e) => setData('published_at', e.target.value)} />}
                            </Field>
                            {data.published_at && scheduleState === 'published' && <p className="rounded-xl bg-[#fcebcb] px-3 py-2 text-sm text-[#8a5a0a]">Esta data já passou: use «Publicar agora».</p>}
                            <Button variant="soft" disabled={processing || !data.published_at || scheduleState !== 'scheduled'} onClick={() => save('schedule')}>
                                <CalendarClock className="size-4" /> Agendar publicação
                            </Button>
                        </div>
                    )}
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
