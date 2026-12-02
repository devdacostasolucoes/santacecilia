import { Button } from './button';
import { Modal } from './modal';

export function ConfirmDialog({
    title,
    message,
    confirmLabel = 'Remover',
    onConfirm,
    onCancel,
    loading,
}: {
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
    loading?: boolean;
}) {
    return (
        <Modal
            title={title}
            onClose={onCancel}
            footer={
                <>
                    <Button variant="outline" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={onConfirm} loading={loading}>
                        {confirmLabel}
                    </Button>
                </>
            }
        >
            <p className="text-muted">{message}</p>
        </Modal>
    );
}
