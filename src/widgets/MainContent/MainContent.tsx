import styles from './MainContent.module.css';
import { useEffect, useState } from 'react';
import { useAppSelector } from '@/app/store/hooks';
import { selectSkillsError, selectSkillsStatus } from '@/features/skills/slice';
import { selectUsersError, selectUsersStatus } from '@/features/users/slice';
import {
  selectFilteredUsers,
  UsersSection,
} from '@/features/users/selectors';
import { SectionGrid } from '@widgets/MainContent/components/SectionGrid';
import { SectionHeader } from '@widgets/MainContent/components/SectionHeader';
import { useSidebarMode } from '@widgets/MainContent/hooks/useSidebarMode';
import { EmptyState } from '@widgets/MainContent/components/EmptyState';
import {
  selectNewSkills,
  selectPopularSkills,
  selectRecommendedSkills,
  selectFilteredSkillIds,
  selectSortedSkillIds,
  SortType
} from '@/features/skills/selectors.ts';

const USERS_SECTION_LIMIT = 3;
const RECOMMENDED_SECTION_LIMIT = 9;

export const MainContent = () => {
  const [selectedSection, setSelectedSection] = useState<UsersSection | null>(null);
  const [sortType, setSortType] = useState<SortType>('default');
  const mode = useSidebarMode();

  const users = useAppSelector((state) => state.users.items);
  const skills = useAppSelector((state) => state.skills.items);
  const filteredSkillIds = useAppSelector(selectFilteredSkillIds);
  const sortedSkillIds = useAppSelector(state => selectSortedSkillIds(state, sortType));
  
  const usersStatus = useAppSelector(selectUsersStatus);
  const usersError = useAppSelector(selectUsersError);
  const skillsStatus = useAppSelector(selectSkillsStatus);
  const skillsError = useAppSelector(selectSkillsError);

  const popularSkills = useAppSelector(selectPopularSkills).map((s) => s.id);
  const newSkills = useAppSelector(selectNewSkills).map((s) => s.id);
  const recommendedSkills = useAppSelector(selectRecommendedSkills).map((s) => s.id);
  
  const sections = [
    {
      key: 'popular' as const,
      title: 'Популярное',
      skillIds: popularSkills,
      variant: 'preview' as const,
      limit: USERS_SECTION_LIMIT,
    },
    {
      key: 'new' as const,
      title: 'Новое',
      skillIds: newSkills,
      variant: 'preview' as const,
      limit: USERS_SECTION_LIMIT,
    },
    {
      key: 'recommended' as const,
      title: 'Рекомендуем',
      skillIds: recommendedSkills,
      variant: 'full' as const,
      limit: RECOMMENDED_SECTION_LIMIT,
    },
  ];

  const sectionsToRender = selectedSection
    ? sections.filter((section) => section.key === selectedSection)
    : sections;

  const handleBackToMain = () => {
    setSelectedSection(null);
  };

  const handleSortChange = () => {
    setSortType(prev => prev === 'new' ? 'default' : 'new');
  };

  useEffect(() => {
    if (mode === 'single') {
      setSelectedSection(null);
    }
  }, [mode]);

  const isLoading =
    users.length === 0 &&
    skills.length === 0 &&
    (usersStatus === 'loading' || skillsStatus === 'loading');
  const errorMessage = usersError ?? skillsError;

  // Определяем, какие ID показывать (с учётом сортировки)
  const displaySkillIds = sortType === 'default' ? filteredSkillIds : sortedSkillIds;

  return (
    <section className={styles.content}>
      {isLoading ? <p className={styles.stateMessage}>Загрузка данных...</p> : null}
      {errorMessage ? <p className={styles.errorMessage}>Ошибка: {errorMessage}</p> : null}

      {mode === 'single' ? (
        <>
          <SectionHeader
            title="Подходящие предложения"
            appearance="filtered"
            showAction
            className={styles.sectionHeader}
            actionLabel={sortType === 'new' ? 'Сначала старые' : 'Сначала новые'}
            onActionClick={handleSortChange}
          />

          {displaySkillIds.length === 0 ? (  
            <EmptyState
              title="Ничего не найдено"
              description="Попробуйте изменить фильтры или поисковый запрос."
            />
          ) : (
            <SectionGrid skillIds={displaySkillIds}
            infiniteScroll={true}
            step={20}/>  
          )}
        </>
      ) : (
        <>
          <ul className={styles.sectionList}>
            {sectionsToRender.map((section) => {
              const isSelected = selectedSection === section.key;
              const isRecommended = section.key === 'recommended';

              return (
                <li key={section.key} className={styles.sectionListItem}>
                  <SectionHeader
                    title={section.title}
                    className={styles.sectionHeader}
                    showAction={!isRecommended && !isSelected}
                    actionLabel="Смотреть все"
                    onActionClick={() => setSelectedSection(section.key)}
                    isBackMode={isSelected && !isRecommended}
                    onBackClick={handleBackToMain}
                  />
                  <SectionGrid
                    skillIds={section.skillIds}
                    variant={isSelected ? 'full' : section.variant}
                    limit={isSelected ? undefined : section.limit}
                    infiniteScroll={isSelected}
                    step={20}
                  />
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
};
