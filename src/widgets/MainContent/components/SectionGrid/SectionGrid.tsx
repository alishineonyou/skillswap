import type { EntityId } from '@/entities/base';
import { SkillCard } from '@/widgets/SkillCard';
import styles from './SectionGrid.module.css';
import { useInfiniteScroll, INITIAL_VISIBLE_ITEMS } from '@/shared/hooks/useInfiniteScroll';

export interface SectionGridProps {
  skillIds: EntityId[];
  limit?: number;
  variant?: 'preview' | 'full';
  className?: string;
  infiniteScroll?: boolean;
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
  if (infiniteScroll) {
    const { displayedItems, hasMore, isLoading, lastElementRef, containerRef } = useInfiniteScroll({
      items: skillIds,
      initialLimit: INITIAL_VISIBLE_ITEMS,
      step,
    });

    return (
      <div ref={containerRef} className={`${styles.root} ${className ?? ''}`.trim()}>
        {displayedItems.map((skillId) => (
          <SkillCard key={skillId} skillId={skillId} />
        ))}
        {hasMore && (
          <div ref={lastElementRef} className={styles.trigger}>
            {isLoading && (
              <div className={styles.loader}>
                <span>Загрузка...</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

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
  return (
    <div className={`${styles.root} ${className ?? ''}`.trim()}>
      {skillIds.map((skillId) => (
        <SkillCard key={skillId} skillId={skillId} />
      ))}
    </div>
  );
};
