import { Link } from '@inertiajs/react';
import type { AnchorHTMLAttributes } from 'react';

const PLAIN = /^(https?:|mailto:|tel:|#|\/#)/;

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string };

/**
 * Escolhe sozinho entre <a> (âncoras, telefone, sites externos) e o <Link> do Inertia (páginas internas).
 * Usar sempre este componente em vez de <a> ou <Link> soltos.
 */
export function AppLink({ href, children, ...rest }: Props) {
    if (PLAIN.test(href)) {
        const external = /^https?:/.test(href);
        return (
            <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
                {children}
            </a>
        );
    }
    return (
        <Link href={href} {...(rest as Record<string, unknown>)}>
            {children}
        </Link>
    );
}
