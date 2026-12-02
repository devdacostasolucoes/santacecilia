import type { Article, Photo } from '@/types';

/** Dados de demonstração (só para a pré-visualização). No Laravel vêm da base de dados. */
const files = import.meta.glob('../resources/images/csc/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const img = (name: string) => Object.entries(files).find(([k]) => k.includes(name))?.[1] ?? '';

const day = 86_400_000;
const ago = (d: number) => new Date(Date.now() - d * day).toISOString();

const meta: Record<string, [string, string, string]> = {
    '01-fachada': ['Fachada da clínica', 'Condomínio BPC, Talatona.', 'Instalações'],
    '02-recepcao': ['Recepção', 'Primeiro contacto com os nossos utentes.', 'Instalações'],
    '03-balcao-de-atendimento': ['Balcão de atendimento', 'Atendimento e marcações.', 'Instalações'],
    '04-enfermaria': ['Enfermaria', 'Espaço de cuidados de enfermagem.', 'Instalações'],
    '05-equipa-santa-cecilia': ['Equipa Santa Cecília', 'Parte da nossa equipa.', 'Equipa'],
    '06-formacao-gestao-de-reclamacoes': ['Formação: gestão de reclamações', 'Formação interna dos colaboradores.', 'Formação'],
    '07-abertura-das-formacoes': ['Abertura das formações', 'Início do ciclo de formação.', 'Formação'],
    '08-formacao-de-funcionarios': ['Formação de funcionários', 'Capacitação contínua da equipa.', 'Formação'],
};

export const photos: Photo[] = Object.keys(meta).map((key, i) => ({
    id: i + 1,
    title: meta[key][0],
    description: meta[key][1],
    category: meta[key][2],
    url: img(key),
    published: i !== 7,
    featured: i < 3,
    created_at: ago(30 - i),
}));

export const photoCategories = ['Instalações', 'Equipa', 'Formação', 'Eventos'];
export const newsCategories = ['Novidades', 'Saúde', 'Formação', 'Comunicados'];

const body = (t: string) => `${t}\n\n## Em destaque\n\nTexto de **demonstração** para mostrar como a notícia é apresentada. A equipa edita este conteúdo no painel, sem tocar no código.\n\n- Ponto um\n- Ponto dois\n\n> Citação de exemplo.`;

export type DemoArticle = Article & { status: 'draft' | 'published' };
export const articles: DemoArticle[] = [
    { id: 1, slug: 'santa-cecilia-abre-portas-no-condominio-bpc', title: 'Santa Cecília abre portas no Condomínio BPC', excerpt: 'A clínica iniciou actividade a 1 de Junho de 2023, em Talatona.', category: 'Novidades', cover_url: img('01-fachada'), status: 'published', state: 'published', published_at: ago(20), featured: true, author: 'Administração', body: body('A clínica iniciou actividade a 1 de Junho de 2023.'), created_at: ago(21), updated_at: ago(20) },
    { id: 2, slug: 'formacao-gestao-de-reclamacoes', title: 'Formação em gestão de reclamações', excerpt: 'A equipa reforça competências de atendimento ao utente.', category: 'Formação', cover_url: img('06-formacao'), status: 'published', state: 'published', published_at: ago(12), featured: false, author: 'Comercial', body: body('A equipa reforça competências de atendimento.'), created_at: ago(13), updated_at: ago(12) },
    { id: 3, slug: 'nova-equipa-de-enfermagem', title: 'Conheça o espaço de enfermaria', excerpt: 'Um espaço pensado para o conforto de quem nos visita.', category: 'Saúde', cover_url: img('04-enfermaria'), status: 'published', state: 'published', published_at: ago(5), featured: false, author: 'Administração', body: body('Espaço pensado para o conforto.'), created_at: ago(6), updated_at: ago(5) },
    { id: 4, slug: 'abertura-das-formacoes', title: 'Abertura do novo ciclo de formações', excerpt: 'Um novo ciclo começa com toda a equipa.', category: 'Formação', cover_url: img('07-abertura'), status: 'published', state: 'published', published_at: ago(2), featured: false, author: 'Comercial', body: body('Novo ciclo de formações.'), created_at: ago(3), updated_at: ago(2) },
    { id: 5, slug: 'exemplo-rascunho', title: 'Exemplo: notícia em rascunho', excerpt: null, category: 'Comunicados', cover_url: null, status: 'draft', state: 'draft', published_at: null, featured: false, author: 'Comercial', body: body('Ainda não publicada.'), created_at: ago(1), updated_at: ago(1) },
    { id: 6, slug: 'exemplo-agendada', title: 'Exemplo: notícia agendada', excerpt: 'Publica-se sozinha na data escolhida.', category: 'Novidades', cover_url: img('05-equipa'), status: 'published', state: 'scheduled', published_at: new Date(Date.now() + 7 * day).toISOString(), featured: false, author: 'Administração', body: body('Será publicada automaticamente.'), created_at: ago(1), updated_at: ago(1) },
];

export const users = [
    { id: 1, name: 'Administração Santa Cecília', email: 'admin@santacecilia.ao', password: 'password', role: 'admin' as const },
    { id: 2, name: 'Equipa Comercial', email: 'comercial@santacecilia.ao', password: 'password', role: 'comercial' as const },
];
