import { useId, useMemo, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import type { EntityId } from '@/entities/base';
import { selectSkillLikes } from '@/features/skills/selectors';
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
  const gradientId = useId();
  const [isAnimating, setIsAnimating] = useState(false);
  const currentUserId = useAppSelector((state) => state.users.items[0]?.id ?? null);

  const likesSelector = useMemo(() => selectSkillLikes(skillId), [skillId]);
  const likes = useAppSelector(likesSelector);
  const isLiked = currentUserId !== null ? likes.includes(currentUserId) : false;
  const displayCount = likes.length > 0 || count === 0 ? likes.length : count;

  const handleToggle = () => {
    if (currentUserId === null) {
      return;
    }

    setIsAnimating(true);
    window.setTimeout(() => setIsAnimating(false), 220);

    const nextIsLiked = !isLiked;
    dispatch(toggleSkillLike({ skillId, userId: currentUserId }));
    onToggle?.(skillId, nextIsLiked);
  };

  const className = [
    styles.root,
    styles[`size_${size}`],
    isLiked ? styles.liked : '',
    isFavorite ? styles.favorite : '',
    isAnimating ? styles.animate : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={className}
      onClick={handleToggle}
      aria-label={`${isLiked ? 'Убрать лайк' : 'Поставить лайк'} (${displayCount})`}
      aria-pressed={isLiked}
      disabled={currentUserId === null}
    >
      <svg className={styles.icon} viewBox="0 0 20 18" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} gradientTransform="rotate(315)">
            <stop offset="0%" stopColor="#EA8FB0" />
            <stop offset="100%" stopColor="#FC0500" />
          </linearGradient>
        </defs>
        <path
          className={styles.iconFill}
          fill={`url(#${gradientId})`}
          d="M10 17.9535C9.71163 17.9535 9.43256 17.9163 9.2 17.8326C5.64651 16.614 0 12.2884 0 5.89767C0 2.64186 2.63256 0 5.86977 0C7.44186 0 8.91163 0.613954 10 1.71163C11.0884 0.613954 12.5581 0 14.1302 0C17.3674 0 20 2.65116 20 5.89767C20 12.2977 14.3535 16.614 10.8 17.8326C10.5674 17.9163 10.2884 17.9535 10 17.9535Z"
        />
        <path
          className={styles.iconOutline}
          d="M10 17.9535C9.71163 17.9535 9.43256 17.9163 9.2 17.8326C5.64651 16.614 0 12.2884 0 5.89767C0 2.64186 2.63256 0 5.86977 0C7.44186 0 8.91163 0.613954 10 1.71163C11.0884 0.613954 12.5581 0 14.1302 0C17.3674 0 20 2.65116 20 5.89767C20 12.2977 14.3535 16.614 10.8 17.8326C10.5674 17.9163 10.2884 17.9535 10 17.9535ZM5.86977 1.39535C3.40465 1.39535 1.39535 3.41395 1.39535 5.89767C1.39535 12.2512 7.50698 15.786 9.65581 16.5209C9.82326 16.5767 10.186 16.5767 10.3535 16.5209C12.493 15.786 18.614 12.2605 18.614 5.89767C18.614 3.41395 16.6047 1.39535 14.1395 1.39535C12.7256 1.39535 11.414 2.05581 10.5674 3.2C10.307 3.55349 9.71163 3.55349 9.45116 3.2C8.58605 2.04651 7.28372 1.39535 5.86977 1.39535Z"
        />
        <path
          className={styles.iconOutlineActive}
          fill={`url(#${gradientId})`}
          d="M10 17.9535C9.71163 17.9535 9.43256 17.9163 9.2 17.8326C5.64651 16.614 0 12.2884 0 5.89767C0 2.64186 2.63256 0 5.86977 0C7.44186 0 8.91163 0.613954 10 1.71163C11.0884 0.613954 12.5581 0 14.1302 0C17.3674 0 20 2.65116 20 5.89767C20 12.2977 14.3535 16.614 10.8 17.8326C10.5674 17.9163 10.2884 17.9535 10 17.9535ZM5.86977 1.39535C3.40465 1.39535 1.39535 3.41395 1.39535 5.89767C1.39535 12.2512 7.50698 15.786 9.65581 16.5209C9.82326 16.5767 10.186 16.5767 10.3535 16.5209C12.493 15.786 18.614 12.2605 18.614 5.89767C18.614 3.41395 16.6047 1.39535 14.1395 1.39535C12.7256 1.39535 11.414 2.05581 10.5674 3.2C10.307 3.55349 9.71163 3.55349 9.45116 3.2C8.58605 2.04651 7.28372 1.39535 5.86977 1.39535Z"
        />
      </svg>
    </button>
  );
};
