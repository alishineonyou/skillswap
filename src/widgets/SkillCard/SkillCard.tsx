import { useMemo } from 'react';

import { useAppSelector } from '@/app/store/hooks';
import type { EntityId } from '@/entities/base';
import type { TagVariant } from '@/shared/ui/Tag';
import { Button, Headline, Tag, UserInfo } from '@/shared/ui';
import { selectSkillWithDetails, selectUserWantToLearnSkills } from '@/features/skills/selectors';
import { LikeButton } from '@/widgets/SkillCard/components/LikeButton';

import styles from './SkillCard.module.css';

export interface SkillCardProps {
  skillId: EntityId;
  variant?: 'default' | 'compact' | 'featured';
  className?: string;
  onClick?: (skillId: EntityId) => void;
}

const MAX_VISIBLE_WANT_TO_LEARN = 3;

const categoryToTagVariant = (categoryId: EntityId | null): TagVariant => {
  if (categoryId === 1) {
    return 'business';
  }
  if (categoryId === 2) {
    return 'art';
  }
  if (categoryId === 3) {
    return 'language';
  }
  if (categoryId === 4) {
    return 'education';
  }
  if (categoryId === 5) {
    return 'health';
  }
  if (categoryId === 6) {
    return 'home';
  }
  return 'default';
};

export const SkillCard = ({
  skillId,
  variant = 'default',
  className = '',
  onClick,
}: SkillCardProps) => {
  const skillSelector = useMemo(() => selectSkillWithDetails(skillId), [skillId]);
  const skill = useAppSelector(skillSelector);

  const wantToLearnSelector = useMemo(
    () => selectUserWantToLearnSkills(skill?.userId ?? -1),
    [skill?.userId]
  );
  const wantToLearnSkills = useAppSelector(wantToLearnSelector);
  const cityName = useAppSelector((state) => {
    if (!skill?.user) return null;
    const city = state.cities.items.find((c) => c.id === skill!.user!.cityId);
    return city?.name ?? null;
  });

  if (!skill || !skill.user) {
    return null;
  }

  const visibleSkills = wantToLearnSkills.slice(0, MAX_VISIBLE_WANT_TO_LEARN);
  const overflowCount = wantToLearnSkills.length - MAX_VISIBLE_WANT_TO_LEARN;

  const rootClassName = [styles.card, styles[`variant_${variant}`], className]
    .filter(Boolean)
    .join(' ');

  const handleOpenDetails = () => {
    onClick?.(skillId);
  };

  return (
    <article className={rootClassName}>
      <div className={styles.like}>
        <LikeButton
          skillId={skillId}
          count={skill.likes.length}
          size={variant === 'compact' ? 'sm' : 'md'}
        />
      </div>

      <UserInfo
        userId={skill.userId}
        size={variant === 'compact' ? 'sm' : 'md'}
        orientation="horizontal"
        cityName={cityName}
        className={styles.userInfo}
      />

      <div className={styles.skillsSections}>
        <div className={styles.section}>
          <Headline level={4} className={styles.sectionTitle}>
            Может научить:
          </Headline>
          <div className={styles.tags}>
            <Tag variant={categoryToTagVariant(skill.category?.id ?? null)}>
              {skill.subcategory?.name ?? skill.name}
            </Tag>
          </div>
        </div>

        <div className={styles.section}>
          <Headline level={4} className={styles.sectionTitle}>
            Хочет научиться:
          </Headline>
          <div className={styles.tags}>
            {visibleSkills.map((item) => (
              <Tag key={item.id} variant={categoryToTagVariant(item.categoryId)}>
                {item.name}
              </Tag>
            ))}
            {overflowCount > 0 && <Tag overflow={overflowCount}>+{overflowCount}</Tag>}
          </div>
        </div>
      </div>

      <Button type="button" variant="primary" size="medium" fullWidth onClick={handleOpenDetails}>
        Подробнее
      </Button>
    </article>
  );
};
