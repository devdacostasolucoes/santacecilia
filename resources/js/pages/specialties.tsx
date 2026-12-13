import { BookingBand } from '@/components/public/booking-band';
import { BookingProvider } from '@/components/public/booking-context';
import { PageHero } from '@/components/public/page-hero';
import { SpecialtiesSection } from '@/components/public/specialties-section';
import { SymptomGuide } from '@/components/public/symptom-guide';
import PublicLayout from '@/layouts/public-layout';

export default function Specialties() {
    return (
        <PublicLayout title="Especialidades" description="As 26 especialidades e valências da Clínica Santa Cecília, em Talatona.">
            <BookingProvider>
                <PageHero eyebrow="Especialidades" title="Cuidados para toda a família" text="26 áreas médicas, cirúrgicas e de diagnóstico no mesmo espaço. Escolha uma e marque a sua consulta." />
                <SymptomGuide />
                <SpecialtiesSection />
                <BookingBand />
            </BookingProvider>
        </PublicLayout>
    );
}
