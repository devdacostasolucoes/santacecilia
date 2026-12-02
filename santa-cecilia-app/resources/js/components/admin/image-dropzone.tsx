import { ImagePlus, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState, type DragEvent } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/cn';

const ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];

/**
 * Escolher / arrastar uma imagem, com pré-visualização.
 * `file` é a imagem nova; `currentUrl` é a que já está guardada (edição).
 */
export function ImageDropzone({
    file,
    currentUrl,
    onChange,
    onRemove,
    error,
    maxMb = 5,
    aspect = 'aspect-4/3',
}: {
    file: File | null;
    currentUrl?: string | null;
    onChange: (file: File | null) => void;
    /** Se existir, mostra o botão "Remover imagem" (ex.: capa da notícia). */
    onRemove?: () => void;
    error?: string;
    maxMb?: number;
    aspect?: string;
}) {
    const input = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [dragging, setDragging] = useState(false);
    const [localError, setLocalError] = useState('');

    useEffect(() => {
        if (!file) return setPreview(null);
        const url = URL.createObjectURL(file);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const accept = (f: File | undefined) => {
        if (!f) return;
        if (!ACCEPT.includes(f.type)) return setLocalError('Use uma imagem JPG, PNG ou WebP.');
        if (f.size > maxMb * 1024 * 1024) return setLocalError(`A imagem tem mais de ${maxMb} MB. Reduza-a e tente de novo.`);
        setLocalError('');
        onChange(f);
    };

    const onDrop = (e: DragEvent) => {
        e.preventDefault();
        setDragging(false);
        accept(e.dataTransfer.files[0]);
    };

    const shown = preview ?? currentUrl ?? null;
    const message = localError || error;

    return (
        <div>
            <div
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={cn('relative overflow-hidden rounded-2xl border-2 border-dashed bg-cream transition', aspect, dragging ? 'border-teal bg-mint' : message ? 'border-danger' : 'border-line')}
            >
                {shown ? (
                    <img src={shown} alt="Pré-visualização" className="size-full object-cover" />
                ) : (
                    <button type="button" onClick={() => input.current?.click()} className="grid size-full place-items-center content-center gap-2 p-4 text-center text-muted hover:text-teal">
                        <ImagePlus className="size-9" aria-hidden />
                        <span className="font-bold">Arraste uma imagem ou clique para escolher</span>
                        <span className="text-xs">JPG, PNG ou WebP · até {maxMb} MB</span>
                    </button>
                )}
            </div>

            <input ref={input} type="file" accept={ACCEPT.join(',')} className="sr-only" aria-label="Escolher imagem" onChange={(e) => accept(e.target.files?.[0])} />

            {shown && (
                <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => input.current?.click()}>
                        Trocar imagem
                    </Button>
                    {(file || (onRemove && currentUrl)) && (
                        <Button
                            size="sm"
                            variant="ghost"
                            className="text-danger! hover:bg-[#f6dedb]!"
                            onClick={() => {
                                if (input.current) input.current.value = '';
                                if (file) onChange(null);
                                else onRemove?.();
                            }}
                        >
                            <Trash2 className="size-4" /> {file ? 'Descartar' : 'Remover imagem'}
                        </Button>
                    )}
                </div>
            )}
            {message && (
                <p role="alert" className="mt-2 text-sm font-bold text-danger">
                    {message}
                </p>
            )}
        </div>
    );
}
