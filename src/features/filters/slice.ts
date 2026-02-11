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
    clearSearchFilter: (state) => {
      state.search = '';
    },
    resetFilters: () => initialState,
  },
  selectors: {
    selectSelectedSkillType: (state) => state.skillType,
    selectSelectedGender: (state) => state.gender,
    selectSelectedCityIds: (state) => state.selectedCityIds,
    selectSelectedSubcategoryIds: (state) => state.selectedCategoryIds,
    selectSearch: (state) => state.search,
    selectHasActiveFilters: (state) => {
      return (
        state.skillType !== 'all' ||
        state.selectedCategoryIds.length > 0 ||
        state.selectedCityIds.length > 0 ||
        state.gender !== 'any'
      );
    },

    selectActiveFiltersCount: (state) => {
      let count = 0;
      if (state.skillType !== 'all') count++;
      if (state.selectedCategoryIds.length > 0) count++;
      if (state.selectedCityIds.length > 0) count++;
      if (state.gender !== 'any') count++;
      return count;
    },

    // Для совместимости со старым кодом (если был)
    selectFiltersState: (state) => state,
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
  clearSearchFilter,
} = filtersSlice.actions;

export const {
  selectSelectedSkillType,
  selectSelectedGender,
  selectSelectedSubcategoryIds,
  selectSelectedCityIds,
  selectSearch,
  selectActiveFiltersCount,
  selectHasActiveFilters,
  selectFiltersState,
} = filtersSlice.selectors;

export const filtersReducer = filtersSlice.reducer;
