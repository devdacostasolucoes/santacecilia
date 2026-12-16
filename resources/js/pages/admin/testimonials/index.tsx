import { router } from '@inertiajs/react';
import { HeartHandshake, Star } from 'lucide-react';
import { ModerationActions, StatusTabs } from '@/components/admin/moderation';
import { Stars } from '@/components/public/interaction';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { formatDateTime } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminTestimonial, ModerationStatus } from '@/types';

interface Props {
    testimonials: AdminTestimonial[];
    filters: { status: ModerationStatus };
    counts: Record<ModerationStatus, number>;
}

export default function AdminTestimonials({ testimonials, filters, counts }: Props) {
    return (
        <AdminLayout title="Testemunhos" description="Testemunhos enviados pelo público. Aprove os que quer mostrar em Comunidade e, se for sobre uma formação, também nessa formação.">
            <StatusTabs url={routes.admin.testimonials} value={filters.status} counts={counts} />
            {testimonials.length === 0 ? (
                <EmptyState icon={HeartHandshake} title="Nada por aqui" text={filters.status === 'pending' ? 'Não há testemunhos à espera de revisão.' : 'Sem testemunhos neste estado.'} />
            ) : (
                <ul className="grid gap-4">
                    {testimonials.map((t) => (
                        <li key={t.id} className="rounded-3xl border border-line bg-white p-5">
                            <div className="flex items-start gap-3">
                                <Avatar name={t.name} className="size-10 shrink-0" />
                                <div className="min-w-0 flex-1">
                                    <p className="font-bold">
                                        {t.name} {t.context && <span className="font-normal text-muted">· {t.context}</span>}
                                        <span className="ml-2 text-xs font-normal text-muted">{formatDateTime(t.created_at)}</span>
                                    </p>
                                    {t.rating ? <Stars value={t.rating} className="mt-1" /> : null}
                                    <p className="mt-2 break-words whitespace-pre-line">{t.body}</p>
                                    <p className="mt-3 flex flex-wrap items-center gap-2">
                                        {t.course_title && <Badge tone="blue">Formação: {t.course_title}</Badge>}
                                        {t.featured && <Badge tone="amber">Em destaque</Badge>}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 border-t border-line pt-4">
                                <ModerationActions
                                    url={routes.admin.testimonial(t.id)}
                                    status={t.status}
                                    what="o testemunho"
                                    extra={
                                        t.status === 'approved' && (
                                            <Button size="sm" variant="soft" onClick={() => router.put(routes.admin.testimonial(t.id), { featured: !t.featured }, { preserveScroll: true })}>
                                                <Star className="size-4" /> {t.featured ? 'Tirar destaque' : 'Destacar'}
                                            </Button>
                                        )
                                    }
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </AdminLayout>
    );
}
