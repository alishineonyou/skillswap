import { useMemo } from 'react';

import { useAppSelector } from '@/app/store/hooks';
import type { EntityId } from '@/entities/base';
import type { TagVariant } from '@/shared/ui/Tag';
import { Tag, UserInfo } from '@/shared/ui';
import { selectSkillWithDetails, selectUserWantToLearnSkills } from '@/features/skills/selectors';

import styles from './SkillInfo.module.css';

const categoryToTagVariant = (categoryId: EntityId | null): TagVariant => {
  if (categoryId === 1) return 'business';
  if (categoryId === 2) return 'art';
  if (categoryId === 3) return 'language';
  if (categoryId === 4) return 'education';
  if (categoryId === 5) return 'health';
  if (categoryId === 6) return 'home';
  return 'default';
};

export interface SkillInfoProps {
  skillId: EntityId;
  className?: string;
}

export const SkillInfo = ({ skillId, className }: SkillInfoProps) => {
  const skillSelector = useMemo(() => selectSkillWithDetails(skillId), [skillId]);
  const data = useAppSelector(skillSelector);

  const wantToLearnSelector = useMemo(
    () => selectUserWantToLearnSkills(data?.userId ?? -1),
    [data?.userId]
  );
  const wantToLearnSkills = useAppSelector(wantToLearnSelector);
  const cities = useAppSelector((state) => state.cities.items);
  const cityName = useMemo(() => {
    const cityId = data?.user?.cityId;
    if (cityId == null) return null;
    const city = cities.find((c) => c.id === cityId);
    return city?.name ?? null;
  }, [cities, data?.user?.cityId]);

  if (!data || !data.user) {
    return null;
  }

  const rootClassName = [styles.root, className].filter(Boolean).join(' ');

  return (
    <aside className={rootClassName}>
      <UserInfo
        userId={data.user.id}
        size="md"
        showCity
        showAge
        orientation="horizontal"
        cityName={cityName}
        nameClassName={styles.name}
        className={styles.userInfo}
      />
      {data.user.about && (
        <p className={styles.about}>{data.user.about}</p>
      )}
      <div className={styles.categories}>
        <section className={styles.section}>
          <h4 className={styles.categoryTitle}>Может научить</h4>
          <div className={styles.tags}>
            <Tag variant={categoryToTagVariant(data.category?.id ?? null)}>
              {data.subcategory?.name ?? data.name}
            </Tag>
          </div>
        </section>
        {wantToLearnSkills.length > 0 && (
          <section className={styles.section}>
            <h4 className={styles.categoryTitle}>Хочет научиться</h4>
            <div className={styles.tags}>
              {wantToLearnSkills.map((sub) => (
                <Tag
                  key={sub.id}
                  variant={categoryToTagVariant(sub.categoryId)}
                >
                  {sub.name}
                </Tag>
              ))}
            </div>
          </section>
        )}
      </div>
    </aside>
  );
};
