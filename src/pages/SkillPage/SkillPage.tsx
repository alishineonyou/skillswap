import { useMemo, useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import type { EntityId } from '@/entities/base';
import { useAppSelector } from '@/app/store/hooks';

import { selectSkillWithDetails, selectSimilarSkills } from '@/features/skills/selectors';
import { useAuth } from '@/features/auth';
import { selectAllExchangeRequests } from '@/features/exchangeRequests/selectors';
import { selectUserById } from '@/features/users/slice';
import { selectSkillsByUserId } from '@/features/skills/selectors'; 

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
  const [modalMode, setModalMode] = useState<'create' | 'incoming'>('create');
  const [offeredSkillId, setOfferedSkillId] = useState<number | undefined>();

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

  // Получаем данные пользователей для уведомлений
  const fromUser = useAppSelector((state) => 
    authUser ? selectUserById(state, authUser.id) : null
  );
  
  const toUser = useAppSelector((state) => 
    skill?.userId ? selectUserById(state, skill.userId) : null
  );

  // Получаем первый навык отправителя (для proposerSkillId)
  const proposerSkills = useAppSelector((state) => 
    authUser ? selectSkillsByUserId(state, authUser.id) : []
  );
  const proposerSkillId = proposerSkills[0]?.id;

  // Все заявки
  const allRequests = useAppSelector(selectAllExchangeRequests);
  
  console.log('SkillPage - allRequests:', allRequests);
  console.log('SkillPage - authUser:', authUser);
  console.log('SkillPage - skillId:', skillId);
  console.log('SkillPage - skill owner:', skill?.userId);
  console.log('SkillPage - proposerSkillId:', proposerSkillId);

  // Проверяем, есть ли входящая заявка для текущего пользователя на этот навык
  const incomingRequest = authUser && skillId ? allRequests.find(
    req => req.toUserId === authUser.id && req.skillId === skillId && req.status === 'pending'
  ) : null;

  // Находим навык пользователя, который предложил обмен
  const proposerSkill = useMemo(() => {
    if (!incomingRequest) return null;
    // Здесь нужно получить навык пользователя fromUserId
    // Пока просто вернем первый попавшийся навык этого пользователя
    return incomingRequest.fromUserId;
  }, [incomingRequest]);

  console.log('SkillPage - incomingRequest:', incomingRequest);
  console.log('SkillPage - proposerSkill:', proposerSkill);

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

    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleIncomingClick = () => {
    if (!authUser || !incomingRequest) return;
    
    // Для входящей заявки передаем ID навыка, который предложили
    setOfferedSkillId(incomingRequest.fromUserId);
    setModalMode('incoming');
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
          <SkillInfo 
            skillId={skillId} 
            onExchangeClick={handleExchangeClick}
            onIncomingClick={incomingRequest ? handleIncomingClick : undefined}
          />
        </main>
      </section>

      <section className={styles.similar}>
        <SimilarSkills skills={similarSkills} />
      </section>

      {authUser && skill && (
        <ExchangeModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          skillId={skillId}
          fromUserId={authUser.id}
          toUserId={skill.userId}
          mode={modalMode}
          offeredSkillId={offeredSkillId}
          fromUserName={fromUser?.name}
          toUserName={toUser?.name}
          skillName={skill.name}
          proposerSkillId={proposerSkillId}
        />
      )}
    </div>
  );
};