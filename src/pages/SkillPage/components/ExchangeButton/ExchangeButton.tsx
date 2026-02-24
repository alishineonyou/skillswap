import { useAppSelector } from '@/app/store/hooks';
import { useAuth } from '@/features/auth';
import { selectAllExchangeRequests } from '@/features/exchangeRequests/selectors';
import { selectSkillById } from '@/features/skills/selectors';

import { Button } from '@/shared/ui/Button';
import ClockIcon from '@/assets/clock.svg';

import styles from './ExchangeButton.module.css';

type Props = {
  skillId: number;
  onClick: () => void;
  onIncomingClick?: () => void;
};

export const ExchangeButton = ({ skillId, onClick, onIncomingClick }: Props) => {
  const { user: authUser } = useAuth();
  const currentUserId = authUser?.id ?? null;

  const skill = useAppSelector(selectSkillById(skillId));
  const ownerId = skill?.userId ?? null;

  const allRequests = useAppSelector(selectAllExchangeRequests);
  
  console.log('ExchangeButton - allRequests:', allRequests);
  console.log('ExchangeButton - currentUserId:', currentUserId);
  console.log('ExchangeButton - skillId:', skillId);
  console.log('ExchangeButton - ownerId:', ownerId);
  
  // Исходящая заявка от текущего пользователя на этот навык
  const outgoingRequest = allRequests.find(
    req => req.fromUserId === currentUserId && req.skillId === skillId && req.status === 'pending'
  );

  // Входящая заявка для текущего пользователя на этот навык
  const incomingRequest = allRequests.find(
    req => req.toUserId === currentUserId && req.skillId === skillId && req.status === 'pending'
  );

  // Проверяем, есть ли заявка от владельца этого навыка на любой навык текущего пользователя
  // Это нужно для случая, когда мы смотрим навык Алины, а она предложила обмен на наш навык
  const ownerProposedToMe = ownerId ? allRequests.find(
    req => req.fromUserId === ownerId && req.toUserId === currentUserId && req.status === 'pending'
  ) : null;

  console.log('ExchangeButton - outgoingRequest:', outgoingRequest);
  console.log('ExchangeButton - incomingRequest:', incomingRequest);
  console.log('ExchangeButton - ownerProposedToMe:', ownerProposedToMe);

  const isOwner = currentUserId !== null && ownerId === currentUserId;

  // Владелец навыка
  if (isOwner) {
    console.log('ExchangeButton - isOwner: true');
    
    if (incomingRequest) {
      console.log('ExchangeButton - owner has incoming request');
      return (
        <Button
          variant="secondary"
          size="large"
          fullWidth
          className={`${styles.exchangeButton} ${styles.incoming}`}
          startIcon={<img src={ClockIcon} className={styles.clockIcon} alt="" />}
          onClick={onIncomingClick || onClick}
        >
          Есть предложение обмена
        </Button>
      );
    }

    if (outgoingRequest) {
      console.log('ExchangeButton - owner has outgoing request');
      return (
        <Button
          variant="secondary"
          size="large"
          fullWidth
          disabled
          className={`${styles.exchangeButton} ${styles.requested}`}
          startIcon={<img src={ClockIcon} className={styles.clockIcon} alt="" />}
        >
          Вы предложили обмен
        </Button>
      );
    }

    console.log('ExchangeButton - owner has no requests');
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

  // Обычный пользователь (не владелец)
  console.log('ExchangeButton - not owner');
  
  // Если владелец этого навыка предложил нам обмен (на любой наш навык)
  if (ownerProposedToMe) {
    console.log('ExchangeButton - owner proposed to me');
    return (
      <Button
        variant="secondary"
        size="large"
        fullWidth
        className={`${styles.exchangeButton} ${styles.incoming}`}
        startIcon={<img src={ClockIcon} className={styles.clockIcon} alt="" />}
        onClick={onIncomingClick || onClick}
      >
        Вам предложили обмен
      </Button>
    );
  }

  // Проверяем входящие заявки (кто-то предложил обмен этому пользователю на этот навык)
  if (incomingRequest) {
    console.log('ExchangeButton - user has incoming request');
    return (
      <Button
        variant="secondary"
        size="large"
        fullWidth
        className={`${styles.exchangeButton} ${styles.incoming}`}
        startIcon={<img src={ClockIcon} className={styles.clockIcon} alt="" />}
        onClick={onIncomingClick || onClick}
      >
        Вам предложили обмен
      </Button>
    );
  }

  // Проверяем исходящие заявки (пользователь сам предложил обмен)
  if (outgoingRequest) {
    console.log('ExchangeButton - user has outgoing request');
    return (
      <Button
        variant="secondary"
        size="large"
        fullWidth
        className={`${styles.exchangeButton} ${styles.requested}`}
        startIcon={<img src={ClockIcon} className={styles.clockIcon} alt="" />}
      >
        Обмен предложен
      </Button>
    );
  }

  // Нет заявок
  console.log('ExchangeButton - no requests');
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