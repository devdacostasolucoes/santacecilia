/** Textos institucionais e números do Relatório Anual 2023/24 (adaptados à linguagem do site). */

export const about = {
    intro:
        'A Clínica Santa Cecília é uma instituição sanitária comprometida com a excelência no atendimento e na qualidade dos serviços prestados. Contamos com uma equipa de médicos, enfermeiros e técnicos de saúde, numa infra-estrutura moderna, com atendimento eficaz e humanizado.',
    mission: [
        'Proporcionar cuidados de saúde de alta qualidade, com foco no atendimento humanizado, no respeito pelo utente e na busca contínua pela excelência em todos os nossos serviços.',
        'Contribuir de forma construtiva para a melhoria da sociedade, com acções de impacto social positivo.',
        'Ser líder em Angola na assistência diferenciada e no apoio médico à mulher, particularmente em Ginecologia e Obstetrícia.',
    ],
    vision:
        'Ser reconhecida como líder em cuidados de saúde, proporcionando um atendimento médico excepcional, centrado no utente e sustentado pela inovação contínua, pela pesquisa avançada e pelo compromisso com a excelência. Aspiramos a transformar vidas através de um cuidado compassivo e personalizado.',
    values: [
        { name: 'Excelência', text: 'Buscar continuamente a perfeição em todos os aspectos do nosso atendimento.' },
        { name: 'Empatia', text: 'Tratar cada utente com respeito, atenção e sensibilidade.' },
        { name: 'Inovação', text: 'Estar na vanguarda das tecnologias e práticas médicas.' },
        { name: 'Ética', text: 'Manter os mais altos padrões de integridade e ética profissional.' },
        { name: 'Colaboração', text: 'Trabalhar em equipa para alcançar os melhores resultados.' },
        { name: 'Responsabilidade social', text: 'Contribuir para o bem-estar da comunidade e para a melhoria contínua dos serviços de saúde.' },
    ],
};

export const stats = [
    { value: '26', label: 'especialidades e valências' },
    { value: '2 177', label: 'utentes observados em 2023/24' },
    { value: '61', label: 'colaboradores na grande família' },
    { value: '1 Jun 2023', label: 'inauguração oficial' },
];
export const statsSource = 'Fonte: Relatório Anual da Clínica Santa Cecília, Junho de 2023 a Junho de 2024.';

export interface Symptom {
    label: string;
    service: string;
    text: string;
}

/** Orientação inicial (não é diagnóstico). `service` tem de existir em specialties.ts. */
export const symptoms: Symptom[] = [
    { label: 'Febre ou mal-estar', service: 'Medicina Geral e Familiar', text: 'Febre e mal-estar geral costumam ser avaliados em Medicina Geral e Familiar. Se for uma criança, escolha Pediatria.' },
    { label: 'Criança doente', service: 'Pediatria e Puericultura', text: 'A Pediatria cuida de bebés, crianças e adolescentes. Leve o boletim de vacinas, se tiver.' },
    { label: 'Gravidez ou saúde da mulher', service: 'Ginecologia e Obstetrícia', text: 'Acompanhamento da gravidez e da saúde da mulher, em todas as fases da vida.' },
    { label: 'Tensão alta ou palpitações', service: 'Cardiologia', text: 'A Cardiologia avalia o coração e a tensão arterial. Se sentir dor forte no peito, não espere: procure urgência.' },
    { label: 'Dor nas costas ou articulações', service: 'Ortopedia', text: 'A Ortopedia avalia ossos, articulações, coluna e lesões. Leve exames anteriores, se tiver.' },
    { label: 'Pele ou alergias', service: 'Dermatologia', text: 'Problemas de pele, manchas, acne e alergias cutâneas.' },
    { label: 'Dor ao urinar', service: 'Urologia', text: 'A Urologia avalia as vias urinárias. Beba água e não adie a consulta.' },
    { label: 'Dor de barriga ou diarreia', service: 'Gastroenterologia', text: 'Estômago, intestino e fígado. Se houver desidratação ou febre alta, procure urgência.' },
    { label: 'Dor de garganta ou de ouvido', service: 'Otorrinolaringologia', text: 'Ouvido, nariz e garganta: amigdalites, sinusites e outras queixas frequentes.' },
    { label: 'Ansiedade ou stress', service: 'Psicologia', text: 'Falar com um psicólogo ajuda. A primeira consulta serve para o conhecer e traçar um plano consigo.' },
    { label: 'Análises de rotina', service: 'Laboratório de Análises', text: 'Para um controlo geral, pode fazer análises clínicas e depois ver o resultado com o seu médico.' },
];
