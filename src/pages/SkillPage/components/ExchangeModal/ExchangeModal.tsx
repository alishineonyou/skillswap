import { Modal } from '@/shared/ui/Modal/Modal';
import NotificationIcon from '@/assets/notification.svg';
import { useAppDispatch } from '@/app/store/hooks';

import { createExchangeRequest } from '@/features/exchangeRequests/slice';
import styles from './ExchangeModal.module.css';

export type ExchangeModalProps = {
  isOpen: boolean;
  onClose: () => void;

  skillId: number;
  fromUserId: number;
  toUserId: number;
};

export const ExchangeModal = ({
  isOpen,
  onClose,
  skillId,
  fromUserId,
  toUserId,
}: ExchangeModalProps) => {
  const dispatch = useAppDispatch();

  const handleConfirm = () => {
    dispatch(
      createExchangeRequest({
        skillId,
        fromUserId,
        toUserId,
        status: 'pending',
      })
    );

    onClose();
  };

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
      onButtonClick={handleConfirm}
    />
  );
};
