import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '@/shared/ui/Modal';
import DoneIcon from '@/assets/Done.svg';
import styles from './SuccessModal.module.css';

export interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** id навыка для редиректа на /skill/:id */
  skillId: number;
}

export const SuccessModal = ({
  isOpen,
  onClose,
  skillId,
}: SuccessModalProps) => {
  const navigate = useNavigate();

  const handleDone = useCallback(() => {
    onClose();
    navigate(`/skill/${skillId}`);
  }, [onClose, navigate, skillId]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      icon={
        <img src={DoneIcon} alt="" className={styles.icon} aria-hidden />
      }
      title="Ваше предложение создано"
      description="Теперь вы можете предложить обмен"
      buttonText="Готово"
      onButtonClick={handleDone}
      closeOnEscape
      closeOnOverlayClick
      className={styles.modal}
    />
  );
};
