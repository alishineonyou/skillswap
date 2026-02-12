import { RadioGroup } from '@/shared/ui/RadioGroup';
import { Radio } from '@/shared/ui/Radio';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { setSkillTypeFilter } from '@/features/filters/slice';
import type { SkillType } from '@/entities/skill/types';

export const SkillTypeFilter = () => {
  const dispatch = useAppDispatch();
  const skillType = useAppSelector((state) => state.filters.skillType);

  const handleChange = (value: string) => {
    dispatch(setSkillTypeFilter(value as SkillType));
  };

  return (
    <RadioGroup
      name="skillType"
      value={skillType}
      onChange={handleChange}
      orientation="horizontal"
    >
      <Radio name="skillType" value="all" label="Все" />
      <Radio name="skillType" value="learn" label="Хочу научиться" />
      <Radio name="skillType" value="teach" label="Могу научить" />
    </RadioGroup>
  );
};
