import { useSyncExternalStore } from 'react';
import { handle, type Reply } from './server';

/** Mini-Inertia: guarda a página actual e faz "visitas" ao servidor simulado. */
export interface Page {
    component: string;
    props: Record<string, unknown>;
    url: string;
}
type Method = 'get' | 'post' | 'put' | 'delete';
export interface VisitOptions {
    preserveScroll?: boolean;
    preserveState?: boolean;
    forceFormData?: boolean;
    onSuccess?: () => void;
    onError?: (errors: Record<string, string>) => void;
    onFinish?: () => void;
    onStart?: () => void;
}

let page: Page = { component: '', props: {}, url: '/' };
let shared: Record<string, unknown> = {};
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const subscribe = (l: () => void) => (listeners.add(l), () => listeners.delete(l));
export const getPage = () => page;
export const usePageStore = () => useSyncExternalStore(subscribe, getPage);

function apply(reply: Reply, url: string, opts: VisitOptions, push: boolean) {
    if (reply.kind === 'redirect') {
        void visit('get', reply.to, {}, { ...opts, onSuccess: undefined, onFinish: undefined }, true, reply.flash);
        return true;
    }
    shared = { ...shared, ...reply.shared };
    page = { component: reply.component, props: { ...reply.props, ...shared, errors: reply.errors ?? {} }, url };
    if (push && location.pathname + location.search !== url) history.pushState(null, '', url);
    emit();
    if (!opts.preserveScroll) window.scrollTo(0, 0);
    return !reply.errors || Object.keys(reply.errors).length === 0;
}

export async function visit(method: Method, rawUrl: string, data: Record<string, unknown> = {}, opts: VisitOptions = {}, push = true, flash?: { success?: string; error?: string }) {
    opts.onStart?.();
    await new Promise((r) => setTimeout(r, 120)); // simula a rede
    let url = rawUrl;
    let m = method;
    if (typeof data._method === 'string') m = data._method.toLowerCase() as Method;
    if (method === 'get' && Object.keys(data).length) {
        const q = new URLSearchParams();
        Object.entries(data).forEach(([k, v]) => v !== undefined && v !== '' && q.set(k, String(v)));
        url += (url.includes('?') ? '&' : '?') + q.toString();
    }
    const reply = handle(m, url, data, flash);
    const ok = apply(reply, url, opts, push);
    if (reply.kind === 'page' && reply.errors && Object.keys(reply.errors).length) opts.onError?.(reply.errors);
    else if (ok || reply.kind === 'redirect') opts.onSuccess?.();
    opts.onFinish?.();
}

export const router = {
    get: (url: string, data?: Record<string, unknown>, o?: VisitOptions) => visit('get', url, data, o),
    post: (url: string, data?: Record<string, unknown>, o?: VisitOptions) => visit('post', url, data, o),
    put: (url: string, data?: Record<string, unknown>, o?: VisitOptions) => visit('put', url, data, o),
    delete: (url: string, o?: VisitOptions) => visit('delete', url, {}, o),
    visit: (url: string) => visit('get', url),
};

export function boot() {
    void visit('get', location.pathname + location.search, {}, {}, false);
    window.addEventListener('popstate', () => void visit('get', location.pathname + location.search, {}, {}, false));
}
