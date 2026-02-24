import { useAppSelector } from '@/app/store/hooks';
import { useAuth } from '@/features/auth';
import { selectExchangeRequestBySkill } from '@/features/exchangeRequests/selectors';
import { selectSkillById } from '@/features/skills/selectors';

import { Button } from '@/shared/ui/Button';
import ClockIcon from '@/assets/clock.svg';

import styles from './ExchangeButton.module.css';

type Props = {
  skillId: number;
  onClick: () => void;
};

export const ExchangeButton = ({ skillId, onClick }: Props) => {
  const { user: authUser } = useAuth();
  const currentUserId = authUser?.id ?? null;

  const skill = useAppSelector(selectSkillById(skillId));
  const ownerId = skill?.userId ?? null;

  // Нельзя предложить обмен самому себе
  const isOwnSkill = currentUserId !== null && ownerId === currentUserId;

  const hasRequest = useAppSelector(
    selectExchangeRequestBySkill(currentUserId, skillId)
  );

  const isRequested = Boolean(hasRequest);

  if (isOwnSkill) {
    return (
      <Button
        variant="secondary"
        size="large"
        fullWidth
        disabled
        className={styles.exchangeButton}
      >
        Это ваш навык
      </Button>
    );
  }

  if (isRequested) {
    return (
      <Button
        variant="secondary"
        size="large"
        fullWidth
        disabled
        className={`${styles.exchangeButton} ${styles.requested}`}
        startIcon={<img src={ClockIcon} className={styles.clockIcon} alt="" />}
      >
        Обмен предложен
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      size="large"
      fullWidth
      className={styles.exchangeButton}
      onClick={onClick}
    >
      Предложить обмен
    </Button>
  );
};
