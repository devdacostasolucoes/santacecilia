import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export function EmptyState({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text?: string; children?: ReactNode }) {
    return (
        <div className="grid justify-items-center gap-3 rounded-3xl border-2 border-dashed border-line bg-white/60 px-6 py-14 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-mint text-teal">
                <Icon className="size-7" />
            </span>
            <h3 className="text-xl font-bold">{title}</h3>
            {text && <p className="max-w-md text-muted">{text}</p>}
            {children}
        </div>
    );
}
