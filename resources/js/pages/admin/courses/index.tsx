import { router } from '@inertiajs/react';
import { ExternalLink, GraduationCap, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CourseFormModal } from '@/components/admin/course-form-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { cn } from '@/lib/cn';
import { formatDay } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminCoursesProps, Course } from '@/types';

export default function AdminCourses({ courses, categories }: AdminCoursesProps) {
    const [editing, setEditing] = useState<Course | 'new' | null>(null);
    const [deleting, setDeleting] = useState<Course | null>(null);
    const [busy, setBusy] = useState(false);

    const remove = () => {
        if (!deleting) return;
        setBusy(true);
        router.delete(routes.admin.course(deleting.id), {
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
            title="Formação"
            description="Cursos e formações do Centro de Formação, mostrados na página Formação do site."
            actions={
                <Button onClick={() => setEditing('new')}>
                    <Plus className="size-4" /> Nova formação
                </Button>
            }
        >
            {courses.length === 0 ? (
                <EmptyState icon={GraduationCap} title="Ainda não há formações" text="Crie a primeira: título, datas, preço e descrição. Pode guardá-la como rascunho até estar pronta.">
                    <Button onClick={() => setEditing('new')}>
                        <Plus className="size-4" /> Nova formação
                    </Button>
                </EmptyState>
            ) : (
                <div className="overflow-hidden rounded-3xl border border-line bg-white">
                    <ul className="divide-y divide-line">
                        {courses.map((c) => (
                            <li key={c.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">{c.cover_url && <img src={c.cover_url} alt="" className="size-full object-cover" loading="lazy" />}</div>
                                <div className="min-w-0 flex-1 basis-60">
                                    <button type="button" onClick={() => setEditing(c)} className="block max-w-full truncate text-left font-display text-lg font-bold hover:text-teal">
                                        {c.title}
                                    </button>
                                    <p className="truncate text-sm text-muted">
                                        {[c.category, c.mode, c.starts_on ? `início ${formatDay(c.starts_on)}` : null].filter(Boolean).join(' · ')}
                                    </p>
                                </div>
                                <Badge tone={c.registration_open ? 'blue' : 'neutral'}>{c.registration_open ? 'Inscrições abertas' : 'Inscrições fechadas'}</Badge>
                                <Badge tone={c.published ? 'green' : 'neutral'}>{c.published ? 'Publicada' : 'Rascunho'}</Badge>
                                <div className="flex gap-0.5">
                                    {c.published && (
                                        <a href={routes.course(c.slug)} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label={`Ver «${c.title}» no site`} title="Ver no site">
                                            <ExternalLink className="size-5" />
                                        </a>
                                    )}
                                    <button type="button" onClick={() => setEditing(c)} className={iconBtn} aria-label={`Editar «${c.title}»`} title="Editar">
                                        <Pencil className="size-5" />
                                    </button>
                                    <button type="button" onClick={() => setDeleting(c)} className={cn(iconBtn, 'hover:bg-[#f6dedb] hover:text-danger')} aria-label={`Remover «${c.title}»`} title="Remover">
                                        <Trash2 className="size-5" />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {editing && <CourseFormModal key={editing === 'new' ? 'new' : editing.id} course={editing === 'new' ? null : editing} categories={categories} onClose={() => setEditing(null)} />}
            {deleting && <ConfirmDialog title="Remover formação?" message={`«${deleting.title}» é apagada de forma definitiva. Se só quer escondê-la, passe-a a rascunho.`} loading={busy} onConfirm={remove} onCancel={() => setDeleting(null)} />}
        </AdminLayout>
    );
}
