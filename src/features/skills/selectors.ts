import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { EntityId } from '@/entities/base';
import type { Category, Subcategory } from '@/entities/category/types';
import type { Skill } from '@/entities/skill/types';
import type { User } from '@/entities/user/types';
import { selectSearch, selectSelectedCategoryIds, selectGender, selectSelectedCityIds } from '@/features/filters/selectors';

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
  [selectSkills,  selectUsers, selectSearch,  selectGender, selectSelectedCityIds, selectSelectedCategoryIds, selectSubcategories],
    (skills, users, search, gender, cityIds, selectedCategoryIds, subcategories) => {
    // 🔍 ЛОГ ДЛЯ ОТЛАДКИ
    if (selectedCategoryIds.includes(1)) {
      console.log('🔍 Категория 1 выбрана!');
      
      // Все подкатегории для категории 1
      const subIdsForCat1 = subcategories
        .filter(sub => sub.categoryId === 1)
        .map(sub => sub.id);
      console.log('📋 Подкатегории для категории 1:', subIdsForCat1);
      
      // Навыки, которые ссылаются на эти подкатегории
      const skillsInCat1 = skills.filter(skill => 
        subIdsForCat1.includes(skill.subcategoryId)
      );
      console.log('💡 Навыки в категории 1:', skillsInCat1.map(s => ({ id: s.id, name: s.name, subcategoryId: s.subcategoryId })));
      
      // Навыки, которые ссылаются прямо на категорию 1 (проблемные)
      const skillsWithCat1 = skills.filter(skill => skill.subcategoryId === 1);
      console.log('⚠️ Навыки с subcategoryId = 1 (прямая ссылка на категорию):', skillsWithCat1.map(s => s.id));
    }

    // Фильтруем пользователей
    const filteredUserIds = users
      .filter(user => {
        if (gender !== 'any' && user.gender !== gender) return false;
        if (cityIds.length > 0 && !cityIds.includes(user.cityId)) return false;
        return true;
      })
      .map(user => user.id);

    const filteredUserIdsSet = new Set(filteredUserIds);
    const query = search.trim().toLowerCase();
    const selected = new Set(selectedCategoryIds);
    const subToCat = new Map(subcategories.map((s) => [s.id, s.categoryId]));

    const filtered = skills.filter((skill) => {
      if (!filteredUserIdsSet.has(skill.userId)) return false;

      const matchesSearch =
        query.length === 0 ||
        skill.name.toLowerCase().includes(query) ||
        skill.description.toLowerCase().includes(query);

      if (!matchesSearch) return false;

      if (selected.size === 0) return true;

      const categoryId = subToCat.get(skill.subcategoryId);
      return selected.has(skill.subcategoryId) || (categoryId != null && selected.has(categoryId));
    });

    return filtered.map((s) => s.id);
  }
);

export const selectFilteredSkillsCount = createSelector(
  [selectFilteredSkillIds],
  (ids) => ids.length
);
