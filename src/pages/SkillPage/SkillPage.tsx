import { useMemo, useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import type { EntityId } from '@/entities/base';
import { useAppSelector } from '@/app/store/hooks';

import { selectSkillWithDetails, selectSimilarSkills } from '@/features/skills/selectors';
import { selectIsAuthenticated } from '@/features/users/selectors';

import { UserSidebar } from './components/UserSidebar';
import { SkillInfo } from './components/SkillInfo';
import { SimilarSkills } from './components/SimilarSkills';
import { ExchangeModal } from './components/ExchangeModal';

import styles from './SkillPage.module.css';

export const SkillPage = () => {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []); 

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const skillId: EntityId | null = useMemo(() => {
    const num = Number(id);
    return id && !Number.isNaN(num) ? (num as EntityId) : null;
  }, [id]);

  // 
  const skillSelector = useMemo(
    () => (skillId ? selectSkillWithDetails(skillId) : null),
    [skillId]
  );

  const similarSelector = useMemo(
  () => (skillId ? selectSimilarSkills(skillId) : null),  // без limit
  [skillId]
);
  // 
  const skill = useAppSelector(skillSelector ?? (() => null));
  const similarSkills = useAppSelector(similarSelector ?? (() => []));

  if (skillId == null) {
    return <div>Некорректный id</div>;
  }

  if (!skill) {
    return <div>Навык не найден</div>;
  }

  const handleExchange = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location.pathname } });
      return;
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleConfirm = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <aside className={styles.sidebar}>
          <UserSidebar skillId={skillId} />
        </aside>

        <main className={styles.main}>
          <SkillInfo skillId={skillId} onExchangeClick={handleExchange} />
        </main>
      </section>

      <section className={styles.similar}>
        <SimilarSkills skills={similarSkills} />
      </section>

      <ExchangeModal isOpen={isModalOpen} onClose={handleCloseModal} onConfirm={handleConfirm} />
    </div>
  );
};