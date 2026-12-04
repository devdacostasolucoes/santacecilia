import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Field, TextInput } from '@/components/ui/field';

export const MIN_PASSWORD = 10;

/** Palavra-passe + confirmação, com botão de mostrar/esconder. Reutilizado no convite e na conta. */
export function PasswordFields({
    password,
    confirmation,
    errors,
    onPassword,
    onConfirmation,
    autoFocus,
}: {
    password: string;
    confirmation: string;
    errors: { password?: string; password_confirmation?: string };
    onPassword: (v: string) => void;
    onConfirmation: (v: string) => void;
    autoFocus?: boolean;
}) {
    const [show, setShow] = useState(false);
    const type = show ? 'text' : 'password';
    return (
        <>
            <Field label="Nova palavra-passe" error={errors.password} hint={`Pelo menos ${MIN_PASSWORD} caracteres. Uma frase fácil de lembrar serve bem.`}>
                {(id) => (
                    <div className="relative">
                        <TextInput id={id} type={type} autoComplete="new-password" autoFocus={autoFocus} className="pr-12" value={password} invalid={!!errors.password} onChange={(e) => onPassword(e.target.value)} />
                        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Esconder palavras-passe' : 'Mostrar palavras-passe'} className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-sand">
                            {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                        </button>
                    </div>
                )}
            </Field>
            <Field label="Repita a palavra-passe" error={errors.password_confirmation}>
                {(id) => <TextInput id={id} type={type} autoComplete="new-password" value={confirmation} invalid={!!errors.password_confirmation} onChange={(e) => onConfirmation(e.target.value)} />}
            </Field>
        </>
    );
}
