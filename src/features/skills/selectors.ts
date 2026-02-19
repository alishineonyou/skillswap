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

/**
 * Находит skillId пользователя (чему он может научить)
 * Для режима "Хочу научиться" - когда у нас есть userId, но нужен skillId
 */
export const selectUserTeachSkillId = (userId: EntityId) =>
  createSelector(
    [selectSkills],
    (skills) => {
      const userSkill = skills.find(skill => skill.userId === userId);
      return userSkill?.id ?? null;
    }
  );
  
  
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
  [selectSkills, selectUsers, selectSearch, selectGender, selectSelectedCityIds, selectSelectedCategoryIds, selectSubcategories],
  (skills, users, search, gender, cityIds, selectedCategoryIds, subcategories) => {

    console.log('🎯 ===== НАЧАЛО ФИЛЬТРАЦИИ =====');
    console.log('1. Выбранные категории:', selectedCategoryIds);
    
    // Создаем карту подкатегорий
    const subToCat = new Map(subcategories.map(s => [s.id, s.categoryId]));
    console.log('🔍 subToCat.get(2):', subToCat.get(2));
console.log('🔍 Все записи с id=2 в subcategories:', 
  subcategories.filter(s => s.id === 2).map(s => ({ 
    name: s.name, 
    categoryId: s.categoryId 
  }))
);

    // Фильтруем пользователей
    const filteredUserIds = users
      .filter(user => {
        if (gender !== 'any' && user.gender !== gender) return false;
        if (cityIds.length > 0 && !cityIds.includes(user.cityId)) return false;
        return true;
      })
      .map(u => u.id);
    
    console.log('3. Отфильтровано пользователей:', filteredUserIds.length);

    const query = search.trim().toLowerCase();
    const selectedSet = new Set(selectedCategoryIds);

    // Типизируем результат анализа
    type SkillAnalysis = {
      id: number;
      name: string;
      userId: number;
      subcategoryId: number;
      userOk: boolean;
      searchOk: boolean;
      categoryOk: boolean;
      categoryReason: string;
      passed: boolean;
    };

    // Анализируем каждый навык
    const results: SkillAnalysis[] = skills.map(skill => {
      const userOk = filteredUserIds.includes(skill.userId);
      const searchOk = query.length === 0 || 
        skill.name.toLowerCase().includes(query) || 
        skill.description.toLowerCase().includes(query);
      
      let categoryOk = true;
      let categoryReason = 'нет фильтра';
      
      if (selectedSet.size > 0) {
        const catId = subToCat.get(skill.subcategoryId);
        categoryOk = selectedSet.has(skill.subcategoryId) || (catId != null && selectedSet.has(catId));
        categoryReason = `subId=${skill.subcategoryId}, catId=${catId}, ${categoryOk ? '✅' : '❌'}`;
      }

      return {
        id: skill.id,
        name: skill.name.substring(0, 20),
        userId: skill.userId,
        subcategoryId: skill.subcategoryId,
        userOk,
        searchOk,
        categoryOk,
        categoryReason,
        passed: userOk && searchOk && categoryOk
      };
    });

    // Группировка по категориям
    const byCategory = new Map<number | string, SkillAnalysis[]>();
    results.forEach(r => {
      const catId = subToCat.get(r.subcategoryId) || 'unknown';
      if (!byCategory.has(catId)) byCategory.set(catId, []);
      byCategory.get(catId)!.push(r);
    });

    console.log('4. Результаты по категориям:');
    for (let [catId, items] of byCategory.entries()) {
      const passed = items.filter((i: SkillAnalysis) => i.passed).length;
      console.log(`   Категория ${catId}: ${passed}/${items.length} прошло`);
    }

    console.log('5. Первые 10 результатов подробно:');
    results.slice(0, 10).forEach((r: SkillAnalysis) => {
      console.log(`   Навык ${r.id}: ${r.name} | user=${r.userOk} | search=${r.searchOk} | cat=${r.categoryReason} | ${r.passed ? '✅' : '❌'}`);
    });

    return results.filter(r => r.passed).map(r => r.id);
  }
);

export const selectFilteredSkillsCount = createSelector(
  [selectFilteredSkillIds],
  (ids) => ids.length
);

// Тип сортировки
export type SortType = 'new' | 'popular' | 'default';

// Селектор для отсортированных навыков
export const selectSortedSkillIds = createSelector(
  [selectFilteredSkillIds, (state: RootState, sortType: SortType) => sortType, selectSkills],
  (filteredIds, sortType, allSkills) => {
    if (sortType === 'default') return filteredIds;
    
    const skillsToSort = allSkills.filter(skill => filteredIds.includes(skill.id));
    
    const sorted = [...skillsToSort].sort((a, b) => {
      if (sortType === 'new') {
        return b.id - a.id; // По ID (чем больше ID, тем новее)
      }
      if (sortType === 'popular') {
        return b.likes.length - a.likes.length; // По количеству лайков
      }
      return 0;
    });
    
    return sorted.map(skill => skill.id);
  }
);
