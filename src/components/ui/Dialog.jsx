import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import styles from './Dialog.module.css';

/**
 * Modal built on the native <dialog>: focus is trapped and restored by the browser,
 * Esc closes it, and a click on the backdrop closes it too.
 */
export default function Dialog({ open, onClose, label, children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    // Backdrop click is a pointer shortcut; Esc (native) is the keyboard equivalent.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      aria-label={label}
      className={`${styles.dialog} ${className}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {open && (
        <div className={styles.inner}>
          <button type="button" className={styles.close} onClick={onClose}>
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="visually-hidden">Close</span>
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
