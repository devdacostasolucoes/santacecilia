import { AboutSection } from '@/components/public/about-section';
import { BookingProvider } from '@/components/public/booking-context';
import { ContactSection } from '@/components/public/contact-section';
import { GallerySection } from '@/components/public/gallery-section';
import { Hero } from '@/components/public/hero';
import { NewsSection } from '@/components/public/news-section';
import { PartnersSection } from '@/components/public/partners-section';
import { QuickTasks } from '@/components/public/quick-tasks';
import { SpecialtiesSection } from '@/components/public/specialties-section';
import { SymptomGuide } from '@/components/public/symptom-guide';
import { TeamSection } from '@/components/public/team-section';
import PublicLayout from '@/layouts/public-layout';
import type { HomeProps } from '@/types';

/** Landing page. As fotografias e as notícias vêm da área administrativa (HomeController). */
export default function Home({ photos = [], news = [] }: HomeProps) {
    const heroPhoto = photos.find((p) => p.featured) ?? photos[0];
    const aboutPhoto = photos.find((p) => p.id !== heroPhoto?.id);

    return (
        <PublicLayout description="Clínica Santa Cecília, em Talatona (Luanda): 26 especialidades, Banco de Urgências e consulta externa. Marque a sua consulta online.">
            <BookingProvider>
                <Hero photo={heroPhoto} />
                <QuickTasks />
                <SymptomGuide />
                <SpecialtiesSection />
                <AboutSection photo={aboutPhoto} />
                <GallerySection photos={photos} />
                <NewsSection articles={news} />
                <TeamSection />
                <PartnersSection />
                <ContactSection />
            </BookingProvider>
        </PublicLayout>
    );
}
