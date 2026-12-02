import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { MobileDock } from '@/components/public/mobile-dock';
import { SiteFooter } from '@/components/public/site-footer';
import { SiteHeader } from '@/components/public/site-header';
import { TopBar } from '@/components/public/top-bar';

/** Moldura de todas as páginas públicas: barra de topo, cabeçalho, rodapé e barra do telemóvel. */
export default function PublicLayout({ title, description, children }: { title?: string; description?: string; children: ReactNode }) {
    return (
        <>
            <Head title={title ? `${title} · Clínica Santa Cecília` : 'Clínica Santa Cecília · Saúde com ritmo humano'}>
                {description && <meta name="description" content={description} />}
            </Head>
            <a href="#conteudo" className="skip-link">
                Saltar para o conteúdo
            </a>
            <TopBar />
            <SiteHeader />
            <main id="conteudo">{children}</main>
            <SiteFooter />
            <MobileDock />
        </>
    );
}
