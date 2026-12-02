import { Image as ImageIcon, Maximize2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterChips } from '@/components/ui/filter-chips';
import type { Photo } from '@/types';
import { Lightbox } from './lightbox';

/**
 * Galeria reutilizável: filtros por categoria (opcional), grelha em colunas e visualizador em ecrã inteiro.
 * Usada na página inicial (com `limit`) e na página /galeria (completa).
 */
export function GalleryBrowser({ photos, categories = [], limit, showFilters = true }: { photos: Photo[]; categories?: string[]; limit?: number; showFilters?: boolean }) {
    const [category, setCategory] = useState('Todas');
    const [open, setOpen] = useState<number | null>(null);

    const visible = useMemo(() => {
        const list = photos.filter((p) => category === 'Todas' || p.category === category);
        return limit ? list.slice(0, limit) : list;
    }, [photos, category, limit]);

    if (photos.length === 0) {
        return <EmptyState icon={ImageIcon} title="A galeria será actualizada em breve" text="Estamos a preparar as melhores fotografias da clínica." />;
    }

    return (
        <div>
            {showFilters && categories.length > 0 && (
                <FilterChips
                    className="mb-8"
                    label="Filtrar por categoria"
                    value={category}
                    onChange={setCategory}
                    options={[{ value: 'Todas', label: 'Todas', count: photos.length }, ...categories.map((c) => ({ value: c, label: c, count: photos.filter((p) => p.category === c).length }))]}
                />
            )}

            <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {visible.map((p, i) => (
                    <li key={p.id} className="mb-4 break-inside-avoid">
                        <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-2xl bg-sand text-left" aria-label={`Ampliar: ${p.title}`}>
                            <img src={p.url} alt={p.title} loading="lazy" className="h-auto w-full transition duration-500 group-hover:scale-105" />
                            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-forest/85 to-transparent p-4 pt-12 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                                <span>
                                    <span className="block font-display font-bold">{p.title}</span>
                                    <span className="text-xs tracking-widest text-sun uppercase">{p.category}</span>
                                </span>
                                <Maximize2 className="size-5 shrink-0" aria-hidden />
                            </span>
                        </button>
                    </li>
                ))}
            </ul>

            {open !== null && <Lightbox photos={visible} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
        </div>
    );
}
