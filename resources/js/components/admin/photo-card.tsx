import { Eye, EyeOff, Pencil, Star, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/cn';
import { formatShortDate } from '@/lib/format';
import type { Photo } from '@/types';

export function PhotoCard({ photo, onEdit, onDelete, onToggle }: { photo: Photo; onEdit: () => void; onDelete: () => void; onToggle: () => void }) {
    const action = 'grid size-10 place-items-center rounded-full text-muted transition hover:bg-sand hover:text-forest';
    return (
        <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white">
            <div className="relative aspect-4/3 bg-sand">
                <img src={photo.url} alt={photo.title} loading="lazy" className={cn('size-full object-cover', !photo.published && 'opacity-50 grayscale')} />
                <div className="absolute top-3 left-3 flex gap-1.5">
                    {!photo.published && <Badge tone="neutral">Oculta</Badge>}
                    {photo.featured && (
                        <Badge tone="amber">
                            <Star className="size-3" aria-hidden /> Destaque
                        </Badge>
                    )}
                </div>
            </div>
            <div className="flex flex-1 flex-col gap-1 p-4">
                <h3 className="line-clamp-1 font-display text-lg font-bold">{photo.title}</h3>
                <p className="text-xs font-bold tracking-wide text-teal uppercase">{photo.category}</p>
                {photo.description && <p className="line-clamp-2 text-sm text-muted">{photo.description}</p>}
                <div className="mt-auto flex items-center justify-between pt-3">
                    <span className="text-xs text-muted">{formatShortDate(photo.created_at)}</span>
                    <div className="flex gap-0.5">
                        <button type="button" onClick={onToggle} className={action} aria-label={photo.published ? `Esconder «${photo.title}» do site` : `Publicar «${photo.title}» no site`} title={photo.published ? 'Esconder do site' : 'Publicar no site'}>
                            {photo.published ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
                        </button>
                        <button type="button" onClick={onEdit} className={action} aria-label={`Editar «${photo.title}»`} title="Editar">
                            <Pencil className="size-5" />
                        </button>
                        <button type="button" onClick={onDelete} className={cn(action, 'hover:bg-[#f6dedb] hover:text-danger')} aria-label={`Remover «${photo.title}»`} title="Remover">
                            <Trash2 className="size-5" />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}
