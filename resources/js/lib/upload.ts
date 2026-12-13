import { routes } from '@/lib/routes';

declare global {
    interface Window {
        /** Só na pré-visualização sem Laravel: substitui o envio real. */
        __uploadImage?: (file: File) => Promise<string>;
    }
}

const xsrf = () => decodeURIComponent(document.cookie.split('; ').find((c) => c.startsWith('XSRF-TOKEN='))?.split('=')[1] ?? '');

/** Envia uma imagem para o texto da notícia e devolve o endereço público. Lança Error com mensagem em português. */
export async function uploadImage(file: File): Promise<string> {
    if (window.__uploadImage) return window.__uploadImage(file);

    const body = new FormData();
    body.append('image', file);

    let res: Response;
    try {
        res = await fetch(routes.admin.newsImage, { method: 'POST', body, credentials: 'same-origin', headers: { Accept: 'application/json', 'X-XSRF-TOKEN': xsrf(), 'X-Requested-With': 'XMLHttpRequest' } });
    } catch {
        throw new Error('Sem ligação ao servidor. Verifique a internet e tente de novo.');
    }

    if (res.status === 419) throw new Error('A sessão expirou. Recarregue a página e tente de novo.');
    if (res.status === 413) throw new Error('A imagem é demasiado grande para o servidor.');
    const json = (await res.json().catch(() => null)) as { url?: string; message?: string; errors?: Record<string, string[]> } | null;
    if (!res.ok || !json?.url) throw new Error(json?.errors?.image?.[0] ?? json?.message ?? 'Não foi possível enviar a imagem.');
    return json.url;
}
