import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox, Field, TextArea, TextInput } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';
import { routes } from '@/lib/routes';
import type { Photo } from '@/types';
import { ImageDropzone } from './image-dropzone';

/** Adicionar (photo = null) ou editar uma fotografia da galeria. Envia como multipart para o Laravel. */
export function PhotoFormModal({ photo, categories, onClose }: { photo: Photo | null; categories: string[]; onClose: () => void }) {
    const form = useForm<{ title: string; description: string; category: string; published: boolean; featured: boolean; image: File | null; _method?: 'put' }>({
        title: photo?.title ?? '',
        description: photo?.description ?? '',
        category: photo?.category ?? categories[0] ?? '',
        published: photo?.published ?? true,
        featured: photo?.featured ?? false,
        image: null,
        ...(photo ? { _method: 'put' as const } : {}),
    });
    const { data, setData, errors, processing } = form;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(photo ? routes.admin.photo(photo.id) : routes.admin.gallery, { forceFormData: true, preserveScroll: true, onSuccess: onClose });
    };

    return (
        <Modal
            title={photo ? 'Editar fotografia' : 'Adicionar fotografia'}
            onClose={onClose}
            footer={
                <>
                    <Button variant="outline" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="photo-form" loading={processing}>
                        {photo ? 'Guardar alterações' : 'Publicar fotografia'}
                    </Button>
                </>
            }
        >
            <form id="photo-form" onSubmit={submit} className="grid gap-5" noValidate>
                <ImageDropzone file={data.image} currentUrl={photo?.url} onChange={(f) => setData('image', f)} error={errors.image} />

                <Field label="Título" error={errors.title}>
                    {(id) => <TextInput id={id} value={data.title} invalid={!!errors.title} placeholder="Ex.: Receção principal" onChange={(e) => setData('title', e.target.value)} />}
                </Field>

                <Field label="Categoria" error={errors.category} hint="Escolha uma existente ou escreva uma nova.">
                    {(id) => (
                        <>
                            <TextInput id={id} list="photo-categories" value={data.category} invalid={!!errors.category} placeholder="Ex.: Instalações" onChange={(e) => setData('category', e.target.value)} />
                            <datalist id="photo-categories">
                                {categories.map((c) => (
                                    <option key={c} value={c} />
                                ))}
                            </datalist>
                        </>
                    )}
                </Field>

                <Field label="Descrição (opcional)" error={errors.description}>
                    {(id) => <TextArea id={id} rows={3} value={data.description} placeholder="Uma frase sobre a fotografia." onChange={(e) => setData('description', e.target.value)} />}
                </Field>

                <div className="grid gap-4 rounded-2xl bg-cream p-4">
                    <Checkbox label="Publicada no site" hint="Desmarque para guardar a fotografia sem a mostrar ao público." checked={data.published} onChange={(v) => setData('published', v)} />
                    <Checkbox label="Destaque" hint="As fotografias em destaque aparecem primeiro na página inicial." checked={data.featured} onChange={(v) => setData('featured', v)} />
                </div>
            </form>
        </Modal>
    );
}
