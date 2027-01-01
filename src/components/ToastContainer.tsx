import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-5 rtl:right-auto rtl:left-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center justify-between gap-3 p-3.5 border shadow-md text-xs font-medium bg-[#FFFFFF] ${
            toast.type === 'success'
              ? 'border-[#103B30] text-[#103B30]'
              : toast.type === 'error'
              ? 'border-red-700 text-red-900'
              : 'border-[#B99A53] text-[#10241E]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {toast.type === 'success' && <CheckCircle className="w-4 h-4 text-[#103B30] shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-[#8E7132] shrink-0" />}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            className="p-1 text-[#525E58] hover:text-[#103B30] transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
