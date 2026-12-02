import { ExternalLink } from 'lucide-react';
import { ArticleForm } from '@/components/admin/article-form';
import { Button } from '@/components/ui/button';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminNewsFormProps } from '@/types';

export default function EditArticle({ article, categories }: AdminNewsFormProps) {
    if (!article) return null;
    return (
        <AdminLayout
            title="Editar notícia"
            description={article.title}
            actions={
                <>
                    {article.state === 'published' && (
                        <Button variant="outline" href={routes.article(article.slug)}>
                            <ExternalLink className="size-4" /> Ver no site
                        </Button>
                    )}
                    <Button variant="outline" href={routes.admin.news}>
                        Voltar à lista
                    </Button>
                </>
            }
        >
            {/* key: ao navegar entre notícias o formulário reinicia com os dados novos */}
            <ArticleForm key={article.id} article={article} categories={categories} />
        </AdminLayout>
    );
}
