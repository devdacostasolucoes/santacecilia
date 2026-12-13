import { AboutSummary } from '@/components/public/about-summary';
import { BookingProvider } from '@/components/public/booking-context';
import { ContactSection } from '@/components/public/contact-section';
import { Hero } from '@/components/public/hero';
import { QuickTasks } from '@/components/public/quick-tasks';
import { SpecialtiesSummary } from '@/components/public/specialties-summary';
import { heroImage } from '@/lib/hero-image';
import PublicLayout from '@/layouts/public-layout';
import type { HomeProps } from '@/types';

/**
 * Landing page: descobrir a clínica, marcar consulta e entrar em contacto.
 * O detalhe está nas páginas próprias (especialidades, sobre nós, equipa, formação…).
 */
export default function Home({ heroPhoto }: HomeProps) {
    // imagem fixa da clínica; só se não existir é que se usa a fotografia em destaque da galeria
    const image = heroImage ?? heroPhoto?.url;

    return (
        <PublicLayout description="Clínica Santa Cecília, em Talatona (Luanda): 26 especialidades, Banco de Urgências e consulta externa. Marque a sua consulta online.">
            <BookingProvider>
                <Hero image={image} />
                <QuickTasks />
                <SpecialtiesSummary />
                <AboutSummary />
                <ContactSection />
            </BookingProvider>
        </PublicLayout>
    );
}
