import type { Article, ArticleSummary, Paginated, Photo, PublishState } from '@/types';
import { type DemoArticle, articles as seedArticles, newsCategories, photoCategories, photos as seedPhotos, users } from './demo-data';

/** "Servidor" simulado em memória: devolve as mesmas props que os controladores Laravel devolverão. */
export type Flash = { success?: string; error?: string };
export type Reply =
    | { kind: 'redirect'; to: string; flash?: Flash }
    | { kind: 'page'; component: string; props: Record<string, unknown>; shared: Record<string, unknown>; errors?: Record<string, string> };

let photos = [...seedPhotos];
let articles: DemoArticle[] = [...seedArticles];
let nextPhoto = 100;
let nextArticle = 100;
let userId: number | null = (() => {
    try {
        return Number(sessionStorage.getItem('demo-user')) || null;
    } catch {
        return null;
    }
})();

const setUser = (id: number | null) => {
    userId = id;
    try {
        id ? sessionStorage.setItem('demo-user', String(id)) : sessionStorage.removeItem('demo-user');
    } catch {
        /* sem sessionStorage */
    }
};

const stateOf = (a: { status: string; published_at: string | null }): PublishState =>
    a.status === 'draft' ? 'draft' : a.published_at && new Date(a.published_at).getTime() > Date.now() ? 'scheduled' : 'published';

const withState = (a: Article): Article => ({ ...a, state: stateOf(a as never) });
const summary = ({ body: _b, created_at: _c, updated_at: _u, ...s }: Article): ArticleSummary => s;
const slugify = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function paginate<T>(items: T[], url: URL, per = 6): Paginated<T> {
    const last = Math.max(1, Math.ceil(items.length / per));
    const cur = Math.min(Math.max(1, Number(url.searchParams.get('page')) || 1), last);
    const link = (p: number) => {
        const u = new URL(url);
        u.searchParams.set('page', String(p));
        return u.pathname + u.search;
    };
    return {
        data: items.slice((cur - 1) * per, cur * per),
        current_page: cur,
        last_page: last,
        per_page: per,
        total: items.length,
        prev_page_url: cur > 1 ? link(cur - 1) : null,
        next_page_url: cur < last ? link(cur + 1) : null,
        links: Array.from({ length: last }, (_, i) => ({ url: link(i + 1), label: String(i + 1), active: i + 1 === cur })),
    };
}

const fileUrl = (f: unknown) => (f instanceof File && f.size > 0 ? URL.createObjectURL(f) : null);
const bool = (v: unknown) => v === true || v === 'true' || v === '1' || v === 1;

export function handle(method: string, rawUrl: string, data: Record<string, unknown>, flash: Flash = {}): Reply {
    const url = new URL(rawUrl, 'http://x');
    const path = url.pathname.replace(/\/$/, '') || '/';
    const user = users.find((u) => u.id === userId) ?? null;
    const shared = { auth: { user: user && { id: user.id, name: user.name, email: user.email, role: user.role } }, flash };
    const page = (component: string, props: Record<string, unknown> = {}, errors?: Record<string, string>): Reply => ({ kind: 'page', component, props, shared, errors });
    const go = (to: string, f?: Flash): Reply => ({ kind: 'redirect', to, flash: f });

    const live = articles.map(withState).filter((a) => a.state === 'published').sort((a, b) => +new Date(b.published_at!) - +new Date(a.published_at!));
    const livePhotos = photos.filter((p) => p.published);

    /* ---------- público ---------- */
    if (method === 'get' && path === '/') {
        return page('home', { photos: [...livePhotos].sort((a, b) => Number(b.featured) - Number(a.featured)), news: live.slice(0, 3).map(summary) });
    }
    if (method === 'get' && path === '/galeria') return page('gallery/index', { photos: livePhotos, categories: photoCategories.filter((c) => livePhotos.some((p) => p.category === c)) });
    if (method === 'get' && path === '/noticias') {
        const cat = url.searchParams.get('category');
        const list = live.filter((a) => !cat || a.category === cat).map(summary);
        return page('news/index', { articles: paginate(list, url), categories: newsCategories, filters: { category: cat } });
    }
    const show = path.match(/^\/noticias\/([^/]+)$/);
    if (method === 'get' && show) {
        const a = live.find((x) => x.slug === show[1]);
        if (!a) return page('news/index', { articles: paginate([], url), categories: newsCategories, filters: {} });
        return page('news/show', { article: a, related: live.filter((x) => x.id !== a.id).slice(0, 3).map(summary) });
    }

    /* ---------- autenticação ---------- */
    if (path === '/entrar') {
        if (method === 'get') return user ? go('/admin') : page('auth/login');
        const u = users.find((x) => x.email === String(data.email).trim().toLowerCase() && x.password === data.password);
        if (!u) return page('auth/login', {}, { email: 'Estes dados não coincidem com os nossos registos.' });
        setUser(u.id);
        return go('/admin', { success: `Bem-vindo, ${u.name.split(' ')[0]}.` });
    }
    if (path === '/sair' && method === 'post') {
        setUser(null);
        return go('/', {});
    }

    /* ---------- administração ---------- */
    if (!path.startsWith('/admin')) return go('/');
    if (!user) return go('/entrar');

    if (method === 'get' && path === '/admin') {
        const all = articles.map(withState);
        return page('admin/dashboard', {
            stats: { photos: photos.length, photosPublished: livePhotos.length, articles: all.length, published: all.filter((a) => a.state === 'published').length, drafts: all.filter((a) => a.state === 'draft').length, scheduled: all.filter((a) => a.state === 'scheduled').length },
            recentArticles: [...all].sort((a, b) => b.id - a.id).slice(0, 5).map(summary),
            recentPhotos: [...photos].sort((a, b) => b.id - a.id).slice(0, 6),
        });
    }

    /* galeria */
    if (path === '/admin/galeria') {
        if (method === 'get') return page('admin/gallery/index', { photos: [...photos].sort((a, b) => b.id - a.id), categories: photoCategories });
        if (method === 'post') {
            const errors: Record<string, string> = {};
            if (!String(data.title ?? '').trim()) errors.title = 'Indique um título.';
            const url2 = fileUrl(data.image);
            if (!url2) errors.image = 'Escolha uma imagem.';
            if (Object.keys(errors).length) return page('admin/gallery/index', { photos, categories: photoCategories }, errors);
            const p: Photo = { id: nextPhoto++, title: String(data.title), description: String(data.description || '') || null, category: String(data.category), url: url2!, published: bool(data.published), featured: bool(data.featured), created_at: new Date().toISOString() };
            photos = [p, ...photos];
            return go('/admin/galeria', { success: 'Fotografia adicionada.' });
        }
    }
    const ph = path.match(/^\/admin\/galeria\/(\d+)$/);
    if (ph) {
        const id = Number(ph[1]);
        if (method === 'delete') {
            photos = photos.filter((p) => p.id !== id);
            return go('/admin/galeria', { success: 'Fotografia removida.' });
        }
        if (method === 'put') {
            const errors: Record<string, string> = {};
            if ('title' in data && !String(data.title).trim()) errors.title = 'Indique um título.';
            if (Object.keys(errors).length) return page('admin/gallery/index', { photos, categories: photoCategories }, errors);
            const img = fileUrl(data.image);
            photos = photos.map((p) => (p.id === id ? { ...p, ...('title' in data ? { title: String(data.title), description: String(data.description || '') || null, category: String(data.category), featured: bool(data.featured) } : {}), published: 'published' in data ? bool(data.published) : p.published, url: img ?? p.url } : p));
            return go('/admin/galeria', { success: 'Alterações guardadas.' });
        }
    }

    /* notícias */
    if (method === 'get' && path === '/admin/noticias') {
        const all = articles.map(withState);
        const status = url.searchParams.get('status');
        const q = (url.searchParams.get('q') ?? '').toLowerCase();
        const list = all.filter((a) => (!status || a.state === status) && (!q || a.title.toLowerCase().includes(q))).sort((a, b) => b.id - a.id).map(summary);
        const count = (s: PublishState) => all.filter((a) => a.state === s).length;
        return page('admin/news/index', { articles: paginate(list, url, 8), filters: { status, q: url.searchParams.get('q') }, counts: { all: all.length, published: count('published'), scheduled: count('scheduled'), draft: count('draft') } });
    }
    if (method === 'get' && path === '/admin/noticias/criar') return page('admin/news/create', { article: null, categories: newsCategories });
    const ed = path.match(/^\/admin\/noticias\/(\d+)\/editar$/);
    if (method === 'get' && ed) {
        const a = articles.find((x) => x.id === Number(ed[1]));
        return a ? page('admin/news/edit', { article: withState(a), categories: newsCategories }) : go('/admin/noticias');
    }
    const art = path.match(/^\/admin\/noticias(?:\/(\d+))?$/);
    if (art && (method === 'post' || method === 'put' || method === 'delete')) {
        const id = art[1] ? Number(art[1]) : null;
        if (method === 'delete' && id) {
            articles = articles.filter((a) => a.id !== id);
            return go('/admin/noticias', { success: 'Notícia removida.' });
        }
        const existing = id ? articles.find((a) => a.id === id) : undefined;
        const errors: Record<string, string> = {};
        const title = String(data.title ?? '').trim();
        if (!title) errors.title = 'Indique um título.';
        if (data.status === 'published' && !String(data.body ?? '').trim()) errors.body = 'Escreva o texto antes de publicar.';
        if (Object.keys(errors).length) return page(existing ? 'admin/news/edit' : 'admin/news/create', { article: existing ? withState(existing) : null, categories: newsCategories }, errors);
        const status = data.status === 'published' ? 'published' : 'draft';
        const when = status === 'draft' ? null : data.published_at ? new Date(String(data.published_at)).toISOString() : existing?.published_at ?? new Date().toISOString();
        const body = String(data.body ?? '');
        const cover = fileUrl(data.cover) ?? (bool(data.remove_cover) ? null : existing?.cover_url ?? null);
        const base = { title, category: String(data.category || '') || null, excerpt: String(data.excerpt || '') || body.replace(/[#>*_\-]/g, '').trim().slice(0, 140) || null, body, cover_url: cover, status, published_at: when, featured: bool(data.featured) };
        if (existing) {
            articles = articles.map((a) => (a.id === id ? ({ ...a, ...base, updated_at: new Date().toISOString() } as DemoArticle) : a));
        } else {
            articles = [{ id: nextArticle++, slug: slugify(title) || `noticia-${nextArticle}`, author: user.name, created_at: new Date().toISOString(), updated_at: new Date().toISOString(), state: 'draft', ...base } as DemoArticle, ...articles];
        }
        const msg = status === 'draft' ? 'Rascunho guardado.' : stateOf({ status, published_at: when }) === 'scheduled' ? 'Publicação agendada.' : 'Notícia publicada.';
        return go('/admin/noticias', { success: msg });
    }

    return go('/admin');
}
