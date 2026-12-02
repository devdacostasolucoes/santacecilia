import { MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { clinic } from '@/lib/site';
import { cn } from '@/lib/cn';
import { Container } from '@/components/ui/container';

const SIZES = [
    { label: 'A', value: 1, aria: 'Texto normal' },
    { label: 'A+', value: 1.12, aria: 'Texto maior' },
    { label: 'A++', value: 1.25, aria: 'Texto muito maior' },
];

/** Acessibilidade: o utente escolhe o tamanho do texto e a escolha fica guardada no navegador. */
function FontSizeControl() {
    const [size, setSize] = useState(1);

    const apply = (value: number) => {
        setSize(value);
        document.documentElement.style.setProperty('--fs', String(value));
        try {
            localStorage.setItem('sc-fs', String(value));
        } catch {
            /* navegação privada: ignorar */
        }
    };

    useEffect(() => {
        try {
            const saved = Number(localStorage.getItem('sc-fs'));
            if (SIZES.some((s) => s.value === saved)) apply(saved);
        } catch {
            /* ignorar */
        }
    }, []);

    return (
        <div role="group" aria-label="Tamanho do texto" className="hidden items-center gap-1 sm:flex">
            {SIZES.map((s) => (
                <button
                    key={s.label}
                    type="button"
                    aria-label={s.aria}
                    aria-pressed={size === s.value}
                    onClick={() => apply(s.value)}
                    className={cn('h-7 min-w-8 rounded-lg border px-2 text-xs font-bold', size === s.value ? 'border-white bg-white text-forest' : 'border-white/30 text-white hover:bg-white/10')}
                >
                    {s.label}
                </button>
            ))}
        </div>
    );
}

export function TopBar() {
    return (
        <div className="bg-forest text-[0.85rem] text-[#d6e8e4]">
            <Container className="flex min-h-10 flex-wrap items-center justify-between gap-x-6 gap-y-1">
                <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
                    <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4 text-sun" aria-hidden /> Talatona, Luanda
                    </span>
                    <a href={clinic.phoneHref} className="inline-flex items-center gap-1.5 font-bold text-white">
                        <Phone className="size-4 text-sun" aria-hidden /> {clinic.phone}
                    </a>
                </p>
                <FontSizeControl />
            </Container>
        </div>
    );
}
