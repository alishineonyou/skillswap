import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { GenderFilter, setGenderFilter } from '@/features/filters/slice';
import { Radio, RadioGroup } from '@/shared/ui';

const OPTIONS = [
  { value: 'any', label: 'Не имеет значения' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
];

export const GenderFilterBar = () => {
  const dispatch = useAppDispatch();
  const selectedGender = useAppSelector((state) => state.filters.gender);

  const handleChange = (value: string) => {
    dispatch(setGenderFilter(value as GenderFilter));
  };

  return (
    <RadioGroup name="gender" label="пол автора" value={selectedGender} onChange={handleChange}>
      {OPTIONS.map((options) => (
        <Radio name="gender" key={options.value} value={options.value} label={options.label} />
      ))}
    </RadioGroup>
  );
};
