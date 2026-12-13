import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox, Field, SelectInput, TextArea, TextInput } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';
import { routes } from '@/lib/routes';
import type { Course, CourseMode } from '@/types';
import { ImageDropzone } from './image-dropzone';
import { MarkdownEditor } from './markdown-editor';

type Data = {
    title: string;
    category: string;
    mode: CourseMode;
    summary: string;
    description: string;
    duration: string;
    starts_on: string;
    schedule: string;
    price: string;
    seats: string;
    audience: string;
    registration_open: boolean;
    published: boolean;
    sort_order: number;
    cover: File | null;
    remove_cover: boolean;
    _method?: 'put';
};

/** Adicionar (course = null) ou editar uma formação do Centro de Formação. */
export function CourseFormModal({ course, categories, onClose }: { course: Course | null; categories: string[]; onClose: () => void }) {
    const form = useForm<Data>({
        title: course?.title ?? '',
        category: course?.category ?? '',
        mode: course?.mode ?? 'Presencial',
        summary: course?.summary ?? '',
        description: course?.description ?? '',
        duration: course?.duration ?? '',
        starts_on: course?.starts_on ?? '',
        schedule: course?.schedule ?? '',
        price: course?.price ?? '',
        seats: course?.seats != null ? String(course.seats) : '',
        audience: course?.audience ?? '',
        registration_open: course?.registration_open ?? true,
        published: course?.published ?? false,
        sort_order: course?.sort_order ?? 0,
        cover: null,
        remove_cover: false,
        ...(course ? { _method: 'put' as const } : {}),
    });
    const { data, setData, errors, processing } = form;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(course ? routes.admin.course(course.id) : routes.admin.courses, { forceFormData: true, preserveScroll: true, onSuccess: onClose });
    };

    return (
        <Modal
            title={course ? 'Editar formação' : 'Nova formação'}
            size="lg"
            onClose={onClose}
            footer={
                <>
                    <Button variant="outline" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="course-form" loading={processing}>
                        {course ? 'Guardar alterações' : 'Criar formação'}
                    </Button>
                </>
            }
        >
            <form id="course-form" onSubmit={submit} className="grid gap-5" noValidate>
                <Field label="Título" error={errors.title}>
                    {(id) => <TextInput id={id} value={data.title} invalid={!!errors.title} placeholder="Ex.: Suporte Básico de Vida" onChange={(e) => setData('title', e.target.value)} />}
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Área" error={errors.category} hint="Escolha uma existente ou escreva uma nova.">
                        {(id) => (
                            <>
                                <TextInput id={id} list="course-categories" value={data.category} placeholder="Ex.: Urgência" onChange={(e) => setData('category', e.target.value)} />
                                <datalist id="course-categories">
                                    {categories.map((c) => (
                                        <option key={c} value={c} />
                                    ))}
                                </datalist>
                            </>
                        )}
                    </Field>
                    <Field label="Modalidade" error={errors.mode}>
                        {(id) => (
                            <SelectInput id={id} value={data.mode} onChange={(e) => setData('mode', e.target.value as CourseMode)}>
                                {(['Presencial', 'Online', 'Híbrido'] as const).map((m) => (
                                    <option key={m}>{m}</option>
                                ))}
                            </SelectInput>
                        )}
                    </Field>
                </div>

                <Field label="Resumo" error={errors.summary} hint="Frase curta mostrada na lista de formações.">
                    {(id) => <TextArea id={id} rows={2} maxLength={300} value={data.summary} onChange={(e) => setData('summary', e.target.value)} />}
                </Field>

                <Field label="Descrição completa" error={errors.description} hint="Conteúdos, objectivos, certificado, o que levar…">
                    {(id) => <MarkdownEditor id={id} rows={8} value={data.description} onChange={(v) => setData('description', v)} />}
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Data de início" error={errors.starts_on}>
                        {(id) => <TextInput id={id} type="date" value={data.starts_on} onChange={(e) => setData('starts_on', e.target.value)} />}
                    </Field>
                    <Field label="Duração" error={errors.duration}>
                        {(id) => <TextInput id={id} value={data.duration} placeholder="Ex.: 20 horas, 3 dias" onChange={(e) => setData('duration', e.target.value)} />}
                    </Field>
                    <Field label="Horário" error={errors.schedule}>
                        {(id) => <TextInput id={id} value={data.schedule} placeholder="Ex.: Sábados, 9h–13h" onChange={(e) => setData('schedule', e.target.value)} />}
                    </Field>
                    <Field label="Preço" error={errors.price} hint="Texto livre. Deixe vazio para não mostrar.">
                        {(id) => <TextInput id={id} value={data.price} placeholder="Ex.: 25 000 Kz" onChange={(e) => setData('price', e.target.value)} />}
                    </Field>
                    <Field label="Vagas" error={errors.seats}>
                        {(id) => <TextInput id={id} type="number" min={0} value={data.seats} onChange={(e) => setData('seats', e.target.value)} />}
                    </Field>
                    <Field label="Destinatários" error={errors.audience}>
                        {(id) => <TextInput id={id} value={data.audience} placeholder="Ex.: Profissionais de saúde" onChange={(e) => setData('audience', e.target.value)} />}
                    </Field>
                </div>

                <div>
                    <p className="mb-2 font-bold">Imagem de capa</p>
                    <ImageDropzone
                        aspect="aspect-16/9"
                        file={data.cover}
                        currentUrl={data.remove_cover ? null : course?.cover_url}
                        error={errors.cover}
                        onChange={(f) => setData((d) => ({ ...d, cover: f, remove_cover: false }))}
                        onRemove={() => setData('remove_cover', true)}
                    />
                </div>

                <div className="grid gap-4 rounded-2xl bg-cream p-4">
                    <Checkbox label="Publicada no site" hint="Desmarque para guardar como rascunho." checked={data.published} onChange={(v) => setData('published', v)} />
                    <Checkbox label="Inscrições abertas" hint="Quando fechadas, o site mostra «Avisem-me da próxima turma»." checked={data.registration_open} onChange={(v) => setData('registration_open', v)} />
                    <Field label="Ordem na lista" error={errors.sort_order} hint="Número menor aparece primeiro.">
                        {(id) => <TextInput id={id} type="number" min={0} className="max-w-32" value={String(data.sort_order)} onChange={(e) => setData('sort_order', Number(e.target.value) || 0)} />}
                    </Field>
                </div>
            </form>
        </Modal>
    );
}
