import { Quote } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { formatDate } from '@/lib/format';
import type { Testimonial } from '@/types';
import { Stars } from './interaction';

export function TestimonialCard({ t }: { t: Testimonial }) {
    return (
        <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
            <Quote className="size-7 text-sun" aria-hidden />
            {t.rating ? <Stars value={t.rating} className="mt-3" /> : null}
            <blockquote className="mt-3 flex-1 break-words whitespace-pre-line text-lg">{t.body}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <Avatar name={t.name} className="size-10 shrink-0" />
                <span className="min-w-0">
                    <span className="block truncate font-bold">{t.name}</span>
                    <span className="block truncate text-xs text-muted">{[t.context, formatDate(t.created_at)].filter(Boolean).join(' · ')}</span>
                </span>
            </figcaption>
        </figure>
    );
}
