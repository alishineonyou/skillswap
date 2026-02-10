import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { EntityId, Gender } from '@/entities/base.ts';
import type { SkillType } from '@/entities/skill/types';

export type GenderFilter = 'any' | Gender;

interface FiltersState {
  search: string;
  skillType: SkillType;
  gender: GenderFilter;
  selectedCategoryIds: EntityId[];
  selectedCityIds: EntityId[];
}

const initialState: FiltersState = {
  search: '',
  skillType: 'all',
  gender: 'any',
  selectedCategoryIds: [],
  selectedCityIds: [],
};

const toggleEntityId = (ids: EntityId[], id: EntityId): EntityId[] =>
  ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    setSkillTypeFilter: (state, action: PayloadAction<SkillType>) => {
      state.skillType = action.payload;
    },
    setGenderFilter: (state, action: PayloadAction<GenderFilter>) => {
      state.gender = action.payload;
    },
    toggleCategoryFilter: (state, action: PayloadAction<EntityId>) => {
      state.selectedCategoryIds = toggleEntityId(state.selectedCategoryIds, action.payload);
    },
    toggleCityFilter: (state, action: PayloadAction<EntityId>) => {
      state.selectedCityIds = toggleEntityId(state.selectedCityIds, action.payload);
    },
    setCategoryFilters: (state, action: PayloadAction<EntityId[]>) => {
      state.selectedCategoryIds = Array.from(new Set(action.payload));
    },
    setCityFilters: (state, action: PayloadAction<EntityId[]>) => {
      state.selectedCityIds = Array.from(new Set(action.payload));
    },
    resetFilters: () => initialState,
  },
  selectors: {
    selectSkillType: (state) => state.skillType,
    selectGender: (state) => state.gender,
    selectCities: (state) => state.selectedCityIds,
    selectSubcategories: (state) => state.selectedCategoryIds,
    selectTextSearch: (state) => state.search,
  },
});

export const {
  setSearchFilter,
  setSkillTypeFilter,
  setGenderFilter,
  toggleCategoryFilter,
  toggleCityFilter,
  setCategoryFilters,
  setCityFilters,
  resetFilters,
} = filtersSlice.actions;

export const {
  selectSkillType,
  selectGender,
  selectCities,
  selectSubcategories,
  selectTextSearch,
} = filtersSlice.selectors;

// Compatibility aliases with project-month naming.
export const setSkillType = setSkillTypeFilter;
export const setGender = setGenderFilter;
export const setCities = setCityFilters;
export const setSubcategories = setCategoryFilters;
export const setTextSearch = setSearchFilter;

export const filtersReducer = filtersSlice.reducer;
export default filtersSlice.reducer;
