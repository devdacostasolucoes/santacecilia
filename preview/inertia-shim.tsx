import { useCallback, useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { router, usePageStore, visit, type VisitOptions } from './runtime';

/** Substitui @inertiajs/react só na pré-visualização: mesma API usada pelo projecto. */
export { router };

export function usePage<T = Record<string, unknown>>() {
    const p = usePageStore();
    return { component: p.component, url: p.url, props: p.props as unknown as T };
}

export function Head({ title, children }: { title?: string; children?: ReactNode }) {
    useEffect(() => {
        if (title) document.title = title;
    }, [title]);
    return <>{children && null}</>;
}

export function Link({ href, children, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
    return (
        <a
            href={href}
            {...rest}
            onClick={(e) => {
                onClick?.(e);
                if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                void visit('get', href);
            }}
        >
            {children}
        </a>
    );
}

type Errors<T> = Partial<Record<keyof T, string>>;

export function useForm<T extends Record<string, unknown>>(initial: T) {
    const [data, setDataState] = useState<T>(initial);
    const [errors, setErrors] = useState<Errors<T>>({});
    const [processing, setProcessing] = useState(false);
    const dataRef = useRef(data);
    dataRef.current = data;
    const transformRef = useRef<(d: T) => Record<string, unknown>>((d) => d);

    const setData = useCallback((key: keyof T | Partial<T>, value?: unknown) => {
        setDataState((d) => (typeof key === 'object' ? { ...d, ...key } : { ...d, [key]: value }));
    }, []);

    const submit = useCallback((method: 'post' | 'put', url: string, o: VisitOptions = {}) => {
        const payload = transformRef.current(dataRef.current);
        transformRef.current = (d) => d;
        void visit(method, url, payload, {
            ...o,
            onStart: () => setProcessing(true),
            onError: (e) => setErrors(e as Errors<T>),
            onSuccess: () => {
                setErrors({});
                o.onSuccess?.();
            },
            onFinish: () => setProcessing(false),
        });
    }, []);

    return {
        data,
        setData: setData as (key: keyof T | Partial<T>, value?: unknown) => void,
        errors,
        processing,
        transform: (fn: (d: T) => Record<string, unknown>) => {
            transformRef.current = fn;
        },
        post: (url: string, o?: VisitOptions) => submit('post', url, o),
        put: (url: string, o?: VisitOptions) => submit('put', url, o),
        reset: () => setDataState(initial),
        clearErrors: () => setErrors({}),
    };
}

export function createInertiaApp() {
    return Promise.resolve();
}
