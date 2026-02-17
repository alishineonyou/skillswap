import { useAppSelector } from '@/app/store/hooks';
import {
  selectFilteredSkillIds,
  selectNewSkills,
  selectPopularSkills,
  selectRecommendedSkills,
} from '@/features/skills/selectors';

import { EmptyState } from './components/EmptyState/EmptyState';
import { SectionGrid } from './components/SectionGrid/SectionGrid';
import { SectionHeader } from './components/SectionHeader/SectionHeader';
import { useSidebarMode } from './hooks/useSidebarMode';

export const Sidebar = () => {
  const mode = useSidebarMode();

  // ids для single-режима (фильтрация + поиск)
  const filteredIds = useAppSelector(selectFilteredSkillIds);

  // ids для секций (витрина)
  const popularIds = useAppSelector(selectPopularSkills).map((s) => s.id);
  const newIds = useAppSelector(selectNewSkills).map((s) => s.id);
  const recommendedIds = useAppSelector(selectRecommendedSkills).map((s) => s.id);

  if (mode === 'single') {
    return (
      <div>
        {/* В режиме фильтрации SectionHeader сам покажет "Подходящие предложения: N" */}
        <SectionHeader
          title="Подходящие предложения"
          appearance="filtered"
          showAction
          actionLabel="Сначала новые"
          onActionClick={() => {
            // сортировку подключим позже, когда появится стейт сортировки
          }}
        />

        {filteredIds.length === 0 ? (
          <EmptyState
            title="Ничего не найдено"
            description="Попробуйте изменить фильтры или поисковый запрос."
          />
        ) : (
          <SectionGrid skillIds={filteredIds} />
        )}
      </div>
    );
  }

  return (
    <div>
      <SectionHeader title="Популярное" />
      <SectionGrid skillIds={popularIds} variant="preview" limit={3} />

      <SectionHeader title="Новые" showAction actionLabel="Смотреть все" onActionClick={() => {
        // TODO: expand "Новые" section
      }} />
      <SectionGrid skillIds={newIds} variant="preview" limit={3} />

      <SectionHeader title="Рекомендуем" />
      <SectionGrid skillIds={recommendedIds} variant="preview" limit={3} />
    </div>
  );
};
