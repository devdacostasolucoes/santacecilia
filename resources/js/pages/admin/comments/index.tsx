import { ExternalLink, MessageSquare } from 'lucide-react';
import { ModerationActions, StatusTabs } from '@/components/admin/moderation';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { formatDateTime } from '@/lib/format';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminComment, ModerationStatus } from '@/types';

interface Props {
    comments: AdminComment[];
    filters: { status: ModerationStatus };
    counts: Record<ModerationStatus, number>;
}

export default function AdminComments({ comments, filters, counts }: Props) {
    return (
        <AdminLayout title="Comentários" description="Comentários do público em notícias, fotografias e formações. Só aparecem no site depois de aprovados.">
            <StatusTabs url={routes.admin.comments} value={filters.status} counts={counts} />
            {comments.length === 0 ? (
                <EmptyState icon={MessageSquare} title="Nada por aqui" text={filters.status === 'pending' ? 'Não há comentários à espera de revisão.' : 'Sem comentários neste estado.'} />
            ) : (
                <ul className="grid gap-4">
                    {comments.map((c) => (
                        <li key={c.id} className="rounded-3xl border border-line bg-white p-5">
                            <div className="flex items-start gap-3">
                                <Avatar name={c.author} className="size-10 shrink-0" />
                                <div className="min-w-0 flex-1">
                                    <p className="font-bold">
                                        {c.author} <span className="ml-1 text-xs font-normal text-muted">{formatDateTime(c.created_at)}</span>
                                    </p>
                                    <p className="mt-1 break-words whitespace-pre-line">{c.body}</p>
                                    {c.target && (
                                        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
                                            <Badge tone="blue">{c.target.label}</Badge>
                                            <a href={c.target.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-teal hover:underline">
                                                {c.target.title} <ExternalLink className="size-3.5" aria-hidden />
                                            </a>
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="mt-4 border-t border-line pt-4">
                                <ModerationActions url={routes.admin.comment(c.id)} status={c.status} what="o comentário" />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </AdminLayout>
    );
}
