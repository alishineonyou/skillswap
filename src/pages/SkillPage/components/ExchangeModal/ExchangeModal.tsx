import { useNavigate } from 'react-router-dom';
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
  /** Режим модалки: 'create' - создание новой заявки, 'incoming' - просмотр входящей */
  mode?: 'create' | 'incoming';
  /** ID навыка, который предложили (для режима incoming) */
  offeredSkillId?: number;
};

export const ExchangeModal = ({
  isOpen,
  onClose,
  skillId,
  fromUserId,
  toUserId,
  mode = 'create',
  offeredSkillId,
}: ExchangeModalProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleConfirm = () => {
    if (mode === 'create') {
      dispatch(
        createExchangeRequest({
          skillId,
          fromUserId,
          toUserId,
          status: 'pending',
        })
      );
      onClose();
    } else if (mode === 'incoming' && offeredSkillId) {
      // В режиме incoming переходим на страницу навыка, который предложили
      // offeredSkillId - это ID пользователя, нужно получить его навык
      // Пока используем ID пользователя как временное решение
      navigate(`/skill/${offeredSkillId}`);
      onClose();
    }
  };

  const getTitle = () => {
    if (mode === 'incoming') {
      return 'Вам предложили обмен';
    }
    return 'Вы предложили обмен';
  };

  const getDescription = () => {
    if (mode === 'incoming') {
      return 'Пользователь хочет обменяться с вами. Нажмите «Перейти», чтобы посмотреть его навык.';
    }
    return 'Теперь дождитесь подтверждения. Вам придёт уведомление';
  };

  const getButtonText = () => {
    if (mode === 'incoming') {
      return 'Перейти';
    }
    return 'Готово';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className={styles.customModal}
      icon={<img src={NotificationIcon} alt="" aria-hidden="true" />}
      title={getTitle()}
      description={getDescription()}
      buttonText={getButtonText()}
      buttonVariant="primary"
      buttonFullWidth
      onButtonClick={handleConfirm}
    />
  );
};