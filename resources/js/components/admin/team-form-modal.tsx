import { useForm } from '@inertiajs/react';
import { FileText } from 'lucide-react';
import { useRef, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox, Field, TextArea, TextInput } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';
import { routes } from '@/lib/routes';
import type { TeamMember } from '@/types';
import { ImageDropzone } from './image-dropzone';
import { MarkdownEditor } from './markdown-editor';

type Data = {
    name: string;
    title: string;
    role: string;
    department: string;
    summary: string;
    bio: string;
    experience: string;
    education: string;
    sort_order: number;
    published: boolean;
    photo: File | null;
    remove_photo: boolean;
    cv: File | null;
    remove_cv: boolean;
    _method?: 'put';
};

/** Adicionar (member = null) ou editar um profissional: dados, fotografia e currículo (PDF). */
export function TeamFormModal({ member, departments, onClose }: { member: TeamMember | null; departments: string[]; onClose: () => void }) {
    const cvInput = useRef<HTMLInputElement>(null);
    const form = useForm<Data>({
        name: member?.name ?? '',
        title: member?.title ?? '',
        role: member?.role ?? '',
        department: member?.department ?? departments[0] ?? 'Corpo clínico',
        summary: member?.summary ?? '',
        bio: member?.bio ?? '',
        experience: member?.experience ?? '',
        education: member?.education ?? '',
        sort_order: member?.sort_order ?? 0,
        published: member?.published ?? true,
        photo: null,
        remove_photo: false,
        cv: null,
        remove_cv: false,
        ...(member ? { _method: 'put' as const } : {}),
    });
    const { data, setData, errors, processing } = form;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(member ? routes.admin.teamMember(member.id) : routes.admin.team, { forceFormData: true, preserveScroll: true, onSuccess: onClose });
    };

    const keepCv = member?.cv_url && !data.remove_cv && !data.cv;

    return (
        <Modal
            title={member ? 'Editar profissional' : 'Adicionar profissional'}
            size="lg"
            onClose={onClose}
            footer={
                <>
                    <Button variant="outline" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="team-form" loading={processing}>
                        {member ? 'Guardar alterações' : 'Adicionar'}
                    </Button>
                </>
            }
        >
            <form id="team-form" onSubmit={submit} className="grid gap-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-[11rem_1fr]">
                    <ImageDropzone
                        aspect="aspect-square"
                        file={data.photo}
                        currentUrl={data.remove_photo ? null : member?.photo_url}
                        error={errors.photo}
                        onChange={(f) => setData((d) => ({ ...d, photo: f, remove_photo: false }))}
                        onRemove={() => setData('remove_photo', true)}
                    />
                    <div className="grid content-start gap-5">
                        <div className="grid gap-5 sm:grid-cols-[6rem_1fr]">
                            <Field label="Tratamento" error={errors.title}>
                                {(id) => <TextInput id={id} value={data.title} placeholder="Dr." list="team-titles" onChange={(e) => setData('title', e.target.value)} />}
                            </Field>
                            <Field label="Nome" error={errors.name}>
                                {(id) => <TextInput id={id} value={data.name} invalid={!!errors.name} onChange={(e) => setData('name', e.target.value)} />}
                            </Field>
                        </div>
                        <datalist id="team-titles">
                            {['Dr.', 'Dra.', 'Enf.', 'Enfª.', 'Prof.', 'Eng.'].map((t) => (
                                <option key={t} value={t} />
                            ))}
                        </datalist>
                        <Field label="Cargo ou especialidade" error={errors.role}>
                            {(id) => <TextInput id={id} value={data.role} invalid={!!errors.role} placeholder="Ex.: Cardiologia" onChange={(e) => setData('role', e.target.value)} />}
                        </Field>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Grupo na página" error={errors.department} hint="Agrupa os cartões: Direcção, Corpo clínico…">
                        {(id) => (
                            <>
                                <TextInput id={id} value={data.department} list="team-departments" invalid={!!errors.department} onChange={(e) => setData('department', e.target.value)} />
                                <datalist id="team-departments">
                                    {[...new Set(['Direcção', 'Corpo clínico', 'Enfermagem', ...departments])].map((d) => (
                                        <option key={d} value={d} />
                                    ))}
                                </datalist>
                            </>
                        )}
                    </Field>
                    <Field label="Ordem" error={errors.sort_order} hint="Número menor aparece primeiro.">
                        {(id) => <TextInput id={id} type="number" min={0} value={String(data.sort_order)} onChange={(e) => setData('sort_order', Number(e.target.value) || 0)} />}
                    </Field>
                </div>

                <Field label="Resumo (opcional)" error={errors.summary} hint="Uma ou duas frases, mostradas no cartão.">
                    {(id) => <TextArea id={id} rows={2} maxLength={300} value={data.summary} onChange={(e) => setData('summary', e.target.value)} />}
                </Field>
                <Field label="Apresentação" error={errors.bio}>
                    {(id) => <MarkdownEditor id={id} rows={6} value={data.bio} onChange={(v) => setData('bio', v)} />}
                </Field>
                <Field label="Experiência profissional" error={errors.experience} hint="Dica: uma lista, com um cargo por linha («- » no início).">
                    {(id) => <MarkdownEditor id={id} rows={6} value={data.experience} onChange={(v) => setData('experience', v)} />}
                </Field>
                <Field label="Formação académica" error={errors.education}>
                    {(id) => <MarkdownEditor id={id} rows={5} value={data.education} onChange={(v) => setData('education', v)} />}
                </Field>

                <div className="grid gap-3 rounded-2xl bg-cream p-4">
                    <p className="font-bold">Currículo (PDF, opcional)</p>
                    {keepCv && (
                        <p className="flex flex-wrap items-center gap-3 text-sm">
                            <FileText className="size-4 text-teal" aria-hidden />
                            <a href={member!.cv_url!} target="_blank" rel="noopener noreferrer" className="font-bold text-teal underline">
                                Ver currículo actual
                            </a>
                            <button type="button" className="font-bold text-danger" onClick={() => setData('remove_cv', true)}>
                                Remover
                            </button>
                        </p>
                    )}
                    <input
                        ref={cvInput}
                        type="file"
                        accept="application/pdf"
                        aria-label="Ficheiro do currículo"
                        className="block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-teal file:px-4 file:py-2 file:font-bold file:text-white"
                        onChange={(e) => setData((d) => ({ ...d, cv: e.target.files?.[0] ?? null, remove_cv: false }))}
                    />
                    {errors.cv && <p className="text-sm font-bold text-danger">{errors.cv}</p>}
                    <p className="text-xs text-muted">Só PDF, até 5 MB. O currículo fica disponível para descarregar no perfil público.</p>
                </div>

                <Checkbox label="Visível no site" hint="Desmarque para guardar o perfil sem o mostrar ao público." checked={data.published} onChange={(v) => setData('published', v)} />
            </form>
        </Modal>
    );
}
