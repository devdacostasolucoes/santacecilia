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
    /** Pendentes de atenção na área reservada (null no site público). */
    pending?: { comments: number; testimonials: number; registrations: number; feedback: number } | null;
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
    /** Foto de destaque da galeria: só usada se não existir a imagem fixa do topo (resources/images/hero.jpg). */
    heroPhoto?: Photo | null;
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

/** Equipa (gerida em Admin → Equipa) */
export interface TeamMember {
    id: number;
    slug: string;
    name: string;
    /** Dr., Dra., Enf.… (opcional) */
    title: string | null;
    /** Cargo ou especialidade */
    role: string;
    /** Direcção, Corpo clínico… agrupa os cartões na página */
    department: string;
    photo_url: string | null;
    summary: string | null;
    bio: string | null;
    experience: string | null;
    education: string | null;
    cv_url: string | null;
    sort_order: number;
    published: boolean;
}
export interface TeamPageProps {
    members: TeamMember[];
}
export interface AdminTeamProps {
    members: TeamMember[];
    departments: string[];
}

/** Centro de formação (gerido em Admin → Formação) */
export type CourseMode = 'Presencial' | 'Online' | 'Híbrido';
export interface Course {
    id: number;
    slug: string;
    title: string;
    summary: string | null;
    description: string | null;
    category: string | null;
    mode: CourseMode;
    duration: string | null;
    /** AAAA-MM-DD */
    starts_on: string | null;
    schedule: string | null;
    price: string | null;
    seats: number | null;
    audience: string | null;
    cover_url: string | null;
    registration_open: boolean;
    published: boolean;
    sort_order: number;
}
export interface TrainingIndexProps {
    courses: Course[];
    categories: string[];
}
export interface TrainingShowProps {
    seats_left?: number | null;
    testimonials?: Testimonial[];
    course: Course;
    related: Course[];
}
export interface AdminCoursesProps {
    courses: Course[];
    categories: string[];
}


/* ── Interacção do público ─────────────────────────────────────────────── */
export type CommentTarget = 'noticia' | 'foto' | 'formacao';
export type ModerationStatus = 'pending' | 'approved' | 'rejected';
export interface PublicComment {
    id: number;
    author: string;
    body: string;
    created_at: string;
}
export interface AdminComment extends PublicComment {
    status: ModerationStatus;
    target: { label: string; title: string; url: string } | null;
}
export interface Testimonial {
    id: number;
    name: string;
    context: string | null;
    body: string;
    rating: number | null;
    featured: boolean;
    created_at: string;
}
export interface AdminTestimonial extends Testimonial {
    status: ModerationStatus;
    course_title: string | null;
}
export interface CommunityProps {
    testimonials: Testimonial[];
    courses: Array<{ id: number; title: string }>;
}
export type RegistrationStatus = 'new' | 'contacted' | 'confirmed' | 'cancelled';
export interface Registration {
    id: number;
    course_id: number;
    course_title: string;
    name: string;
    phone: string;
    email: string | null;
    notes: string | null;
    waitlist: boolean;
    status: RegistrationStatus;
    created_at: string;
}
export type FeedbackType = 'reclamacao' | 'sugestao' | 'elogio';
export type FeedbackStatus = 'new' | 'in_progress' | 'resolved';
export interface FeedbackMessage {
    id: number;
    reference: string;
    type: FeedbackType;
    name: string | null;
    contact: string | null;
    subject: string;
    message: string;
    status: FeedbackStatus;
    admin_notes: string | null;
    created_at: string;
}
