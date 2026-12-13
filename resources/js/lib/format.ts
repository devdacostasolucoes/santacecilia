import type { PublishState } from '@/types';

const dateFmt = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });
const shortFmt = new Intl.DateTimeFormat('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('pt-PT', { hour: '2-digit', minute: '2-digit' });

export const formatDate = (iso: string | null | undefined): string => (iso ? dateFmt.format(new Date(iso)) : '—');
export const formatShortDate = (iso: string | null | undefined): string => (iso ? shortFmt.format(new Date(iso)) : '—');
export const formatDateTime = (iso: string | null | undefined): string =>
    iso ? `${shortFmt.format(new Date(iso))}, ${timeFmt.format(new Date(iso))}` : '—';

/** ISO → valor de <input type="datetime-local"> (hora local). */
export function toLocalInput(iso: string | null | undefined): string {
    if (!iso) return '';
    const d = new Date(iso);
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

export const initials = (name: string): string =>
    name
        .split(/\s+/)
        .filter((w) => w.length > 2)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');

export const stateLabel: Record<PublishState, string> = {
    draft: 'Rascunho',
    scheduled: 'Agendada',
    published: 'Publicada',
};

/** Estado que o formulário vai produzir, para escrever o botão certo ("Publicar", "Agendar"…). */
export function previewState(status: 'draft' | 'published', publishedAt: string): PublishState {
    if (status === 'draft') return 'draft';
    return publishedAt && new Date(publishedAt).getTime() > Date.now() ? 'scheduled' : 'published';
}

/** Data sem hora (AAAA-MM-DD) por extenso, sem deslocações de fuso horário. */
export const formatDay = (d: string | null | undefined): string => (d ? dateFmt.format(new Date(d.length === 10 ? `${d}T12:00:00` : d)) : '—');
