import { useAppSelector } from '@/app/store/hooks';
import { selectHasAnyFilters } from '@/features/filters/selectors';
import { selectHasEnoughForSections } from '@/features/skills/selectors';

export const useSidebarMode = (): 'sections' | 'single' => {
  const hasAnyFilters = useAppSelector(selectHasAnyFilters);
  const hasEnoughForSections = useAppSelector(selectHasEnoughForSections);

  if (!hasAnyFilters && hasEnoughForSections) {
    return 'sections';
  }

  return 'single';
};
