import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Toast() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto animate-fade-slide-up flex items-start gap-3 bg-[#171717] text-[#F8F5F0] px-4 py-3 border border-[#2F2B27] shadow-lg text-sm"
        >
          {toast.type === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" strokeWidth={1.7} />
          )}
          {toast.type === 'info' && (
            <Info className="w-4 h-4 text-[#D8C8B5] shrink-0 mt-0.5" strokeWidth={1.7} />
          )}
          {toast.type === 'warning' && (
            <AlertCircle className="w-4 h-4 text-[#D8C8B5] shrink-0 mt-0.5" strokeWidth={1.7} />
          )}
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Close notification"
            className="text-[#A89F95] hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
