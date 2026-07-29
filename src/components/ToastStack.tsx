import { CheckCircle2, Info } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export function ToastStack() {
  const { toasts } = useMarketplace();
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((toast) => (
        <div className="toast" key={toast.id}>
          <span className={`toast-icon toast-${toast.tone ?? 'success'}`}>{toast.tone === 'info' ? <Info size={18} /> : <CheckCircle2 size={18} />}</span>
          <div>
            <strong>{toast.title}</strong>
            {toast.message ? <p>{toast.message}</p> : null}
          </div>
        </div>
      ))}
    </div>
  );
}
