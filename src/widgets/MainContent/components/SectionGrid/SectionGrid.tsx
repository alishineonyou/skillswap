import type { EntityId } from '@/entities/base';
import { SkillCard } from '@/widgets/SkillCard';
import { useInfiniteScroll, INITIAL_VISIBLE_ITEMS } from '@/shared/hooks/useInfiniteScroll';
import styles from './SectionGrid.module.css';

export interface SectionGridProps {
  skillIds: EntityId[];
  limit?: number;
  variant?: 'preview' | 'full';
  className?: string;
  /** Включить бесконечный скролл (только для variant='full') */
  infiniteScroll?: boolean;
  /** Сколько загружать за раз (по умолчанию 21) */
  step?: number;
}

export const SectionGrid = ({
  skillIds,
  limit,
  variant = 'full',
  className,
  infiniteScroll = false,
  step = 21,
}: SectionGridProps) => {
  // 1. Бесконечный скролл (наивысший приоритет)
  if (infiniteScroll) {
    const { displayedItems, hasMore, isLoading, lastElementRef } = useInfiniteScroll({
      items: skillIds,
      initialLimit: INITIAL_VISIBLE_ITEMS,
      step,
    });

    return (
      <div className={`${styles.root} ${className ?? ''}`.trim()}>
        {displayedItems.map((skillId) => (
          <SkillCard key={skillId} skillId={skillId} />
        ))}
        {hasMore && (
          <div ref={lastElementRef} className={styles.trigger}>
            {isLoading && <div className={styles.loader}>Загрузка...</div>}
          </div>
        )}
      </div>
    );
  }

  // 2. Preview режим (для главной страницы)
  if (variant === 'preview') {
    const idsToRender = limit != null ? skillIds.slice(0, limit) : skillIds;
    
    return (
      <div className={`${styles.root} ${className ?? ''}`.trim()}>
        {idsToRender.map((skillId) => (
          <SkillCard key={skillId} skillId={skillId} />
        ))}
      </div>
    );
  }

  // 3. Обычный режим (full)
  return (
    <div className={`${styles.root} ${className ?? ''}`.trim()}>
      {skillIds.map((skillId) => (
        <SkillCard key={skillId} skillId={skillId} />
      ))}
    </div>
  );
};