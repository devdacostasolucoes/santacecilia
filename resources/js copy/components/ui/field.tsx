import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export const inputClass =
    'w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-teal focus:bg-white disabled:opacity-60';

/** Etiqueta + campo + erro/dica. Passa o `id` ao filho através da função. */
export function Field({
    label,
    error,
    hint,
    className,
    children,
}: {
    label: string;
    error?: string;
    hint?: string;
    className?: string;
    children: (id: string) => ReactNode;
}) {
    const id = useId();
    return (
        <div className={cn('grid gap-1.5', className)}>
            <label htmlFor={id} className="text-sm font-bold text-ink">
                {label}
            </label>
            {children(id)}
            {hint && !error && <p className="text-xs text-muted">{hint}</p>}
            {error && (
                <p role="alert" className="text-sm font-bold text-danger">
                    {error}
                </p>
            )}
        </div>
    );
}

export function TextInput({ className, invalid, ...props }: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
    return <input {...props} aria-invalid={invalid || undefined} className={cn(inputClass, invalid && 'border-danger', className)} />;
}

export function TextArea({ className, invalid, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
    return <textarea {...props} aria-invalid={invalid || undefined} className={cn(inputClass, 'resize-y', invalid && 'border-danger', className)} />;
}

export function SelectInput({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
    return <select {...props} className={cn(inputClass, className)} />;
}

export function Checkbox({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
    return (
        <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 size-5 accent-teal" />
            <span>
                <span className="block font-bold">{label}</span>
                {hint && <span className="block text-sm text-muted">{hint}</span>}
            </span>
        </label>
    );
}
