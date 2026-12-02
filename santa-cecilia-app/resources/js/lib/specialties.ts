import { Baby, Microscope, Scissors, Stethoscope, HeartPulse, type LucideIcon } from 'lucide-react';

export interface Specialty {
    name: string;
    group: SpecialtyGroup;
    blurb: string;
}

export type SpecialtyGroup = 'mulher-crianca' | 'consulta-geral' | 'especialidades' | 'cirurgia' | 'diagnostico';

export const groups: Array<{ key: SpecialtyGroup; label: string; icon: LucideIcon }> = [
    { key: 'mulher-crianca', label: 'Mulher e criança', icon: Baby },
    { key: 'consulta-geral', label: 'Consulta geral', icon: Stethoscope },
    { key: 'especialidades', label: 'Especialidades médicas', icon: HeartPulse },
    { key: 'cirurgia', label: 'Cirurgia e ortopedia', icon: Scissors },
    { key: 'diagnostico', label: 'Diagnóstico', icon: Microscope },
];

/** As 26 valências do Relatório Anual 2023/24. */
export const specialties: Specialty[] = [
    { name: 'Ginecologia e Obstetrícia', group: 'mulher-crianca', blurb: 'Saúde da mulher, gravidez e parto.' },
    { name: 'Pediatria e Puericultura', group: 'mulher-crianca', blurb: 'Saúde de bebés, crianças e adolescentes.' },
    { name: 'Neuropediatria', group: 'mulher-crianca', blurb: 'Desenvolvimento e doenças neurológicas infantis.' },
    { name: 'Neonatologia', group: 'mulher-crianca', blurb: 'Cuidados ao recém-nascido.' },
    { name: 'Cirurgia Pediátrica', group: 'mulher-crianca', blurb: 'Cirurgia em crianças.' },

    { name: 'Medicina Geral e Familiar', group: 'consulta-geral', blurb: 'Acompanhamento de toda a família.' },
    { name: 'Medicina Interna', group: 'consulta-geral', blurb: 'Diagnóstico e tratamento de doenças do adulto.' },
    { name: 'Medicina do Trabalho', group: 'consulta-geral', blurb: 'Saúde e segurança no local de trabalho.' },

    { name: 'Cardiologia', group: 'especialidades', blurb: 'Coração, tensão arterial e circulação.' },
    { name: 'Dermatologia', group: 'especialidades', blurb: 'Pele, cabelo e unhas.' },
    { name: 'Gastroenterologia', group: 'especialidades', blurb: 'Estômago, intestino e fígado.' },
    { name: 'Infecciologia', group: 'especialidades', blurb: 'Infecções e doenças tropicais.' },
    { name: 'Neurologia', group: 'especialidades', blurb: 'Cérebro, nervos e dores de cabeça.' },
    { name: 'Psicologia', group: 'especialidades', blurb: 'Apoio emocional e saúde mental.' },
    { name: 'Reumatologia', group: 'especialidades', blurb: 'Articulações e doenças reumáticas.' },
    { name: 'Nefrologia', group: 'especialidades', blurb: 'Rins e função renal.' },

    { name: 'Cirurgia Geral', group: 'cirurgia', blurb: 'Intervenções cirúrgicas do adulto.' },
    { name: 'Neurocirurgia', group: 'cirurgia', blurb: 'Cirurgia do cérebro e da coluna.' },
    { name: 'Ortopedia', group: 'cirurgia', blurb: 'Ossos, articulações e lesões.' },
    { name: 'Maxilofacial', group: 'cirurgia', blurb: 'Cirurgia da face, boca e maxilares.' },
    { name: 'Anestesiologia', group: 'cirurgia', blurb: 'Anestesia e controlo da dor.' },
    { name: 'Otorrinolaringologia', group: 'cirurgia', blurb: 'Ouvido, nariz e garganta.' },
    { name: 'Urologia', group: 'cirurgia', blurb: 'Vias urinárias e aparelho genital masculino.' },
    { name: 'Estomatologia', group: 'cirurgia', blurb: 'Dentes, gengivas e saúde oral.' },

    { name: 'Laboratório de Análises', group: 'diagnostico', blurb: 'Análises clínicas com resultados fiáveis.' },
    { name: 'Anatomia Patológica', group: 'diagnostico', blurb: 'Estudo de tecidos e diagnóstico de doenças.' },
];

/** Opções de partida do formulário de marcação (as mais procuradas). */
export const bookingOptions = [
    'Medicina Geral e Familiar',
    'Pediatria e Puericultura',
    'Ginecologia e Obstetrícia',
    'Cardiologia',
    'Ortopedia',
    'Laboratório de Análises',
    'Outra especialidade',
];
