import { cn } from '@/lib/cn';

export interface ChipOption<T extends string> {
    value: T;
    label: string;
    count?: number;
}

/** Filtros em "pílulas" (galeria, especialidades, notícias…). Controlado pelo pai. */
export function FilterChips<T extends string>({
    options,
    value,
    onChange,
    label,
    className,
}: {
    options: Array<ChipOption<T>>;
    value: T;
    onChange: (value: T) => void;
    label: string;
    className?: string;
}) {
    return (
        <div role="group" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
            {options.map((o) => (
                <button
                    key={o.value}
                    type="button"
                    aria-pressed={value === o.value}
                    onClick={() => onChange(o.value)}
                    className={cn(
                        'min-h-10 rounded-full border-2 px-4 text-sm font-bold transition',
                        value === o.value ? 'border-teal bg-teal text-white' : 'border-teal/20 bg-white text-ink hover:border-teal',
                    )}
                >
                    {o.label}
                    {o.count !== undefined && <span className={cn('ml-1.5 text-xs', value === o.value ? 'text-white/80' : 'text-muted')}>{o.count}</span>}
                </button>
            ))}
        </div>
    );
}
