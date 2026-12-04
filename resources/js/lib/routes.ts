/** Todos os URLs do site num só lugar (têm de coincidir com routes/web.php). */
export const routes = {
    home: '/',
    gallery: '/galeria',
    news: '/noticias',
    article: (slug: string) => `/noticias/${slug}`,
    login: '/entrar',
    logout: '/sair',
    invitation: (token: string) => `/convite/${token}`,
    admin: {
        dashboard: '/admin',
        gallery: '/admin/galeria',
        photo: (id: number) => `/admin/galeria/${id}`,
        news: '/admin/noticias',
        newsCreate: '/admin/noticias/criar',
        newsEdit: (id: number) => `/admin/noticias/${id}/editar`,
        newsItem: (id: number) => `/admin/noticias/${id}`,
        users: '/admin/utilizadores',
        user: (id: number) => `/admin/utilizadores/${id}`,
        userInvite: (id: number) => `/admin/utilizadores/${id}/convite`,
        account: '/admin/conta',
    },
} as const;
