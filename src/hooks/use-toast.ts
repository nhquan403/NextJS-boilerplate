import { useToast as useToastProvider } from '@/providers/toast-provider';

export function useToast() {
    const toast = useToastProvider();
    const toastError = (message: string) => {
        toast.error(message);
    };
    const toastSuccess = (message: string) => {
        toast.success(message);
    };

    return { toastError, toastSuccess };
}
