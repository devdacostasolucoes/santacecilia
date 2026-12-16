import { Head, router, usePage } from '@inertiajs/react';
import { ExternalLink, GraduationCap, HeartHandshake, Images, Inbox, LayoutDashboard, LogOut, Menu, MessageSquare, Newspaper, UserCheck, UserCog, UserRound, Users, X, type LucideIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { FlashMessage } from '@/components/admin/flash-message';
import { Logo } from '@/components/brand/logo';
import { AppLink } from '@/components/ui/app-link';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import type { SharedProps } from '@/types';

type Pending = NonNullable<SharedProps['pending']>;
const items: Array<{ label: string; href: string; icon: LucideIcon; exact?: boolean; adminOnly?: boolean; badge?: keyof Pending }> = [
    { label: 'Painel', href: routes.admin.dashboard, icon: LayoutDashboard, exact: true },
    { label: 'Galeria', href: routes.admin.gallery, icon: Images },
    { label: 'Notícias', href: routes.admin.news, icon: Newspaper },
    { label: 'Formação', href: routes.admin.courses, icon: GraduationCap },
    { label: 'Equipa', href: routes.admin.team, icon: UserRound },
    { label: 'Inscrições', href: routes.admin.registrations, icon: UserCheck, badge: 'registrations' },
    { label: 'Comentários', href: routes.admin.comments, icon: MessageSquare, badge: 'comments' },
    { label: 'Testemunhos', href: routes.admin.testimonials, icon: HeartHandshake, badge: 'testimonials' },
    { label: 'Reclamações', href: routes.admin.feedback, icon: Inbox, adminOnly: true, badge: 'feedback' },
    { label: 'Utilizadores', href: routes.admin.users, icon: Users, adminOnly: true },
];

const roleLabel = { admin: 'Administrador', comercial: 'Comercial' } as const;

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
    const { props, url } = usePage<SharedProps>();
    const user = props.auth.user;
    const isActive = (item: (typeof items)[number]) => (item.exact ? url === item.href : url.startsWith(item.href));

    return (
        <div className="flex h-full flex-col p-5">
            <AppLink href={routes.admin.dashboard} onClick={onNavigate} className="mb-8 inline-block self-start rounded-2xl bg-white px-3 py-2">
                <Logo className="h-10" />
            </AppLink>

            <nav aria-label="Administração" className="grid gap-1">
                {items.filter((item) => !item.adminOnly || user?.role === 'admin').map((item) => (
                    <AppLink
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={isActive(item) ? 'page' : undefined}
                        className={cn('flex items-center gap-3 rounded-xl px-4 py-3 font-bold transition', isActive(item) ? 'bg-white text-forest' : 'text-white/80 hover:bg-white/10')}
                    >
                        <item.icon className="size-5" aria-hidden /> {item.label}
                        {item.badge && (props.pending?.[item.badge] ?? 0) > 0 && (
                            <span className="ml-auto grid min-w-6 place-items-center rounded-full bg-sun px-1.5 text-xs font-extrabold text-forest" title="Por tratar">
                                {props.pending![item.badge]}
                            </span>
                        )}
                    </AppLink>
                ))}
                <a href={routes.home} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-3 rounded-xl px-4 py-3 font-bold text-white/60 hover:bg-white/10 hover:text-white">
                    <ExternalLink className="size-5" aria-hidden /> Ver o site
                </a>
            </nav>

            {user && (
                <div className="mt-auto rounded-2xl bg-white/10 p-4">
                    <p className="truncate font-bold">{user.name}</p>
                    <p className="truncate text-xs text-white/60">{user.email}</p>
                    <Badge tone="amber" className="mt-2">
                        {roleLabel[user.role]}
                    </Badge>
                    <AppLink href={routes.admin.account} onClick={onNavigate} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-bold text-white/80 hover:bg-white/10">
                        <UserCog className="size-4" aria-hidden /> A minha conta
                    </AppLink>
                    <button type="button" onClick={() => router.post(routes.logout)} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 py-2.5 text-sm font-bold hover:bg-white/10">
                        <LogOut className="size-4" aria-hidden /> Terminar sessão
                    </button>
                </div>
            )}
        </div>
    );
}

export default function AdminLayout({ title, description, actions, children }: { title: string; description?: string; actions?: ReactNode; children: ReactNode }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Head title={`${title} · Administração`} />
            <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[17rem_1fr]">
                <aside className="sticky top-0 hidden h-screen bg-forest text-white lg:block">
                    <SidebarContent />
                </aside>

                <div className="min-w-0">
                    <div className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-cream/95 px-4 py-3 backdrop-blur lg:hidden">
                        <Logo className="h-9" />
                        <button type="button" onClick={() => setOpen(true)} aria-label="Abrir menu" className="grid size-11 place-items-center rounded-xl hover:bg-sand">
                            <Menu className="size-6" />
                        </button>
                    </div>

                    <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
                        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
                                {description && <p className="mt-1 max-w-2xl text-muted">{description}</p>}
                            </div>
                            {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
                        </header>
                        <FlashMessage />
                        {children}
                    </main>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-100 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
                    <div className="absolute inset-0 bg-forest/60" onClick={() => setOpen(false)} />
                    <div className="relative h-full w-72 max-w-[85vw] bg-forest text-white shadow-2xl">
                        <button type="button" onClick={() => setOpen(false)} aria-label="Fechar menu" className="absolute top-4 right-4 grid size-10 place-items-center rounded-full hover:bg-white/10">
                            <X className="size-5" />
                        </button>
                        <SidebarContent onNavigate={() => setOpen(false)} />
                    </div>
                </div>
            )}
        </>
    );
}
