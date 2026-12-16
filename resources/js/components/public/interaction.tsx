import { Star } from 'lucide-react';
import { useState } from 'react';
import { Checkbox } from '@/components/ui/field';
import { api } from '@/lib/api';
import { cn } from '@/lib/cn';

/** Campo-armadilha para robôs: invisível para pessoas, preenchido por scripts. O servidor ignora quem o preencher. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    return (
        <div aria-hidden className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
            </label>
        </div>
    );
}

export function Consent({ checked, onChange, error, children }: { checked: boolean; onChange: (v: boolean) => void; error?: string; children: string }) {
    return (
        <div>
            <Checkbox label={children} checked={checked} onChange={onChange} />
            {error && (
                <p role="alert" className="mt-1 text-sm font-bold text-danger">
                    {error}
                </p>
            )}
        </div>
    );
}

/** Estrelas só de leitura. */
export function Stars({ value, className }: { value: number; className?: string }) {
    return (
        <span className={cn('inline-flex gap-0.5', className)} role="img" aria-label={`${value} de 5 estrelas`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className={cn('size-4', n <= value ? 'fill-sun text-sun' : 'text-line')} aria-hidden />
            ))}
        </span>
    );
}

/** Escolha de 1 a 5 estrelas (opcional: clicar de novo limpa). */
export function StarInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
    return (
        <div role="radiogroup" aria-label="Classificação" className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
                <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={value === n}
                    aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`}
                    onClick={() => onChange(value === n ? 0 : n)}
                    className="grid size-10 place-items-center rounded-full transition hover:bg-sand"
                >
                    <Star className={cn('size-6', n <= value ? 'fill-sun text-sun' : 'text-muted/40')} aria-hidden />
                </button>
            ))}
        </div>
    );
}

/** Envio de formulários públicos por JSON: estado de envio, erros por campo e mensagem de sucesso. */
export function useSubmit<R = Record<string, unknown>>(url: string) {
    const [sending, setSending] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [error, setError] = useState<string | undefined>();
    const [done, setDone] = useState<(R & { message?: string }) | null>(null);

    const send = async (body: Record<string, unknown>) => {
        setSending(true);
        setErrors({});
        setError(undefined);
        const res = await api<R & { message?: string }>('POST', url, body);
        setSending(false);
        if (res.ok) setDone(res.data);
        else {
            setErrors(res.errors);
            setError(res.error);
        }
        return res.ok;
    };

    return { send, sending, errors, error, done, reset: () => setDone(null) };
}

export function Notice({ tone = 'ok', children }: { tone?: 'ok' | 'error'; children: React.ReactNode }) {
    return (
        <p role={tone === 'error' ? 'alert' : 'status'} className={cn('rounded-2xl px-4 py-3 text-sm font-bold', tone === 'ok' ? 'bg-mint text-teal-d' : 'bg-[#f6dedb] text-danger')}>
            {children}
        </p>
    );
}
