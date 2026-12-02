import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

interface BookingContextValue {
    service: string;
    setService: (service: string) => void;
    /** Escolhe o serviço e leva o utilizador ao formulário de marcação. */
    choose: (service: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

/** Liga as secções da página (sintomas, especialidades…) ao formulário de marcação do topo. */
export function BookingProvider({ children }: { children: ReactNode }) {
    const [service, setService] = useState('');

    const choose = useCallback((value: string) => {
        setService(value);
        document.getElementById('marcar')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, []);

    const value = useMemo(() => ({ service, setService, choose }), [service, choose]);
    return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
    const ctx = useContext(BookingContext);
    if (!ctx) throw new Error('useBooking tem de ser usado dentro de <BookingProvider>.');
    return ctx;
}
