import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';
import type { EntityId } from '@/entities/base';
import type { Skill } from '@/entities/skill/types';

const selectSkills = (state: RootState): Skill[] => state.skills.items;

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
  createSelector(
    [selectSkillById(skillId)],
    (skill): number | null => skill?.likes?.length ?? null
  );
