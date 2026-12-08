import type { ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
  actions: ReactNode;
  tone?: 'default' | 'danger' | 'warning';
  wide?: boolean;
}

export default function Modal({ title, children, actions, tone = 'default', wide = false }: Props) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className={`modal modal-${tone}${wide ? ' modal-wide' : ''}`}>
        <h2>{title}</h2>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">{actions}</div>
      </div>
    </div>
  );
}
