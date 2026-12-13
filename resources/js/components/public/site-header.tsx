import { usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Logo } from '@/components/brand/logo';
import { AppLink } from '@/components/ui/app-link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/cn';
import { nav } from '@/lib/site';
import { routes } from '@/lib/routes';

export function SiteHeader() {
    const { url } = usePage();
    const [open, setOpen] = useState(false);
    const isActive = (href: string) => !href.includes('#') && url.startsWith(href);

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur">
            <Container className="flex h-18 items-center justify-between gap-4">
                <AppLink href={routes.home} aria-label="Clínica Santa Cecília — início">
                    <Logo className="h-12" />
                </AppLink>

                <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
                    {nav.map((item) => (
                        <AppLink
                            key={item.href}
                            href={item.href}
                            aria-current={isActive(item.href) ? 'page' : undefined}
                            className={cn('rounded-full px-3 py-2 text-[0.93rem] xl:px-4 font-bold hover:bg-sand', isActive(item.href) && 'bg-mint text-teal-d')}
                        >
                            {item.label}
                        </AppLink>
                    ))}
                    <Button href="/#marcar" size="sm" className="ml-2">
                        Marcar consulta
                    </Button>
                </nav>

                <button
                    type="button"
                    className="grid size-11 place-items-center rounded-xl hover:bg-sand lg:hidden"
                    aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </Container>

            {open && (
                <nav aria-label="Principal (telemóvel)" className="border-t border-line bg-cream px-5 pt-2 pb-5 shadow-soft lg:hidden">
                    {nav.map((item) => (
                        <AppLink key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3.5 font-bold hover:bg-sand">
                            {item.label}
                        </AppLink>
                    ))}
                    <Button href="/#marcar" className="mt-2 w-full" onClick={() => setOpen(false)}>
                        Marcar consulta
                    </Button>
                </nav>
            )}
        </header>
    );
}
