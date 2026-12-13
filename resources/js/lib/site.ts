/**
 * Dados institucionais da clínica (fonte: Relatório Anual 2023/24).
 * Alterar aqui actualiza o site inteiro.
 */
export const clinic = {
    name: 'Clínica Santa Cecília',
    shortName: 'Santa Cecília',
    tagline: 'Saúde com ritmo humano.',
    phone: '+244 943 671 347',
    phoneHref: 'tel:+244943671347',
    /** Número do WhatsApp, formato internacional sem "+". A CONFIRMAR: usei o contacto geral do relatório. */
    whatsapp: '244943671347',
    address: ['Condomínio BPC, Rua Brasileira n.º 22', 'Talatona, Luanda'],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Santa+Cec%C3%ADlia+Condom%C3%ADnio+BPC+Talatona+Luanda',
    opened: '1 de Junho de 2023',
    registration: 'Clínica de 3.ª Classe · Registo n.º 2314 · Diário da República, III Série, n.º 191, de 1 de Novembro de 2019',
    /** Deixar vazio enquanto o horário não estiver confirmado: a secção de contactos esconde-se sozinha. */
    hours: [] as Array<{ label: string; value: string }>,
};

export const waLink = (text: string): string => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
    { label: 'Início', href: '/' },
    { label: 'Especialidades', href: '/especialidades' },
    { label: 'Sobre nós', href: '/sobre' },
    { label: 'Equipa', href: '/equipa' },
    { label: 'Formação', href: '/formacao' },
    { label: 'Galeria', href: '/galeria' },
    { label: 'Notícias', href: '/noticias' },
    { label: 'Contactos', href: '/#contactos' },
];
