import { GalleryBrowser } from '@/components/public/gallery-browser';
import { PageHero } from '@/components/public/page-hero';
import { Section } from '@/components/ui/section';
import PublicLayout from '@/layouts/public-layout';
import type { GalleryPageProps } from '@/types';

export default function GalleryPage({ photos, categories }: GalleryPageProps) {
    return (
        <PublicLayout title="Galeria" description="Fotografias das instalações, da equipa e dos momentos da Clínica Santa Cecília.">
            <PageHero eyebrow="Galeria" title="A nossa clínica em fotografias" text="Instalações, equipa e momentos que fazem a Santa Cecília." />
            <Section>
                <GalleryBrowser photos={photos} categories={categories} />
            </Section>
        </PublicLayout>
    );
}
