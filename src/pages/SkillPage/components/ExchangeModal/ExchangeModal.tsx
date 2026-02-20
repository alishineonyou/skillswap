import { Modal } from '@/shared/ui/Modal/Modal';
import NotificationIcon from '@/assets/notification.svg';
import styles from './ExchangeModal.module.css'; // ← вернули

export type ExchangeModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const ExchangeModal = ({
  isOpen,
  onClose,
  onConfirm,
}: ExchangeModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className={styles.customModal}
      icon={<img src={NotificationIcon} alt="" aria-hidden="true" />}
      title="Вы предложили обмен"
      description="Теперь дождитесь подтверждения. Вам придёт уведомление"
      buttonText="Готово"
      buttonVariant="primary"
      buttonFullWidth
      onButtonClick={() => {
        onConfirm();
        onClose();
      }}
    />
  );
};
