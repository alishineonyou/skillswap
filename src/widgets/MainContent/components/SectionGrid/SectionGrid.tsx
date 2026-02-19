import type { EntityId } from '@/entities/base';
import { SkillCard } from '@/widgets/SkillCard';
import styles from './SectionGrid.module.css';

export interface SectionGridProps {
  skillIds: EntityId[];
  limit?: number;
  variant?: 'preview' | 'full';
  className?: string;
}

export const SectionGrid = ({
  skillIds,
  limit,
  variant = 'full',
  className,
}: SectionGridProps) => {

  const idsToRender =
    variant === 'preview' && limit != null
      ? skillIds.slice(0, limit)
      : skillIds;

  return (
    <div className={`${styles.root} ${className ?? ''}`.trim()}>
      {idsToRender.map((skillId) => (
        <SkillCard key={skillId} skillId={skillId} />
      ))}
    </div>
  );
};