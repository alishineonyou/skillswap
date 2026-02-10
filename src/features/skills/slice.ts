import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AsyncStatus, EntityId } from '@/entities/base.ts';
import skillsApi from '@/entities/skill/api';
import type { CreateSkillDto, Skill, UpdateSkillDto } from '@/entities/skill/types';

export interface SkillsState {
  items: Skill[];
  isLoading: boolean;
  status: AsyncStatus;
  error: string | null;
}

interface UpdateSkillPayload {
  skillId: EntityId;
  dto: UpdateSkillDto;
}

interface ToggleSkillLikePayload {
  skillId: EntityId;
  userId: EntityId;
}

const initialState: SkillsState = {
  items: [],
  isLoading: false,
  status: 'idle',
  error: null,
};

const getNextId = (items: { id: EntityId }[]): EntityId =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

export const initializeSkills = createAsyncThunk<Skill[], void>(
  'skills/initialize',
  async () => skillsApi.getSkills(),
  {
    condition: (_, { getState }) => {
      const state = (getState() as { skills: SkillsState }).skills;

      if (state.isLoading) {
        return false;
      }

      // Keep skills in memory after first successful fetch.
      return state.status !== 'succeeded';
    },
  }
);

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {
    setSkills: (state, action: PayloadAction<Skill[]>) => {
      state.items = action.payload;
    },
    createSkill: (state, action: PayloadAction<CreateSkillDto>) => {
      state.items.push({
        id: getNextId(state.items),
        ...action.payload,
      });
    },
    updateSkill: (state, action: PayloadAction<UpdateSkillPayload>) => {
      const skill = state.items.find((item) => item.id === action.payload.skillId);
      if (!skill) {
        return;
      }

      Object.assign(skill, action.payload.dto);
    },
    removeSkill: (state, action: PayloadAction<EntityId>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    toggleSkillLike: (state, action: PayloadAction<ToggleSkillLikePayload>) => {
      const skill = state.items.find((item) => item.id === action.payload.skillId);
      if (!skill) {
        return;
      }

      const alreadyLiked = skill.likes.includes(action.payload.userId);
      if (alreadyLiked) {
        skill.likes = skill.likes.filter((userId) => userId !== action.payload.userId);
        return;
      }

      skill.likes.push(action.payload.userId);
    },
    setSkillsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      state.status = action.payload ? 'loading' : state.status;
    },
    setSkillsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeSkills.pending, (state) => {
        state.isLoading = true;
        state.status = 'loading';
        state.error = null;
      })
      .addCase(initializeSkills.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
        state.status = 'succeeded';
      })
      .addCase(initializeSkills.rejected, (state, action) => {
        state.isLoading = false;
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load skills';
      });
  },
  selectors: {
    selectAllSkills: (state) => state.items,
    selectSkillById: (state, skillId: EntityId) => state.items.find((skill) => skill.id === skillId),
    selectSkillsByUserId: (state, userId: EntityId) => state.items.filter((skill) => skill.userId === userId),
    selectSkillsLoading: (state) => state.isLoading,
    selectSkillsStatus: (state) => state.status,
    selectSkillsError: (state) => state.error,
  },
});

export const {
  setSkills,
  createSkill,
  updateSkill,
  removeSkill,
  toggleSkillLike,
  setSkillsLoading,
  setSkillsError,
} = skillsSlice.actions;

export const {
  selectAllSkills,
  selectSkillById,
  selectSkillsByUserId,
  selectSkillsLoading,
  selectSkillsStatus,
  selectSkillsError,
} = skillsSlice.selectors;

// Compatibility aliases with previous naming.
export const loadSkills = initializeSkills;
export const addSkill = createSkill;
export const deleteSkill = removeSkill;

export const skillsReducer = skillsSlice.reducer;
export default skillsSlice.reducer;
