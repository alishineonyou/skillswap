import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AsyncStatus, EntityId } from '@/entities/base.ts';
import type {
  CreateSkillExchangeDto,
  SkillExchange,
  SkillExchangeStatus,
  UpdateSkillExchangeDto,
} from '@/entities/exchange/types';

export interface ExchangesState {
  items: SkillExchange[];
  isLoading: boolean;
  status: AsyncStatus;
  error: string | null;
}

const initialState: ExchangesState = {
  items: [],
  isLoading: false,
  status: 'idle',
  error: null,
};

interface UpdateExchangeStatusPayload {
  exchangeId: EntityId;
  status: SkillExchangeStatus;
}

interface UpdateExchangePayload {
  exchangeId: EntityId;
  dto: UpdateSkillExchangeDto;
}

const getNextId = (items: { id: EntityId }[]): EntityId =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

const getTodayDate = (): string => new Date().toISOString().split('T')[0];

export const initializeExchanges = createAsyncThunk<SkillExchange[], void>(
  'exchanges/initialize',
  async () => [],
  {
    condition: (_, { getState }) => {
      const state = (getState() as { exchanges: ExchangesState }).exchanges;
      if (state.isLoading) {
        return false;
      }
      return state.status !== 'succeeded' && state.items.length === 0;
    },
  }
);

const exchangesSlice = createSlice({
  name: 'exchanges',
  initialState,
  reducers: {
    setExchanges: (state, action: PayloadAction<SkillExchange[]>) => {
      state.items = action.payload;
    },
    createExchange: (state, action: PayloadAction<CreateSkillExchangeDto>) => {
      state.items.push({
        id: getNextId(state.items),
        requestId: action.payload.requestId,
        firstUserId: action.payload.firstUserId,
        firstSkillId: action.payload.firstSkillId,
        secondUserId: action.payload.secondUserId,
        secondSkillId: action.payload.secondSkillId,
        status: action.payload.status ?? 'active',
        agreedAt: getTodayDate(),
      });
    },
    updateExchangeStatus: (state, action: PayloadAction<UpdateExchangeStatusPayload>) => {
      const exchange = state.items.find((item) => item.id === action.payload.exchangeId);
      if (!exchange) {
        return;
      }

      exchange.status = action.payload.status;
    },
    updateExchange: (state, action: PayloadAction<UpdateExchangePayload>) => {
      const exchange = state.items.find((item) => item.id === action.payload.exchangeId);
      if (!exchange) {
        return;
      }

      Object.assign(exchange, action.payload.dto);
    },
    removeExchange: (state, action: PayloadAction<EntityId>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearExchanges: (state) => {
      state.items = [];
    },
    setExchangesLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      state.status = action.payload ? 'loading' : state.status;
    },
    setExchangesError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      if (action.payload) {
        state.status = 'failed';
      }
    },
  },
  selectors: {
    selectAllExchanges: (state) => state.items,
    selectExchangeById: (state, exchangeId: EntityId) =>
      state.items.find((exchange) => exchange.id === exchangeId),
    selectExchangeByRequestId: (state, requestId: EntityId) =>
      state.items.find((exchange) => exchange.requestId === requestId),
    selectExchangesByStatus: (state, status: SkillExchangeStatus) =>
      state.items.filter((exchange) => exchange.status === status),
    selectActiveExchanges: (state) => state.items.filter((exchange) => exchange.status === 'active'),
    selectCompletedExchanges: (state) =>
      state.items.filter((exchange) => exchange.status === 'completed'),
    selectCancelledExchanges: (state) =>
      state.items.filter((exchange) => exchange.status === 'cancelled'),
    selectExchangesLoading: (state) => state.isLoading,
    selectExchangesStatus: (state) => state.status,
    selectExchangesError: (state) => state.error,
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeExchanges.pending, (state) => {
        state.isLoading = true;
        state.status = 'loading';
        state.error = null;
      })
      .addCase(initializeExchanges.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
        state.status = 'succeeded';
      })
      .addCase(initializeExchanges.rejected, (state, action) => {
        state.isLoading = false;
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load exchanges';
      });
  },
});

export const {
  setExchanges,
  createExchange,
  updateExchangeStatus,
  updateExchange,
  removeExchange,
  clearExchanges,
  setExchangesLoading,
  setExchangesError,
} = exchangesSlice.actions;

export const {
  selectAllExchanges,
  selectExchangeById,
  selectExchangeByRequestId,
  selectExchangesByStatus,
  selectActiveExchanges,
  selectCompletedExchanges,
  selectCancelledExchanges,
  selectExchangesLoading,
  selectExchangesStatus,
  selectExchangesError,
} = exchangesSlice.selectors;

// Compatibility aliases with reference naming.
export const addExchange = createExchange;
export const deleteExchange = removeExchange;
export const loadExchanges = initializeExchanges;

export const exchangesReducer = exchangesSlice.reducer;
export default exchangesSlice.reducer;
