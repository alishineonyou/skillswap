import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';
import type { EntityId } from '@/entities/base';
import type { Category, Subcategory } from '@/entities/category/types';
import type { Skill } from '@/entities/skill/types';
import type { User } from '@/entities/user/types';

import { selectSearch, selectSelectedCategoryIds } from '@/features/filters/selectors';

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
  skills.slice(0, 3)
);

/** Новые навыки (секция, топ-3) */
export const selectNewSkills = createSelector([selectAllNewSkills], (skills) => skills.slice(0, 3));

/** Рекомендованные навыки (секция, топ-3) */
export const selectRecommendedSkills = createSelector(
  [selectSkills, selectPopularSkills, selectNewSkills],
  (all, popularTop, newTop) => {
    const excludedIds = new Set([...popularTop, ...newTop].map((s) => s.id));

    const candidates = all
      .filter((s) => !excludedIds.has(s.id))
      .slice()
      .sort((a, b) => {
        const byLikes = b.likes.length - a.likes.length;
        if (byLikes !== 0) return byLikes;
        return b.id - a.id;
      });

    const result = candidates.slice(0, 3);

    // Если данных мало — добираем без дублей
    if (result.length < 3) {
      for (const s of all) {
        if (result.length >= 3) break;
        if (excludedIds.has(s.id)) continue;
        if (result.some((r) => r.id === s.id)) continue;
        result.push(s);
      }
    }

    return result;
  }
);

/** Достаточно ли данных для режима секций */
export const selectHasEnoughForSections = createSelector(
  [selectPopularSkills, selectNewSkills, selectRecommendedSkills],
  (popular, new_, recommended) => popular.length >= 3 && new_.length >= 3 && recommended.length >= 3
);

export const selectFilteredSkillIds = createSelector(
  [selectSkills, selectSearch, selectSelectedCategoryIds, selectSubcategories],
  (skills, search, selectedCategoryIds, subcategories) => {
    const query = search.trim().toLowerCase();
    const selected = new Set(selectedCategoryIds);

    // Быстрый доступ: subcategoryId -> categoryId
    const subToCat = new Map(subcategories.map((s) => [s.id, s.categoryId]));

    return skills
      .filter((skill) => {
        // 1) Поиск
        const matchesSearch =
          query.length === 0 ||
          skill.name.toLowerCase().includes(query) ||
          skill.description.toLowerCase().includes(query);

        if (!matchesSearch) return false;

        // 2) Категории/подкатегории
        if (selected.size === 0) return true;

        const categoryId = subToCat.get(skill.subcategoryId);

        // true, если выбрали либо саму подкатегорию, либо её категорию
        return (
          selected.has(skill.subcategoryId) || (categoryId != null && selected.has(categoryId))
        );
      })
      .map((skill) => skill.id);
  }
);

export const selectFilteredSkillsCount = createSelector(
  [selectFilteredSkillIds],
  (ids) => ids.length
);
