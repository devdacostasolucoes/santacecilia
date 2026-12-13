/**
 * Imagem FIXA do topo da página inicial.
 * Basta guardar uma fotografia da clínica em  resources/images/hero.jpg  (ou .jpeg, .png, .webp).
 * Se o ficheiro não existir, a página usa a fotografia em destaque da galeria.
 */
const found = import.meta.glob('../../images/hero.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export const heroImage: string | undefined = Object.values(found)[0];
