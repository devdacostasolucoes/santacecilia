import { ArticleForm } from '@/components/admin/article-form';
import { Button } from '@/components/ui/button';
import { routes } from '@/lib/routes';
import AdminLayout from '@/layouts/admin-layout';
import type { AdminNewsFormProps } from '@/types';

export default function CreateArticle({ categories }: AdminNewsFormProps) {
    return (
        <AdminLayout
            title="Nova notícia"
            description="Escreva, adicione uma capa e escolha quando publicar."
            actions={
                <Button variant="outline" href={routes.admin.news}>
                    Cancelar
                </Button>
            }
        >
            <ArticleForm article={null} categories={categories} />
        </AdminLayout>
    );
}
