import { useMemo } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import type { EntityId } from '@/entities/base';
import {
  selectIsSkillLikedByCurrentUser,
  selectSkillLikesCount,
} from '@/features/skills/selectors';
import { toggleSkillLike } from '@/features/skills/slice';

import styles from './LikeButton.module.css';

export interface LikeButtonProps {
  /** ID навыка */
  skillId: EntityId;

  /** Количество лайков */
  count: number;

  /** Закладка/избранное? */
  isFavorite?: boolean;

  /** Размер */
  size?: 'sm' | 'md';

  /** Обработчик клика */
  onToggle?: (skillId: EntityId, isLiked: boolean) => void;
}

export const LikeButton = ({
  skillId,
  count,
  isFavorite = false,
  size = 'md',
  onToggle,
}: LikeButtonProps) => {
  const dispatch = useAppDispatch();
  const currentUserId = useAppSelector((state) => state.users.items[0]?.id ?? null);

  const likesCountSelector = useMemo(() => selectSkillLikesCount(skillId), [skillId]);
  const likesCountFromStore = useAppSelector(likesCountSelector);

  const isLikedSelector = useMemo(
    () => selectIsSkillLikedByCurrentUser(skillId, currentUserId ?? -1),
    [skillId, currentUserId]
  );
  const isLiked = useAppSelector(isLikedSelector);

  const handleToggle = () => {
    if (currentUserId === null) {
      return;
    }

    const nextIsLiked = !isLiked;
    dispatch(toggleSkillLike({ skillId, userId: currentUserId }));
    onToggle?.(skillId, nextIsLiked);
  };

  const className = [
    styles.root,
    styles[`size_${size}`],
    isLiked ? styles.liked : '',
    isFavorite ? styles.favorite : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={className}
      onClick={handleToggle}
      aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
      aria-pressed={isLiked}
      disabled={currentUserId === null}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21 10.45 19.6C4.95 14.64 1.33 11.38 1.33 7.39 1.33 4.14 3.88 1.6 7.13 1.6c1.84 0 3.6.85 4.87 2.17A6.64 6.64 0 0 1 16.87 1.6c3.25 0 5.8 2.54 5.8 5.79 0 3.99-3.62 7.25-9.12 12.21L12 21Z" />
      </svg>
      <span className={styles.count}>{likesCountFromStore ?? count}</span>
    </button>
  );
};
