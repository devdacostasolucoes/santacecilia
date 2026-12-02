import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import '../resources/css/app.css';
import { boot, usePageStore } from './runtime';

const pages = import.meta.glob('../resources/js/pages/**/*.tsx', { eager: true }) as Record<string, { default: ComponentType<Record<string, unknown>> }>;

function Root() {
    const page = usePageStore();
    const mod = pages[`../resources/js/pages/${page.component}.tsx`];
    if (!page.component) return null;
    if (!mod) return <p style={{ padding: 24 }}>Página desconhecida: {page.component}</p>;
    const Component = mod.default;
    return <Component {...page.props} />;
}

createRoot(document.getElementById('app')!).render(<Root />);
boot();
