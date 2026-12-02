import { usePage } from '@inertiajs/react';
import { CalendarClock, FilePen, Images, Newspaper, Plus } from 'lucide-react';
import { StatCard } from '@/components/admin/stat-card';
import { AppLink } from '@/components/ui/app-link';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge';
import { formatShortDate } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { DashboardProps, SharedProps } from '@/types';

function greeting(): string {
    const h = new Date().getHours();
    return h < 12 ? 'Bom dia' : h < 19 ? 'Boa tarde' : 'Boa noite';
}

export default function Dashboard({ stats, recentArticles, recentPhotos }: DashboardProps) {
    const user = usePage<SharedProps>().props.auth.user;

    return (
        <AdminLayout
            title={`${greeting()}, ${user?.name.split(' ')[0] ?? ''}`}
            description="Aqui gere o que o público vê no site: fotografias da galeria e notícias."
            actions={
                <>
                    <Button variant="outline" href={`${routes.admin.gallery}?novo=1`}>
                        <Plus className="size-4" /> Adicionar fotografia
                    </Button>
                    <Button href={routes.admin.newsCreate}>
                        <Plus className="size-4" /> Nova notícia
                    </Button>
                </>
            }
        >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Fotografias" value={stats.photos} hint={`${stats.photosPublished} publicadas`} icon={Images} tone="bg-mint text-teal" href={routes.admin.gallery} />
                <StatCard label="Notícias publicadas" value={stats.published} hint={`${stats.articles} no total`} icon={Newspaper} tone="bg-[#dcebf6] text-ocean" href={`${routes.admin.news}?status=published`} />
                <StatCard label="Rascunhos" value={stats.drafts} hint="Ainda não visíveis" icon={FilePen} tone="bg-[#fcebcb] text-[#8a5a0a]" href={`${routes.admin.news}?status=draft`} />
                <StatCard label="Agendadas" value={stats.scheduled} hint="Publicam-se sozinhas" icon={CalendarClock} tone="bg-[#e6def2] text-[#6b4c9a]" href={`${routes.admin.news}?status=scheduled`} />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
                <section className="min-w-0 rounded-3xl border border-line bg-white p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xl font-bold">Últimas notícias</h2>
                        <AppLink href={routes.admin.news} className="text-sm font-bold text-teal">
                            Ver todas
                        </AppLink>
                    </div>
                    {recentArticles.length === 0 ? (
                        <p className="py-6 text-center text-muted">Ainda não há notícias. Crie a primeira.</p>
                    ) : (
                        <ul className="divide-y divide-line">
                            {recentArticles.map((a) => (
                                <li key={a.id} className="flex items-center justify-between gap-4 py-3">
                                    <AppLink href={routes.admin.newsEdit(a.id)} className="min-w-0 flex-1">
                                        <p className="truncate font-bold hover:text-teal">{a.title}</p>
                                        <p className="text-xs text-muted">{formatShortDate(a.published_at)}</p>
                                    </AppLink>
                                    <StatusBadge state={a.state} />
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="min-w-0 rounded-3xl border border-line bg-white p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xl font-bold">Últimas fotografias</h2>
                        <AppLink href={routes.admin.gallery} className="text-sm font-bold text-teal">
                            Gerir galeria
                        </AppLink>
                    </div>
                    {recentPhotos.length === 0 ? (
                        <p className="py-6 text-center text-muted">A galeria está vazia.</p>
                    ) : (
                        <ul className="grid grid-cols-3 gap-2">
                            {recentPhotos.slice(0, 6).map((p) => (
                                <li key={p.id} className="aspect-square overflow-hidden rounded-xl bg-sand">
                                    <img src={p.url} alt={p.title} loading="lazy" className="size-full object-cover" />
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </AdminLayout>
    );
}
