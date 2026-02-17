import { useMemo } from 'react';

import { useAppSelector } from '@/app/store/hooks';
import type { EntityId } from '@/entities/base';
import { selectUserWithDetails } from '@/features/users/selectors';

import styles from './UserInfo.module.css';

export interface UserInfoProps {
  userId: EntityId;
  size?: 'sm' | 'md' | 'lg';
  showCity?: boolean;
  showAge?: boolean;
  orientation?: 'horizontal' | 'vertical';
  nameClassName?: string;
  className?: string;
}

const getAge = (dateOfBirth: string): number | null => {
  const birthDate = new Date(dateOfBirth);
  if (Number.isNaN(birthDate.getTime())) {
    return null;
  }

  const now = new Date();
  let age = now.getFullYear() - birthDate.getFullYear();
  const monthDiff = now.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  return age >= 0 ? age : null;
};

const formatAge = (age: number): string => {
  const mod10 = age % 10;
  const mod100 = age % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${age} год`;
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${age} года`;
  }

  return `${age} лет`;
};

export const UserInfo = ({
  userId,
  size = 'md',
  showCity = true,
  showAge = true,
  orientation = 'horizontal',
  nameClassName,
  className = '',
}: UserInfoProps) => {
  const selector = useMemo(() => selectUserWithDetails(userId), [userId]);
  const user = useAppSelector(selector);
  const cityName = useAppSelector((state) => {
    const city = state.cities.items.find((c) => c.id === user?.cityId);
    return city?.name ?? null;
  });

  if (!user) {
    return null;
  }

  const age = getAge(user.dateOfBirth);
  const metadata: string[] = [];

  if (showCity && cityName) {
    metadata.push(cityName);
  }

  if (showAge && age !== null) {
    metadata.push(formatAge(age));
  }

  const rootClassName = [
    styles.root,
    styles[`size_${size}`],
    styles[`orientation_${orientation}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClassName}>
      <img className={styles.avatar} src={user.avatarUrl} alt={`Аватар ${user.name}`} />
      <div className={styles.content}>
        <p className={[styles.name, nameClassName].filter(Boolean).join(' ')}>{user.name}</p>
        {metadata.length > 0 && <p className={styles.meta}>{metadata.join(', ')}</p>}
      </div>
    </div>
  );
};
