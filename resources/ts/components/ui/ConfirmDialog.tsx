
import Modal from "./Modal";
import Button from "./Button";

interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message?: string;
    loading?: boolean;
    confirmText?: string;
}

export default function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title = "Confirm Action",
    message = "Are you sure you want to continue?",
    loading = false,
    confirmText = "Delete",
}: ConfirmDialogProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            size="sm"
        >
            <div className="space-y-6">
                <div className="flex gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                        <span className="text-xl font-bold">!</span>
                    </div>

                    <div className="pt-0.5">
                        <h3 className="text-sm font-semibold text-slate-800">
                            Please confirm this action
                        </h3>

                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                            {message}
                        </p>
                    </div>
                </div>

                <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        variant="danger"
                        onClick={onConfirm}
                        loading={loading}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
