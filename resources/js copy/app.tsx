import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

/**
 * Ponto de entrada do Inertia. Se o seu projecto já tem um app.tsx a resolver './pages/**\/*.tsx',
 * pode manter o seu: as páginas daqui seguem a mesma convenção (pages/home.tsx → Inertia::render('home')).
 */
createInertiaApp({
    title: (title) => title,
    resolve: (name) => {
        const pages = import.meta.glob('./pages/**/*.tsx', { eager: true });
        return pages[`./pages/${name}.tsx`] as never;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
