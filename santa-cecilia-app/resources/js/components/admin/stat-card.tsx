import type { LucideIcon } from 'lucide-react';
import { AppLink } from '@/components/ui/app-link';
import { cn } from '@/lib/cn';

export function StatCard({ label, value, hint, icon: Icon, tone, href }: { label: string; value: number | string; hint?: string; icon: LucideIcon; tone: string; href?: string }) {
    const body = (
        <>
            <span className={cn('grid size-12 place-items-center rounded-2xl', tone)}>
                <Icon className="size-6" aria-hidden />
            </span>
            <div>
                <p className="font-display text-3xl leading-none font-bold">{value}</p>
                <p className="mt-1 text-sm font-bold">{label}</p>
                {hint && <p className="text-xs text-muted">{hint}</p>}
            </div>
        </>
    );
    const cls = 'flex items-center gap-4 rounded-3xl border border-line bg-white p-5 transition';
    return href ? (
        <AppLink href={href} className={cn(cls, 'hover:-translate-y-1 hover:shadow-soft')}>
            {body}
        </AppLink>
    ) : (
        <div className={cls}>{body}</div>
    );
}
