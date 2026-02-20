import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import type { EntityId } from '@/entities/base';
import { useAppSelector } from '@/app/store/hooks';
import { selectSimilarSkills } from '@/features/skills/selectors';
import { SkillCard } from '@/widgets/SkillCard';

import styles from './SimilarSkills.module.css';

export interface SimilarSkillsProps {
  skillId: EntityId;
  limit?: number;
}

const VISIBLE_COUNT = 4;

const VectorRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.navIcon}>
    <path d="M0.459889 10.6667C0.342994 10.6667 0.2261 10.6236 0.133814 10.5313C-0.0446047 10.3529 -0.0446047 10.0576 0.133814 9.87916L4.14516 5.86782C4.44047 5.57251 4.44047 5.09262 4.14516 4.79731L0.133814 0.785965C-0.0446047 0.607546 -0.0446047 0.312233 0.133814 0.133814C0.312233 -0.0446047 0.607546 -0.0446047 0.785965 0.133814L4.79731 4.14516C5.11108 4.45893 5.2895 4.88344 5.2895 5.33256C5.2895 5.78169 5.11723 6.2062 4.79731 6.51997L0.785965 10.5313C0.693679 10.6174 0.576784 10.6667 0.459889 10.6667Z" fill="currentColor" />
  </svg>
);

const VectorLeft = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.navIcon}>
    <g transform="rotate(180 3 5.5)">
      <path d="M0.459889 10.6667C0.342994 10.6667 0.2261 10.6236 0.133814 10.5313C-0.0446047 10.3529 -0.0446047 10.0576 0.133814 9.87916L4.14516 5.86782C4.44047 5.57251 4.44047 5.09262 4.14516 4.79731L0.133814 0.785965C-0.0446047 0.607546 -0.0446047 0.312233 0.133814 0.133814C0.312233 -0.0446047 0.607546 -0.0446047 0.785965 0.133814L4.79731 4.14516C5.11108 4.45893 5.2895 4.88344 5.2895 5.33256C5.2895 5.78169 5.11723 6.2062 4.79731 6.51997L0.785965 10.5313C0.693679 10.6174 0.576784 10.6667 0.459889 10.6667Z" fill="currentColor" />
    </g>
  </svg>
);

export const SimilarSkills = ({ skillId, limit }: SimilarSkillsProps) => {
  const navigate = useNavigate();

  const selector = useMemo(() => selectSimilarSkills(skillId, limit ?? 4), [skillId, limit]);
  const items = useAppSelector(selector);

  const maxOffset = Math.max(0, items.length - VISIBLE_COUNT);
  const [offset, setOffset] = useState(0);

  if (items.length === 0) {
    return null;
  }

  const handleCardClick = (clickedSkillId: EntityId) => {
    navigate(`/skill/${clickedSkillId}`);
  };

  const showLeftButton = offset > 0;
  const showRightButton = offset < maxOffset;

  return (
    <section className={styles.root}>
      <h2 className={styles.title}>Похожие предложения</h2>
      <div className={styles.gridWrapper}>
        <button
          type="button"
          className={`${styles.navButton} ${styles.navButtonLeft} ${!showLeftButton ? styles.navButtonHidden : ''}`}
          aria-label="Предыдущие"
          aria-hidden={!showLeftButton}
          onClick={() => setOffset((o) => o - 1)}
        >
          <VectorLeft />
        </button>
        <div className={styles.gridViewport}>
          <div className={styles.gridTrack} style={{ transform: `translateX(-${offset * 21.75}rem)` }}>
            {items.map((skill) => (
              <div key={skill.id} className={styles.gridCell}>
                <SkillCard skillId={skill.id} onClick={handleCardClick} />
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className={`${styles.navButton} ${styles.navButtonRight} ${!showRightButton ? styles.navButtonHidden : ''}`}
          aria-label="Следующие"
          aria-hidden={!showRightButton}
          onClick={() => setOffset((o) => o + 1)}
        >
          <VectorRight />
        </button>
      </div>
    </section>
  );
};