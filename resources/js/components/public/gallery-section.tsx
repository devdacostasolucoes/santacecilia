import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section, SectionHeading } from '@/components/ui/section';
import { routes } from '@/lib/routes';
import type { Photo } from '@/types';
import { GalleryBrowser } from './gallery-browser';

/** Secção da página inicial: as primeiras fotografias da galeria (geridas na área admin). */
export function GallerySection({ photos }: { photos: Photo[] }) {
    return (
        <Section id="galeria">
            <SectionHeading eyebrow="Conheça o espaço" title="A nossa clínica" text="Instalações, equipa e momentos da Santa Cecília.">
                {photos.length > 0 && (
                    <Button variant="outline" href={routes.gallery}>
                        Ver galeria completa <ArrowRight className="size-4" />
                    </Button>
                )}
            </SectionHeading>
            <GalleryBrowser photos={photos} limit={6} showFilters={false} />
        </Section>
    );
}
