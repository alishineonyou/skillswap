import { useMemo, useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import type { EntityId } from '@/entities/base';
import { useAppSelector } from '@/app/store/hooks';

import { selectSkillWithDetails, selectSimilarSkills } from '@/features/skills/selectors';
import { useAuth } from '@/features/auth';

import { UserSidebar } from './components/UserSidebar';
import { SkillInfo } from './components/SkillInfo';
import { SimilarSkills } from './components/SimilarSkills';
import { ExchangeModal } from './components/ExchangeModal';

import styles from './SkillPage.module.css';

export const SkillPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const { user: authUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const skillId: EntityId | null = useMemo(() => {
    const num = Number(id);
    return id && !Number.isNaN(num) ? (num as EntityId) : null;
  }, [id]);

  const skillSelector = useMemo(
    () => (skillId ? selectSkillWithDetails(skillId) : null),
    [skillId]
  );
  const similarSelector = useMemo(
    () => (skillId ? selectSimilarSkills(skillId) : null),
    [skillId]
  );

  const skill = useAppSelector(skillSelector ?? (() => null));
  const similarSkills = useAppSelector(similarSelector ?? (() => []));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (skillId == null) return <div>Некорректный id</div>;
  if (!skill) return <div>Навык не найден</div>;

  const handleExchangeClick = () => {
    if (!authUser) {
      
      navigate('/login', { state: { from: location.pathname } });
      return;
    }

    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <aside className={styles.sidebar}>
          <UserSidebar skillId={skillId} />
        </aside>

        <main className={styles.main}>
          <SkillInfo skillId={skillId} onExchangeClick={handleExchangeClick} />
        </main>
      </section>

      <section className={styles.similar}>
        <SimilarSkills skills={similarSkills} />
      </section>

      {authUser && (
        <ExchangeModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          skillId={skillId}
          fromUserId={authUser.id}
          toUserId={skill.userId}
        />
      )}
    </div>
  );
};
