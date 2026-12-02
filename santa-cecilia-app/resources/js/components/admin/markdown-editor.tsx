import { Bold, Heading2, Image as ImageIcon, Italic, Link2, List, Quote } from 'lucide-react';
import { useRef, useState } from 'react';
import { Markdown } from '@/components/ui/markdown';
import { cn } from '@/lib/cn';
import { inputClass } from '@/components/ui/field';

/**
 * Editor de texto com barra de formatação e pré-visualização.
 * O texto é guardado em Markdown e mostrado ao público pelo componente <Markdown>.
 */
export function MarkdownEditor({ id, value, onChange, error, rows = 14 }: { id?: string; value: string; onChange: (value: string) => void; error?: string; rows?: number }) {
    const ref = useRef<HTMLTextAreaElement>(null);
    const [tab, setTab] = useState<'write' | 'preview'>('write');

    const edit = (build: (selected: string) => { text: string; select?: [number, number] }) => {
        const el = ref.current;
        if (!el) return;
        const { selectionStart: start, selectionEnd: end } = el;
        const result = build(value.slice(start, end));
        onChange(value.slice(0, start) + result.text + value.slice(end));
        requestAnimationFrame(() => {
            el.focus();
            const [a, b] = result.select ?? [start + result.text.length, start + result.text.length];
            el.setSelectionRange(start + a, start + b);
        });
    };

    const wrap = (mark: string, placeholder: string) => () => edit((sel) => ({ text: `${mark}${sel || placeholder}${mark}`, select: [mark.length, mark.length + (sel || placeholder).length] }));
    const prefix = (mark: string, placeholder: string) => () => edit((sel) => ({ text: `${mark}${sel || placeholder}`, select: [mark.length, mark.length + (sel || placeholder).length] }));

    const tools = [
        { label: 'Negrito', icon: Bold, run: wrap('**', 'texto em negrito') },
        { label: 'Itálico', icon: Italic, run: wrap('*', 'texto em itálico') },
        { label: 'Título', icon: Heading2, run: prefix('\n\n## ', 'Título da secção') },
        { label: 'Lista', icon: List, run: prefix('\n- ', 'item da lista') },
        { label: 'Citação', icon: Quote, run: prefix('\n\n> ', 'citação') },
        { label: 'Ligação', icon: Link2, run: () => edit((sel) => ({ text: `[${sel || 'texto da ligação'}](https://)`, select: [sel ? sel.length + 3 : 18, sel ? sel.length + 11 : 26] })) },
        { label: 'Imagem (por endereço)', icon: ImageIcon, run: () => edit(() => ({ text: '\n\n![descrição da imagem](https://)\n\n', select: [22, 30] })) },
    ];

    return (
        <div className={cn('overflow-hidden rounded-xl border-2 bg-white', error ? 'border-danger' : 'border-line focus-within:border-teal')}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-cream px-2 py-1.5">
                <div className="flex gap-1" role="toolbar" aria-label="Formatação">
                    {tools.map((t) => (
                        <button key={t.label} type="button" title={t.label} aria-label={t.label} disabled={tab === 'preview'} onClick={t.run} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-white hover:text-teal disabled:opacity-30">
                            <t.icon className="size-4.5" />
                        </button>
                    ))}
                </div>
                <div role="tablist" aria-label="Modo do editor" className="flex gap-1 text-sm font-bold">
                    {(['write', 'preview'] as const).map((m) => (
                        <button key={m} type="button" role="tab" aria-selected={tab === m} onClick={() => setTab(m)} className={cn('rounded-lg px-3 py-1.5', tab === m ? 'bg-forest text-white' : 'text-muted hover:bg-white')}>
                            {m === 'write' ? 'Escrever' : 'Pré-visualizar'}
                        </button>
                    ))}
                </div>
            </div>

            {tab === 'write' ? (
                <textarea id={id} ref={ref} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} placeholder="Escreva aqui o texto da notícia…" className={cn(inputClass, 'rounded-none border-0 bg-white focus:bg-white')} />
            ) : (
                <div className="min-h-60 p-5">{value.trim() ? <Markdown source={value} /> : <p className="text-muted">Nada para pré-visualizar ainda.</p>}</div>
            )}
        </div>
    );
}
