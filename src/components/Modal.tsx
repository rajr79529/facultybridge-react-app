import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from './Button';

export function Modal({ open, onClose, title, subtitle, children, width = 'wide' }: { open: boolean; onClose: () => void; title: string; subtitle?: string; children: ReactNode; width?: 'medium' | 'wide' }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className={`modal-panel modal-${width}`} role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{title}</h2>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}><X size={20} /></Button>
        </div>
        <div className="modal-content">{children}</div>
      </div>
    </div>
  );
}
