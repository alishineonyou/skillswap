import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';
import type { EntityId } from '@/entities/base';
import type { Category, Subcategory } from '@/entities/category/types';
import type { Skill } from '@/entities/skill/types';
import type { User } from '@/entities/user/types';

import {
  selectGender,
  selectSearch,
  selectSelectedCategoryIds,
  selectSelectedCityIds,
  selectSkillType,
} from '@/features/filters/selectors';

const selectSkills = (state: RootState): Skill[] => state.skills.items;
const selectUsers = (state: RootState): User[] => state.users.items;
const selectCategories = (state: RootState): Category[] => state.categories.categories;
const selectSubcategories = (state: RootState): Subcategory[] => state.categories.subcategories;

export interface SkillWithDetails extends Skill {
  user: User | null;
  category: Category | null;
  subcategory: Subcategory | null;
}

export const selectSkillById = (skillId: EntityId) =>
  createSelector([selectSkills], (skills): Skill | null => {
    const skill = skills.find((item) => item.id === skillId);
    return skill ?? null;
  });

export const selectSkillLikes = (skillId: EntityId) =>
  createSelector([selectSkillById(skillId)], (skill): EntityId[] => skill?.likes ?? []);

export const selectIsSkillLikedByCurrentUser = (skillId: EntityId, userId: EntityId) =>
  createSelector([selectSkillById(skillId)], (skill) => skill?.likes?.includes(userId) ?? false);

export const selectSkillLikesCount = (skillId: EntityId) =>
  createSelector([selectSkillById(skillId)], (skill): number => skill?.likes?.length ?? 0);

export const selectSkillWithDetails = (skillId: EntityId) =>
  createSelector(
    [selectSkillById(skillId), selectUsers, selectSubcategories, selectCategories],
    (skill, users, subcategories, categories): SkillWithDetails | null => {
      if (!skill) {
        return null;
      }

      const user = users.find((item) => item.id === skill.userId) ?? null;
      const subcategory = subcategories.find((item) => item.id === skill.subcategoryId) ?? null;
      const category = subcategory
        ? (categories.find((item) => item.id === subcategory.categoryId) ?? null)
        : null;

      return {
        ...skill,
        user,
        category,
        subcategory,
      };
    }
  );

export const selectUserWantToLearnSkills = (userId: EntityId) =>
  createSelector([selectUsers, selectSubcategories], (users, subcategories): Subcategory[] => {
    const user = users.find((item) => item.id === userId);
    if (!user) {
      return [];
    }

    return user.skillInterests
      .map((subcategoryId) => subcategories.find((item) => item.id === subcategoryId) ?? null)
      .filter((item): item is Subcategory => item !== null);
  });

/** Все популярные навыки (для "Смотреть все") */
export const selectAllPopularSkills = createSelector([selectSkills], (skills) =>
  [...skills].sort((a, b) => b.likes.length - a.likes.length)
);

/** Все новые навыки (для "Смотреть все") */
export const selectAllNewSkills = createSelector([selectSkills], (skills) =>
  [...skills].sort((a, b) => b.id - a.id)
);

/** Популярные навыки (секция, топ-3) */
export const selectPopularSkills = createSelector([selectAllPopularSkills], (skills) =>
  skills
);

/** Новые навыки (секция, топ-3) */
export const selectNewSkills = createSelector([selectAllNewSkills], (skills) => skills);

/** Рекомендованные навыки (секция, топ-3) */
export const selectRecommendedSkills = createSelector(
  [selectSkills, selectPopularSkills, selectNewSkills],
  (allSkills, popularSkills, newSkills) => {
    // Собираем ID навыков, которые уже показаны (первые 3 из каждой секции)
    const popularIds = new Set(popularSkills.slice(0, 3).map(s => s.id));
    const newIds = new Set(newSkills.slice(0, 3).map(s => s.id));
    
    // Объединяем все исключаемые ID
    const excludedIds = new Set([...popularIds, ...newIds]);

    // Фильтруем, исключая показанные
    const availableSkills = allSkills.filter(skill => !excludedIds.has(skill.id));

    // Если доступных навыков меньше 9, возвращаем все доступные
    if (availableSkills.length <= 9) {
      return availableSkills;
    }

    // Перемешиваем массив случайным образом и берем первые 9
    const shuffled = [...availableSkills].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 9);
  }
);


export const selectFilteredSkillIds = createSelector(
  [
    selectSkills,
    selectUsers,
    selectSearch,
    selectSkillType,
    selectGender,
    selectSelectedCategoryIds,
    selectSelectedCityIds,
    selectSubcategories,
  ],
  (
    skills,
    users,
    search,
    skillType,
    gender,
    selectedCategoryIds,
    selectedCityIds,
    subcategories
  ) => {
    const query = search.trim().toLowerCase();
    const selected = new Set(selectedCategoryIds);
    const selectedCities = new Set(selectedCityIds);
    const usersById = new Map(users.map((user) => [user.id, user]));

    // Быстрый доступ: subcategoryId -> categoryId
    const subToCat = new Map(subcategories.map((s) => [s.id, s.categoryId]));
    const categoryToSub = new Map<EntityId, EntityId[]>();
    subcategories.forEach((subcategory) => {
      const current = categoryToSub.get(subcategory.categoryId) ?? [];
      current.push(subcategory.id);
      categoryToSub.set(subcategory.categoryId, current);
    });

    // selectedCategoryIds хранит И categoryId, и subcategoryId, а их id пересекаются.
    // Нормализуем выбор, чтобы избежать ложных совпадений между разными категориями.
    const subcategoryIdsSet = new Set(subcategories.map((subcategory) => subcategory.id));
    const selectedCategoryIdsByCoverage = new Set<EntityId>();
    categoryToSub.forEach((subcategoryIds, categoryId) => {
      const isCategorySelected =
        subcategoryIds.length > 0 && subcategoryIds.every((subcategoryId) => selected.has(subcategoryId));
      if (isCategorySelected) {
        selectedCategoryIdsByCoverage.add(categoryId);
      }
    });
    const selectedSubcategoryIds = new Set<EntityId>();
    selected.forEach((id) => {
      if (!subcategoryIdsSet.has(id)) {
        return;
      }

      const categorySubcategoryIds = categoryToSub.get(id);
      const looksLikeCategoryMarker =
        categorySubcategoryIds != null &&
        categorySubcategoryIds.length > 0 &&
        categorySubcategoryIds.every((subcategoryId) => selected.has(subcategoryId));

      if (!looksLikeCategoryMarker) {
        selectedSubcategoryIds.add(id);
      }
    });

    const matchesCategorySelection = (subcategoryId: EntityId): boolean => {
      if (selected.size === 0) {
        return true;
      }

      const categoryId = subToCat.get(subcategoryId);
      return (
        selectedSubcategoryIds.has(subcategoryId) ||
        (categoryId != null && selectedCategoryIdsByCoverage.has(categoryId))
      );
    };

    return skills
      .filter((skill) => {
        const user = usersById.get(skill.userId);
        if (!user) {
          return false;
        }

        // 1) Поиск
        const matchesSearch =
          query.length === 0 ||
          skill.name.toLowerCase().includes(query) ||
          skill.description.toLowerCase().includes(query);

        if (!matchesSearch) {
          return false;
        }

        // 2) Пол автора
        if (gender !== 'any' && user.gender !== gender) {
          return false;
        }

        // 3) Город автора
        if (selectedCities.size > 0 && !selectedCities.has(user.cityId)) {
          return false;
        }

        // 4) Категории/подкатегории с учетом выбранного типа навыка
        const matchesTeachCategories = matchesCategorySelection(skill.subcategoryId);
        const matchesLearnCategories =
          selected.size === 0 ||
          user.skillInterests.some((subcategoryId) => matchesCategorySelection(subcategoryId));

        if (skillType === 'learn') {
          return user.skillInterests.length > 0 && matchesLearnCategories;
        }

        if (skillType === 'teach') {
          return matchesTeachCategories;
        }

        // Режим "all": объединяем обе выдачи (teach + learn).
        return matchesTeachCategories || (user.skillInterests.length > 0 && matchesLearnCategories);
      })
      .map((skill) => skill.id);
  }
);

export const selectFilteredSkillsCount = createSelector(
  [selectFilteredSkillIds],
  (ids) => ids.length
);
