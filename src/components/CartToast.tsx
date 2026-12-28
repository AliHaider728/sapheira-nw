import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function CartToast() {
  const { toast, hideToast, navigate } = useStore();

  return (
    <div
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        toast.visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <div className="flex items-center gap-4 rounded-2xl border border-white/18 bg-[#00030e]/95 px-5 py-3.5 text-white shadow-2xl backdrop-blur-md">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#b89b5e]/20 text-[#b89b5e]">
          <Check className="h-4 w-4" strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <div className="text-[13px] font-semibold leading-tight text-white">
            {toast.message}
          </div>
          {toast.productName && (
            <div className="mt-0.5 truncate text-[12px] text-white/65">
              {toast.productName}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            hideToast();
            navigate('cart');
          }}
          className="ml-2 shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-white/30 bg-transparent px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[#020610]"
        >
          View Bag
        </button>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={hideToast}
          className="cursor-pointer bg-transparent p-1 text-white/50 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
