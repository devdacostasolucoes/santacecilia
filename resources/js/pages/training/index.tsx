import { GraduationCap, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { CourseCard } from '@/components/public/course-card';
import { PageHero } from '@/components/public/page-hero';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterChips } from '@/components/ui/filter-chips';
import { Section } from '@/components/ui/section';
import { waLink } from '@/lib/site';
import PublicLayout from '@/layouts/public-layout';
import type { TrainingIndexProps } from '@/types';

export default function TrainingIndex({ courses = [], categories = [] }: TrainingIndexProps) {
    const [category, setCategory] = useState('Todos');
    const visible = courses.filter((c) => category === 'Todos' || c.category === category);

    return (
        <PublicLayout title="Centro de Formação" description="Cursos e formações do Centro de Formação da Clínica Santa Cecília.">
            <PageHero eyebrow="Centro de Formação" title="Aprenda com quem cuida" text="Cursos e formações para profissionais de saúde e para o público, ministrados pela equipa da Clínica Santa Cecília.">
                <Button variant="wa" className="mt-6" href={waLink('Olá! Gostaria de saber mais sobre as formações da Clínica Santa Cecília.')}>
                    <MessageCircle className="size-5" /> Pedir informações
                </Button>
            </PageHero>
            <Section>
                {categories.length > 1 && (
                    <div className="mb-8">
                        <FilterChips
                            label="Filtrar por área"
                            value={category}
                            onChange={setCategory}
                            options={[{ value: 'Todos', label: 'Todos', count: courses.length }, ...categories.map((c) => ({ value: c, label: c, count: courses.filter((x) => x.category === c).length }))]}
                        />
                    </div>
                )}
                {visible.length === 0 ? (
                    <EmptyState icon={GraduationCap} title="Sem formações publicadas" text="Novos cursos serão anunciados em breve. Fale connosco para saber das próximas turmas." />
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {visible.map((c) => (
                            <CourseCard key={c.id} course={c} />
                        ))}
                    </div>
                )}
            </Section>
        </PublicLayout>
    );
}
