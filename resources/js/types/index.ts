/**
 * Contrato entre o backend (Laravel) e o frontend (React).
 * Os controladores devem devolver exactamente estas formas nas props do Inertia.
 */

export type Role = 'admin' | 'comercial';

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: Role;
}

/** Props partilhadas por todas as páginas (HandleInertiaRequests::share). */
export interface SharedProps extends Record<string, unknown> {
    auth: { user: AuthUser | null };
    flash: { success?: string | null; error?: string | null };
}

/** draft = rascunho · scheduled = publicada com data futura · published = visível ao público */
export type PublishState = 'draft' | 'scheduled' | 'published';

export interface Photo {
    id: number;
    title: string;
    description: string | null;
    category: string;
    url: string;
    published: boolean;
    featured: boolean;
    created_at: string;
}

export interface ArticleSummary {
    id: number;
    slug: string;
    title: string;
    excerpt: string | null;
    category: string | null;
    cover_url: string | null;
    state: PublishState;
    published_at: string | null;
    featured: boolean;
    author: string | null;
}

export interface Article extends ArticleSummary {
    body: string;
    created_at: string;
    updated_at: string;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

/** Formato do paginador do Laravel (->paginate()->withQueryString()). */
export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    links: PaginationLink[];
}

/* Props de cada página */
export interface HomeProps {
    photos?: Photo[];
    news?: ArticleSummary[];
}
export interface GalleryPageProps {
    photos: Photo[];
    categories: string[];
}
export interface NewsIndexProps {
    articles: Paginated<ArticleSummary>;
    categories: string[];
    filters: { category?: string | null };
}
export interface NewsShowProps {
    article: Article;
    related: ArticleSummary[];
}
export interface DashboardProps {
    stats: { photos: number; photosPublished: number; articles: number; published: number; drafts: number; scheduled: number };
    recentArticles: ArticleSummary[];
    recentPhotos: Photo[];
}
export interface AdminGalleryProps {
    photos: Photo[];
    categories: string[];
}
export interface AdminNewsIndexProps {
    articles: Paginated<ArticleSummary>;
    filters: { status?: string | null; q?: string | null };
    counts: { all: number; published: number; scheduled: number; draft: number };
}
export interface AdminNewsFormProps {
    article: Article | null;
    categories: string[];
}

/** Utilizadores (só o perfil admin gere). status: activo | convite enviado e ainda não aceite | desactivado */
export type UserStatus = 'active' | 'invited' | 'inactive';
export interface ManagedUser {
    id: number;
    name: string;
    email: string;
    role: Role;
    status: UserStatus;
    invited_at: string | null;
    is_self: boolean;
}
export interface AdminUsersProps {
    users: ManagedUser[];
}
export interface AcceptInviteProps {
    token: string;
    name: string;
    email: string;
}
