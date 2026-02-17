import { Button, Headline } from '@/shared/ui';
import { useAppSelector } from '@/app/store/hooks';
import { selectHasAnyFilters } from '@/features/filters/selectors';
import { selectFilteredSkillsCount } from '@/features/skills/selectors';
import chevronRightIcon from '@/assets/chevron-right.svg';
import sortIcon from '@/assets/sort.svg';
import styles from './SectionHeader.module.css';

export interface SectionHeaderProps {
  /** Заголовок секции (используется, когда фильтры не применены) */
  title: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  actionLabel?: string;
  onActionClick?: () => void;
  /** Показывать ли кнопку */
  showAction?: boolean;
  /** Вариант оформления (при фильтрации) */
  appearance?: 'default' | 'filtered';
  /** Дополнительные CSS классы */
  className?: string;
}

export const SectionHeader = ({
  title,
  level = 2,
  actionLabel,
  onActionClick,
  showAction = false,
  appearance = 'default',
  className,
}: SectionHeaderProps) => {
  const hasFilters = useAppSelector(selectHasAnyFilters);
  const filteredCount = useAppSelector(selectFilteredSkillsCount);

  const displayTitle = hasFilters
    ? `Подходящие предложения: ${filteredCount}`
    : title;
  const effectiveAppearance = hasFilters ? 'filtered' : appearance;

  const showButton = showAction && actionLabel && onActionClick;
  const buttonClassName =
    effectiveAppearance === 'filtered'
      ? `${styles.actionButton} ${styles.actionButtonFiltered}`
      : styles.actionButton;

  return (
    <header className={`${styles.root} ${className ?? ''}`.trim()}>
      <div className={styles.inner}>
        <Headline level={level} className={styles.title}>
          {displayTitle}
        </Headline>
        {showButton && (
          <Button
            variant="secondary"
            size="medium"
            className={buttonClassName}
            onClick={onActionClick}
            startIcon={
              effectiveAppearance === 'filtered' ? (
                <img
                  src={sortIcon}
                  alt=""
                  className={styles.actionIcon}
                  aria-hidden="true"
                />
              ) : undefined
            }
            endIcon={
              effectiveAppearance === 'default' ? (
                <img
                  src={chevronRightIcon}
                  alt=""
                  className={styles.actionChevron}
                  aria-hidden="true"
                />
              ) : undefined
            }
          >
            {actionLabel}
          </Button>
        )}
      </div>
    </header>
  );
};
