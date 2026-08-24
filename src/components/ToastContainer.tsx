import React from 'react';
import { useAuction } from '../context/AuctionContext';
import { CheckCircle2, AlertTriangle, Info, Gavel, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast, setSelectedSculpture, sculptures } = useAuction();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none px-3">
      {toasts.map((toast) => {
        const sculpture = toast.sculptureId ? sculptures.find((s) => s.id === toast.sculptureId) : null;

        return (
          <div
            key={toast.id}
            onClick={() => {
              if (sculpture) {
                setSelectedSculpture(sculpture);
              }
            }}
            className={`pointer-events-auto p-4 rounded-xl border shadow-xl backdrop-blur-md transition-all duration-300 transform translate-y-0 opacity-100 flex items-start space-x-3 cursor-pointer ${
              toast.type === 'success' || toast.type === 'bid'
                ? 'bg-white/95 border-emerald-300 text-gray-800'
                : toast.type === 'outbid'
                ? 'bg-white/95 border-rose-300 text-gray-800'
                : 'bg-white/95 border-gray-300 text-gray-800'
            }`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {toast.type === 'bid' || toast.type === 'success' ? (
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              ) : toast.type === 'outbid' ? (
                <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center animate-pulse">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center">
                  <Info className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-gray-950 tracking-tight">{toast.title}</p>
              <p className="text-[11px] text-gray-600 mt-0.5 leading-normal">{toast.message}</p>
              <span className="text-[9px] text-gray-400 mt-1 block">{toast.timestamp}</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                removeToast(toast.id);
              }}
              className="text-gray-400 hover:text-gray-700 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
