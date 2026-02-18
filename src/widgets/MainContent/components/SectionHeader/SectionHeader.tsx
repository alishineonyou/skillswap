import { Button, Headline } from '@/shared/ui';
import { useAppSelector } from '@/app/store/hooks';
import { selectHasAnyFilters } from '@/features/filters/selectors';
import chevronRightIcon from '@/assets/chevron-right.svg';
import chevronLeftIcon from '@/assets/chevron-left.svg';
import sortIcon from '@/assets/sort.svg';
import styles from './SectionHeader.module.css';
import { selectDistinctFilteredUsersForExport } from '@/features/users/selectors.ts';

export interface SectionHeaderProps {
  title: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  actionLabel?: string;
  onActionClick?: () => void;
  showAction?: boolean;
  appearance?: 'default' | 'filtered';
  className?: string;
  isBackMode?: boolean;
  onBackClick?: () => void;
}

export const SectionHeader = ({
  title,
  level = 2,
  actionLabel,
  onActionClick,
  showAction = false,
  appearance = 'default',
  className,
  isBackMode = false,
  onBackClick,
}: SectionHeaderProps) => {
  const hasFilters = useAppSelector(selectHasAnyFilters);
  const filteredCount = useAppSelector(selectDistinctFilteredUsersForExport);

  const displayTitle = hasFilters
    ? `Подходящие предложения: ${filteredCount.length}`
    : title;
  const effectiveAppearance = hasFilters ? 'filtered' : appearance;

  // В режиме "назад" показываем левую иконку и меняем текст
  const buttonLabel = isBackMode ? 'На главную' : actionLabel;
  const buttonIcon = isBackMode ? (
    <img src={chevronLeftIcon} alt="" className={styles.actionIcon} aria-hidden="true" />
  ) : effectiveAppearance === 'filtered' ? (
    <img src={sortIcon} alt="" className={styles.actionIcon} aria-hidden="true" />
  ) : undefined;

  const buttonEndIcon = !isBackMode && effectiveAppearance === 'default' ? (
    <img
      src={chevronRightIcon}
      alt=""
      className={styles.actionChevron}
      aria-hidden="true"
    />
  ) : undefined;

  const handleClick = isBackMode ? onBackClick : onActionClick;
  const showButton = (isBackMode || (showAction && actionLabel && onActionClick)) && buttonLabel;

  const buttonClassName = isBackMode
    ? `${styles.actionButton} ${styles.actionButtonBack}` 
    : effectiveAppearance === 'filtered'
      ? `${styles.actionButton} ${styles.actionButtonFiltered}`
      : styles.actionButton;

  return (
    <header className={styles.root}>
      <div className={`${styles.inner} ${className ?? ''}`.trim()}>
        <Headline level={level} className={styles.title}>
          {displayTitle}
        </Headline>
        
        {showButton && (
          <Button
            variant="secondary"
            size="medium"
            className={buttonClassName}
            onClick={handleClick}
            startIcon={buttonIcon}
            endIcon={buttonEndIcon}
          >
            {buttonLabel}
          </Button>
        )}
      </div>
    </header>
  );
};