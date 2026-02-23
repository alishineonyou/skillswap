import { useEffect, useMemo, useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';

import { Input } from '@/shared/ui/Input';
import { Select } from '@/shared/ui/Select';
import { Dropdown } from '@/shared/ui/Dropdown';
import { Button } from '@/shared/ui/Button';
import { DatePicker } from '@/shared/ui/DatePicker/DatePicker';

import { AvatarUpload } from './components/AvatarUpload';

import {
  initializeCities,
  selectCities,
  selectCitiesLoading,
} from '@/features/cities/slice';

import {
  initializeCategories,
  selectCategories,
  selectSubcategories,
} from '@/features/categories/slice';

import type { StepProps } from '../../types';

import styles from './Step2Profile.module.css';
import userInfoIllustration from '@/assets/user-info.svg';

type Step2ProfileProps = StepProps & {
  embedded?: boolean;
};

export const Step2Profile = ({
  data,
  onUpdate,
  onNext,
  onBack,
  embedded = false,
}: Step2ProfileProps) => {
  const dispatch = useAppDispatch();

  const cities = useAppSelector(selectCities);
  const citiesLoading = useAppSelector(selectCitiesLoading);

  const categories = useAppSelector(selectCategories);
  const subcategories = useAppSelector(selectSubcategories);

  const [errors, setErrors] = useState({
    name: '',
    category: '',
    subcategories: '',
  });

  useEffect(() => {
    dispatch(initializeCities());
    dispatch(initializeCategories());
  }, [dispatch]);

  const selectedCategoryId: number = data.skillInterests[0]?.categoryId ?? 0;
  const selectedSubcategoryIds: number[] =
    data.skillInterests[0]?.subcategoryIds ?? [];

  const filteredSubcategories = useMemo(() => {
    if (!selectedCategoryId) return [];
    return subcategories.filter((s) => s.categoryId === selectedCategoryId);
  }, [subcategories, selectedCategoryId]);

  const handleAvatarChange = useCallback(
    (seed: string | null) => {
      onUpdate({ avatarSeed: seed });
    },
    [onUpdate]
  );

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ name: e.target.value });
  };

  const handleAboutChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdate({ about: e.target.value });
  };

  const handleDateChange = (value: string) => {
    onUpdate({ dateOfBirth: value });
  };

  const handleGenderChange = (value: string) => {
    onUpdate({ gender: value as 'male' | 'female' | 'other' | undefined });
  };

  const handleCityChange = (cityId: string) => {
    onUpdate({ cityId: cityId ? Number(cityId) : undefined });
  };

  const handleCategoryChange = (categoryIds: string[]) => {
    const id = Number(categoryIds[0] ?? 0);
    onUpdate({
      skillInterests: [
        {
          categoryId: id,
          subcategoryIds: [],
        },
      ],
    });
  };

  const handleSubcategoriesChange = (subIds: string[]) => {
    const ids = subIds.map(Number);
    onUpdate({
      skillInterests: [
        {
          categoryId: selectedCategoryId,
          subcategoryIds: ids,
        },
      ],
    });
  };

  const validate = () => {
    const newErrors = {
      name: '',
      category: '',
      subcategories: '',
    };

    if (!data.name.trim()) newErrors.name = 'Введите имя';
    if (!selectedCategoryId) newErrors.category = 'Выберите категорию';
    if (selectedSubcategoryIds.length === 0)
      newErrors.subcategories = 'Выберите хотя бы одну подкатегорию';

    setErrors(newErrors);

    return (
      !newErrors.name && !newErrors.category && !newErrors.subcategories
    );
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onNext();
  };

  return (
    <div className={`${styles.wrapper} ${embedded ? styles.wrapperEmbedded : ''}`}>
      <div className={styles.left}>
        <div className={styles.avatarSection}>
          <AvatarUpload
            email={data.email}
            gender={data.gender}
            value={data.avatarSeed}
            onChange={handleAvatarChange}
            variant="iconOnly"
            avatarSize={164}
          />
        </div>
        <p className={styles.avatarCaption}>
          Аватар генерируется автоматически. <br />Нажимайте на кнопку чтобы изменить
        </p>

        {/* Белый контейнер вокруг всех полей */}
        <div className={styles.formContainer}>
          <Input
            label="Имя"
            placeholder="Введите ваше имя"
            value={data.name}
            onChange={handleNameChange}
            error={errors.name}
          />

          <div className={styles.row}>
            <DatePicker
              label="Дата рождения"
              value={data.dateOfBirth || ''}
              onChange={handleDateChange}
              placeholder="дд.мм.гггг"
            />

            <div className={styles.genderWrapper}>
              <Select
                size="short"
                label="Пол"
                value={data.gender || ''}
                onChange={handleGenderChange}
                options={[
                  { value: '', label: 'Не указан' },
                  { value: 'male', label: 'Мужской' },
                  { value: 'female', label: 'Женский' },
                  { value: 'other', label: 'Другое' },
                ]}
              />
            </div>
          </div>

          <Select
            size="long"
            label="Город"
            value={data.cityId ? String(data.cityId) : ''}
            onChange={handleCityChange}
            placeholder={citiesLoading ? 'Загрузка...' : 'Не указан'}
            options={cities.map((c) => ({
              value: String(c.id),
              label: c.name,
            }))}
          />

           <div className={styles.field}>
            <label className={styles.label} htmlFor="skill-description">
              О себе
            </label>
            <textarea
              id="skill-description"
              className={styles.textarea}
              placeholder="Расскажите немного о себе"
               value={data.about || ''}
              onChange={handleAboutChange}
              rows={3}
            />
          </div>

          <Dropdown
            mode="single"
            label="Категория навыка, которому хотите научиться"
            placeholder="Выберите категорию"
            value={selectedCategoryId ? [String(selectedCategoryId)] : []}
            onChange={handleCategoryChange}
            options={categories.map((c) => ({
              value: String(c.id),
              label: c.name,
            }))}
            error={errors.category}
          />

          <Dropdown
            mode="multiple"
            label="Подкатегория"
            placeholder="Выберите подкатегорию"
            disabled={!selectedCategoryId}
            value={selectedSubcategoryIds.map(String)}
            onChange={handleSubcategoriesChange}
            options={filteredSubcategories.map((s) => ({
              value: String(s.id),
              label: s.name,
            }))}
            error={errors.subcategories}
          />

          <div className={styles.buttons}>
            <Button variant="secondary" onClick={onBack} fullWidth>
              Назад
            </Button>

            <Button onClick={handleSubmit} fullWidth>
              Продолжить
            </Button>
          </div>
        </div>
      </div>

      {!embedded && (
        <div className={styles.right}>
          <div className={styles.infoContainer}>
            <img src={userInfoIllustration} className={styles.illustrationImage} alt="" />
            <div className={styles.infoText}>
              <h3 className={styles.infoTitle}>
                Расскажите немного о себе
              </h3>
              <p className={styles.infoSubtitle}>
                Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};