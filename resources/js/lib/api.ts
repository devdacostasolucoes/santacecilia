declare global {
    interface Window {
        /** Só na pré-visualização sem Laravel: substitui o pedido real. */
        __api?: (method: 'GET' | 'POST', url: string, body?: Record<string, unknown>) => Promise<ApiResult>;
    }
}

export interface ApiResult<T = Record<string, unknown>> {
    ok: boolean;
    data: T;
    /** Erros de validação por campo (422). */
    errors: Record<string, string>;
    /** Mensagem geral de erro (rede, limite de pedidos…). */
    error?: string;
}

const xsrf = () => decodeURIComponent(document.cookie.split('; ').find((c) => c.startsWith('XSRF-TOKEN='))?.split('=')[1] ?? '');

/** Pedido JSON ao servidor (comentários, testemunhos, inscrições, feedback). Nunca lança: devolve `ok` e mensagens em português. */
export async function api<T = Record<string, unknown>>(method: 'GET' | 'POST', url: string, body?: Record<string, unknown>): Promise<ApiResult<T>> {
    if (window.__api) return (await window.__api(method, url, body)) as ApiResult<T>;

    let res: Response;
    try {
        res = await fetch(url, {
            method,
            credentials: 'same-origin',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-XSRF-TOKEN': xsrf(), 'X-Requested-With': 'XMLHttpRequest' },
            body: body ? JSON.stringify(body) : undefined,
        });
    } catch {
        return { ok: false, data: {} as T, errors: {}, error: 'Sem ligação ao servidor. Verifique a internet e tente de novo.' };
    }

    const json = (await res.json().catch(() => ({}))) as Record<string, unknown> & { errors?: Record<string, string[]>; message?: string };
    if (res.ok) return { ok: true, data: json as T, errors: {} };

    const errors: Record<string, string> = {};
    Object.entries(json.errors ?? {}).forEach(([k, v]) => (errors[k] = v[0]));
    const error =
        res.status === 429 ? 'Enviou muitas mensagens seguidas. Aguarde alguns minutos e tente de novo.' : res.status === 419 ? 'A sessão expirou. Recarregue a página e tente de novo.' : res.status === 422 ? undefined : 'Não foi possível enviar. Tente de novo.';
    return { ok: false, data: json as T, errors, error };
}
