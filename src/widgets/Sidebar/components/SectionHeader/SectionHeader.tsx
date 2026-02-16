import { Button, Headline } from '@/shared/ui';
import chevronRightIcon from '@/assets/chevron-right.svg';
import sortIcon from '@/assets/sort.svg';
import styles from './SectionHeader.module.css';

export interface SectionHeaderProps {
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
  const showButton = showAction && actionLabel && onActionClick;
  const buttonClassName =
    appearance === 'filtered'
      ? `${styles.actionButton} ${styles.actionButtonFiltered}`
      : styles.actionButton;

  return (
    <header className={`${styles.root} ${className ?? ''}`.trim()}>
      <div className={styles.inner}>
        <Headline level={level} className={styles.title}>
          {title}
        </Headline>
        {showButton && (
          <Button
            variant="secondary"
            size="medium"
            className={buttonClassName}
            onClick={onActionClick}
            startIcon={
              appearance === 'filtered' ? (
                <img
                  src={sortIcon}
                  alt=""
                  className={styles.actionIcon}
                  aria-hidden="true"
                />
              ) : undefined
            }
            endIcon={
              appearance === 'default' ? (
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
