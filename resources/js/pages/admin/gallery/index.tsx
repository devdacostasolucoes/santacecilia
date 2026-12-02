import { router } from '@inertiajs/react';
import { Images, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PhotoCard } from '@/components/admin/photo-card';
import { PhotoFormModal } from '@/components/admin/photo-form-modal';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterChips } from '@/components/ui/filter-chips';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminGalleryProps, Photo } from '@/types';

export default function AdminGallery({ photos, categories }: AdminGalleryProps) {
    const [category, setCategory] = useState('Todas');
    const [query, setQuery] = useState('');
    // "novo=1" no endereço (atalho do painel) abre logo o formulário.
    const [editing, setEditing] = useState<Photo | 'new' | null>(() => (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('novo') ? 'new' : null));
    const [deleting, setDeleting] = useState<Photo | null>(null);
    const [busy, setBusy] = useState(false);

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase();
        return photos.filter((p) => (category === 'Todas' || p.category === category) && (!q || `${p.title} ${p.description ?? ''}`.toLowerCase().includes(q)));
    }, [photos, category, query]);

    const toggle = (p: Photo) => router.put(routes.admin.photo(p.id), { published: !p.published }, { preserveScroll: true });

    const remove = () => {
        if (!deleting) return;
        setBusy(true);
        router.delete(routes.admin.photo(deleting.id), {
            preserveScroll: true,
            onFinish: () => {
                setBusy(false);
                setDeleting(null);
            },
        });
    };

    return (
        <AdminLayout
            title="Galeria"
            description="Fotografias que aparecem na página inicial e na página Galeria do site."
            actions={
                <Button onClick={() => setEditing('new')}>
                    <Plus className="size-4" /> Adicionar fotografia
                </Button>
            }
        >
            {photos.length === 0 ? (
                <EmptyState icon={Images} title="A galeria ainda está vazia" text="Adicione a primeira fotografia: escolha a imagem, dê-lhe um título e uma categoria.">
                    <Button onClick={() => setEditing('new')}>
                        <Plus className="size-4" /> Adicionar fotografia
                    </Button>
                </EmptyState>
            ) : (
                <>
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <FilterChips
                            label="Filtrar por categoria"
                            value={category}
                            onChange={setCategory}
                            options={[{ value: 'Todas', label: 'Todas', count: photos.length }, ...categories.map((c) => ({ value: c, label: c, count: photos.filter((p) => p.category === c).length }))]}
                        />
                        <label className="flex min-h-11 items-center gap-2 rounded-full border-2 border-line bg-white px-4 focus-within:border-teal">
                            <Search className="size-4 text-muted" aria-hidden />
                            <span className="sr-only">Pesquisar fotografias</span>
                            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pesquisar…" className="w-44 bg-transparent py-2 outline-none" />
                        </label>
                    </div>

                    {visible.length === 0 ? (
                        <EmptyState icon={Search} title="Nenhuma fotografia encontrada" text="Experimente outra categoria ou outra palavra." />
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {visible.map((p) => (
                                <PhotoCard key={p.id} photo={p} onEdit={() => setEditing(p)} onDelete={() => setDeleting(p)} onToggle={() => toggle(p)} />
                            ))}
                        </div>
                    )}
                </>
            )}

            {editing && <PhotoFormModal photo={editing === 'new' ? null : editing} categories={categories} onClose={() => setEditing(null)} />}
            {deleting && <ConfirmDialog title="Remover fotografia?" message={`«${deleting.title}» deixa de aparecer no site e o ficheiro é apagado. Esta acção não pode ser desfeita.`} loading={busy} onConfirm={remove} onCancel={() => setDeleting(null)} />}
        </AdminLayout>
    );
}
