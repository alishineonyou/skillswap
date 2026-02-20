import { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import type { EntityId } from '@/entities/base';
import type { Skill } from '@/entities/skill/types';
import type { RootState } from '@/app/store';
import { useAppSelector } from '@/app/store/hooks';

import { selectSkillWithDetails } from '@/features/skills/selectors';

import { UserSidebar } from './components/UserSidebar/UserSidebar';
import { SkillInfo } from './components/SkillInfo';
import { SimilarSkills } from './components/SimilarSkills';
import { ExchangeModal } from './components/ExchangeModal/ExchangeModal';

import styles from './SkillPage.module.css';

type UsersAuthShape = { currentUser?: unknown };

const SkillPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const isAuthenticated = useAppSelector((state: RootState) =>
    Boolean((state.users as unknown as UsersAuthShape).currentUser)
  );

  // skillId безопасно считаем всегда (без раннего return)
  const skillId: EntityId | null = useMemo(() => {
    const num = Number(id);
    return id && !Number.isNaN(num) ? (num as EntityId) : null;
  }, [id]);

  // Все навыки (для вычисления похожих) — тоже всегда
  const allSkills = useAppSelector((state) => state.skills.items as Skill[]);

  // Селектор текущего навыка — если skillId null, возвращаем "пустой" селектор
  const skillSelector = useMemo(() => {
    if (skillId == null) {
      return () => null;
    }
    return selectSkillWithDetails(skillId);
  }, [skillId]);

  const skill = useAppSelector(skillSelector);

  const similarSkills = useMemo(() => {
    if (!skill) return [];
    return allSkills
      .filter((s) => s.subcategoryId === skill.subcategoryId && s.id !== skill.id)
      .slice(0, 4)
      .map((s) => ({ id: s.id }));
  }, [allSkills, skill]);

  // Теперь ранний return можно делать — хуки уже вызваны
  if (skillId == null) {
    return <div>Некорректный id</div>;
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
        <SimilarSkills skills={similarSkills} limit={4} />
      </section>

      <ExchangeModal isOpen={isModalOpen} onClose={handleCloseModal} onConfirm={handleConfirm} />
    </div>
  );
};

export default SkillPage;