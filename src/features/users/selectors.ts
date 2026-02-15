import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { EntityId } from '@/entities/base.ts';
import type { Skill } from '@/entities/skill/types';
import type { User } from '@/entities/user/types';

export type UsersSection = 'popular' | 'new' | 'recommended';

const MAIN_PAGE_PREVIEW_LIMIT = 3;

const selectUsers = (state: RootState): User[] => state.users.items;
const selectSkills = (state: RootState): Skill[] => state.skills.items;
const selectCities = (state: RootState) => state.cities.items;
const selectSubcategories = (state: RootState) => state.categories.subcategories;
const selectFilters = (state: RootState) => state.filters;

const selectSkillsByUserId = createSelector([selectSkills], (skills) => {
  const map = new Map<EntityId, Skill[]>();

  skills.forEach((skill) => {
    const current = map.get(skill.userId) ?? [];
    current.push(skill);
    map.set(skill.userId, current);
  });

  return map;
});

const selectSubcategoryToCategoryIdMap = createSelector([selectSubcategories], (subcategories) => {
  const map = new Map<EntityId, EntityId>();
  subcategories.forEach((subcategory) => {
    map.set(subcategory.id, subcategory.categoryId);
  });
  return map;
});

const getUserTeachSubcategoryIds = (
  skillsByUserId: Map<EntityId, Skill[]>,
  userId: EntityId
): EntityId[] => (skillsByUserId.get(userId) ?? []).map((skill) => skill.subcategoryId);

const getUserTeachCategoryIds = (
  skillsByUserId: Map<EntityId, Skill[]>,
  subcategoryToCategoryIdMap: Map<EntityId, EntityId>,
  userId: EntityId
): EntityId[] =>
  getUserTeachSubcategoryIds(skillsByUserId, userId)
    .map((subcategoryId) => subcategoryToCategoryIdMap.get(subcategoryId))
    .filter((value): value is EntityId => typeof value === 'number');

const getUserLearnCategoryIds = (
  user: User,
  subcategoryToCategoryIdMap: Map<EntityId, EntityId>
): EntityId[] =>
  user.skillInterests
    .map((subcategoryId) => subcategoryToCategoryIdMap.get(subcategoryId))
    .filter((value): value is EntityId => typeof value === 'number');

const hasIntersection = (left: EntityId[], right: EntityId[]): boolean => {
  if (!left.length || !right.length) {
    return false;
  }

  const rightSet = new Set(right);
  return left.some((id) => rightSet.has(id));
};

const intersectionCount = (left: EntityId[], right: EntityId[]): number => {
  if (!left.length || !right.length) {
    return 0;
  }

  const rightSet = new Set(right);
  return left.reduce((acc, id) => acc + (rightSet.has(id) ? 1 : 0), 0);
};

const selectFilteredUsers = createSelector(
  [selectUsers, selectSkillsByUserId, selectSubcategoryToCategoryIdMap, selectFilters],
  (users, skillsByUserId, subcategoryToCategoryIdMap, filters) => {
    const search = filters.search.trim().toLowerCase();

    return users.filter((user) => {
      if (filters.gender !== 'any' && user.gender !== filters.gender) {
        return false;
      }

      if (filters.selectedCityIds.length > 0 && !filters.selectedCityIds.includes(user.cityId)) {
        return false;
      }

      const userSkills = skillsByUserId.get(user.id) ?? [];
      const teachCategoryIds = getUserTeachCategoryIds(
        skillsByUserId,
        subcategoryToCategoryIdMap,
        user.id
      );
      const learnCategoryIds = getUserLearnCategoryIds(user, subcategoryToCategoryIdMap);

      if (filters.selectedCategoryIds.length > 0) {
        const categoryMatchByType =
          filters.skillType === 'teach'
            ? hasIntersection(teachCategoryIds, filters.selectedCategoryIds)
            : filters.skillType === 'learn'
              ? hasIntersection(learnCategoryIds, filters.selectedCategoryIds)
              : hasIntersection(
                  [...teachCategoryIds, ...learnCategoryIds],
                  filters.selectedCategoryIds
                );

        if (!categoryMatchByType) {
          return false;
        }
      }

      if (filters.skillType === 'teach' && userSkills.length === 0) {
        return false;
      }

      if (filters.skillType === 'learn' && user.skillInterests.length === 0) {
        return false;
      }

      if (!search) {
        return true;
      }

      const userText = `${user.name} ${user.about}`.toLowerCase();
      if (userText.includes(search)) {
        return true;
      }

      return userSkills.some((skill) => skill.name.toLowerCase().includes(search));
    });
  }
);

const selectDistinctFilteredUsers = createSelector([selectFilteredUsers], (users) => {
  const seen = new Set<string>();

  return users.filter((user) => {
    // Users in current mocks are heavily duplicated; keep one representative.
    const signature = `${user.name}|${user.cityId}|${user.dateOfBirth}|${user.about}`;
    if (seen.has(signature)) {
      return false;
    }

    seen.add(signature);
    return true;
  });
});

export const selectDistinctFilteredUsersForExport = selectDistinctFilteredUsers;

const getPopularityScore = (skillsByUserId: Map<EntityId, Skill[]>, userId: EntityId): number =>
  (skillsByUserId.get(userId) ?? []).reduce((sum, skill) => sum + skill.likes.length, 0);

export const selectPopularUsers = createSelector(
  [selectDistinctFilteredUsers, selectSkillsByUserId],
  (users, skillsByUserId) =>
    [...users].sort((left, right) => {
      const scoreDiff =
        getPopularityScore(skillsByUserId, right.id) - getPopularityScore(skillsByUserId, left.id);
      if (scoreDiff !== 0) {
        return scoreDiff;
      }

      const dateDiff =
        new Date(right.registrationDate).getTime() - new Date(left.registrationDate).getTime();
      if (dateDiff !== 0) {
        return dateDiff;
      }

      return left.name.localeCompare(right.name);
    })
);

export const selectNewUsers = createSelector([selectDistinctFilteredUsers], (users) =>
  [...users].sort((left, right) => {
    const dateDiff =
      new Date(right.registrationDate).getTime() - new Date(left.registrationDate).getTime();
    if (dateDiff !== 0) {
      return dateDiff;
    }

    return left.name.localeCompare(right.name);
  })
);

export const selectRecommendedUsers = createSelector(
  [
    selectDistinctFilteredUsers,
    selectUsers,
    selectSkillsByUserId,
    selectSubcategoryToCategoryIdMap,
    (_: RootState, currentUserId: EntityId) => currentUserId,
  ],
  (filteredUsers, users, skillsByUserId, subcategoryToCategoryIdMap, currentUserId) => {
    const currentUser = users.find((user) => user.id === currentUserId);
    if (!currentUser) {
      return [];
    }

    const currentTeachSubcategoryIds = getUserTeachSubcategoryIds(skillsByUserId, currentUserId);
    const currentLearnSubcategoryIds = currentUser.skillInterests;

    return filteredUsers
      .filter((user) => user.id !== currentUserId)
      .map((candidate) => {
        const candidateTeachSubcategoryIds = getUserTeachSubcategoryIds(
          skillsByUserId,
          candidate.id
        );
        const candidateLearnSubcategoryIds = candidate.skillInterests;
        const candidateTeachCategoryIds = getUserTeachCategoryIds(
          skillsByUserId,
          subcategoryToCategoryIdMap,
          candidate.id
        );

        const score =
          intersectionCount(currentLearnSubcategoryIds, candidateTeachSubcategoryIds) * 3 +
          intersectionCount(currentTeachSubcategoryIds, candidateLearnSubcategoryIds) * 2 +
          intersectionCount(
            getUserLearnCategoryIds(currentUser, subcategoryToCategoryIdMap),
            candidateTeachCategoryIds
          ) +
          (candidate.cityId === currentUser.cityId ? 1 : 0);

        return { candidate, score };
      })
      .sort((left, right) => {
        const scoreDiff = right.score - left.score;
        if (scoreDiff !== 0) {
          return scoreDiff;
        }

        const popularityDiff =
          getPopularityScore(skillsByUserId, right.candidate.id) -
          getPopularityScore(skillsByUserId, left.candidate.id);
        if (popularityDiff !== 0) {
          return popularityDiff;
        }

        return left.candidate.name.localeCompare(right.candidate.name);
      })
      .map((item) => item.candidate);
  }
);

export const selectUsersBySection = (
  state: RootState,
  section: UsersSection,
  currentUserId: EntityId
): User[] => {
  if (section === 'popular') {
    return selectPopularUsers(state);
  }

  if (section === 'new') {
    return selectNewUsers(state);
  }

  return selectRecommendedUsers(state, currentUserId);
};

export const selectMainPageUsersPreview = (
  state: RootState,
  currentUserId: EntityId
): Record<UsersSection, User[]> => ({
  popular: selectPopularUsers(state).slice(0, MAIN_PAGE_PREVIEW_LIMIT),
  new: selectNewUsers(state).slice(0, MAIN_PAGE_PREVIEW_LIMIT),
  recommended: selectRecommendedUsers(state, currentUserId).slice(0, MAIN_PAGE_PREVIEW_LIMIT),
});

export interface UserWithDetails extends User {
  cityName: string | null;
}

export const selectUserWithDetails = (userId: EntityId) =>
  createSelector([selectUsers, selectCities], (users, cities): UserWithDetails | null => {
    const user = users.find((item) => item.id === userId);
    if (!user) {
      return null;
    }

    const cityName = cities.find((city) => city.id === user.cityId)?.name ?? null;

    return {
      ...user,
      cityName,
    };
  });

export const selectMainPageFeedMode = createSelector(
  [selectDistinctFilteredUsers],
  (filteredUsers): 'single' | 'sections' =>
    filteredUsers.length < MAIN_PAGE_PREVIEW_LIMIT * 3 ? 'single' : 'sections'
);
