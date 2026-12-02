/**
 * Direcção e corpo clínico (fonte: "Quadro geral do pessoal actual", Relatório Anual 2023/24).
 * A CONFIRMAR com a direcção: nomes a publicar, ordem e fotografias (ficam as iniciais enquanto não houver foto).
 * Para mostrar uma foto, juntar `photo` com o ficheiro importado de resources/images.
 */
export interface Member {
    name: string;
    role: string;
    photo?: string;
}

export const direction: Member[] = [
    { name: 'Hilária Nasoma Cambinda', role: 'Directora Geral' },
    { name: 'José Teófilo Salizi', role: 'Director Clínico' },
    { name: 'Engrácia Rosa Pedro Gil', role: 'Directora de Enfermagem' },
    { name: 'Rui Amilton Puna', role: 'Director Administrativo e Financeiro' },
];

export const clinicalStaff: Member[] = [
    { name: 'Maria de Araujo Garcia', role: 'Ginecologia e Obstetrícia' },
    { name: 'Maria Alzira de Sousa Francisco', role: 'Pediatria' },
    { name: 'Osvaldo António Kiende Lourenço', role: 'Cardiologia' },
    { name: 'Afonso Ntoto', role: 'Ortopedia' },
    { name: 'Júlio Argamonte Diaz', role: 'Neurocirurgia' },
    { name: 'Luísa Augusto Teixeira', role: 'Urologia' },
    { name: 'Mirian Domingas da Cruz Francisco', role: 'Estomatologia' },
    { name: 'Jacinto Miguel Domingos', role: 'Medicina Interna' },
    { name: 'Manuel António Dala', role: 'Medicina Geral e Familiar' },
];
