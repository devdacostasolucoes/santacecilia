import { stats, statsSource } from '@/lib/content';

export function StatsBand({ className = 'mt-16' }: { className?: string }) {
    return (
        <div className={className}>
            <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-forest text-white lg:grid-cols-4">
                {stats.map((s) => (
                    <div key={s.label} className="flex flex-col-reverse border-white/15 px-6 py-8 text-center not-first:border-l max-lg:nth-[3]:border-l-0 max-lg:nth-[n+3]:border-t">
                        <dt className="mt-1 text-sm text-white/75">{s.label}</dt>
                        <dd className="font-display text-3xl font-bold text-sun sm:text-4xl">{s.value}</dd>
                    </div>
                ))}
            </dl>
            <p className="mt-3 text-center text-xs text-muted">{statsSource}</p>
        </div>
    );
}
