import {
  useEffect,
  useRef,
  KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { Button } from '@/shared/ui';
import styles from './ExchangeModal.module.css';
import NotificationIcon from '@/assets/notification.svg';

type ExchangeModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const ExchangeModal = ({
  isOpen,
  onClose,
  onConfirm,
}: ExchangeModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedElement.current =
      document.activeElement as HTMLElement;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusable = modalRef.current?.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      previouslyFocusedElement.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key !== 'Tab') return;

    const focusableElements =
      modalRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

    if (!focusableElements || focusableElements.length === 0) return;

    const first = focusableElements[0];
    const last =
      focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <img
          src={NotificationIcon}
          alt=""
          aria-hidden="true"
          className={styles.icon}
        />

        <h2 id="modal-title" className={styles.title}>
          Вы предложили обмен
        </h2>

        <p
          id="modal-description"
          className={styles.description}
        >
          Теперь дождитесь подтверждения. Вам придёт уведомление
        </p>

        <div className={styles.actions}>
          <Button
            variant="primary"
            size="medium"
            fullWidth
            onClick={handleConfirm}
          >
            Готово
          </Button>
        </div>
      </div>
    </div>
  );
};
