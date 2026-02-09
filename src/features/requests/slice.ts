import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AsyncStatus, EntityId } from '@/entities/base.ts';
import type {
  CreateSkillShareRequestDto,
  SkillShareRequest,
  SkillShareRequestStatus,
  UpdateSkillShareRequestDto,
} from '@/entities/request/types';

export interface RequestsState {
  items: SkillShareRequest[];
  isLoading: boolean;
  status: AsyncStatus;
  error: string | null;
}

const initialState: RequestsState = {
  items: [],
  isLoading: false,
  status: 'idle',
  error: null,
};

interface UpdateRequestStatusPayload {
  requestId: EntityId;
  status: SkillShareRequestStatus;
}

interface UpdateRequestPayload {
  requestId: EntityId;
  dto: UpdateSkillShareRequestDto;
}

const getNextId = (items: { id: EntityId }[]): EntityId =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

const getTodayDate = (): string => new Date().toISOString().split('T')[0];

export const initializeRequests = createAsyncThunk<SkillShareRequest[], void>(
  'requests/initialize',
  async () => [],
  {
    condition: (_, { getState }) => {
      const state = (getState() as { requests: RequestsState }).requests;
      if (state.isLoading) {
        return false;
      }
      return state.status !== 'succeeded' && state.items.length === 0;
    },
  }
);

const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    setRequests: (state, action: PayloadAction<SkillShareRequest[]>) => {
      state.items = action.payload;
    },
    createRequest: (state, action: PayloadAction<CreateSkillShareRequestDto>) => {
      state.items.push({
        id: getNextId(state.items),
        fromUserId: action.payload.fromUserId,
        skillId: action.payload.skillId,
        status: action.payload.status ?? 'pending',
        createdAt: getTodayDate(),
      });
    },
    updateRequestStatus: (state, action: PayloadAction<UpdateRequestStatusPayload>) => {
      const request = state.items.find((item) => item.id === action.payload.requestId);
      if (!request) {
        return;
      }

      request.status = action.payload.status;
    },
    updateRequest: (state, action: PayloadAction<UpdateRequestPayload>) => {
      const request = state.items.find((item) => item.id === action.payload.requestId);
      if (!request) {
        return;
      }

      Object.assign(request, action.payload.dto);
    },
    removeRequest: (state, action: PayloadAction<EntityId>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearRequests: (state) => {
      state.items = [];
    },
    setRequestsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      state.status = action.payload ? 'loading' : state.status;
    },
    setRequestsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      if (action.payload) {
        state.status = 'failed';
      }
    },
  },
  selectors: {
    selectAllRequests: (state) => state.items,
    selectRequestById: (state, requestId: EntityId) =>
      state.items.find((request) => request.id === requestId),
    selectRequestsByFromUserId: (state, fromUserId: EntityId) =>
      state.items.filter((request) => request.fromUserId === fromUserId),
    selectRequestsByStatus: (state, status: SkillShareRequestStatus) =>
      state.items.filter((request) => request.status === status),
    selectPendingRequests: (state) => state.items.filter((request) => request.status === 'pending'),
    selectRequestsLoading: (state) => state.isLoading,
    selectRequestsStatus: (state) => state.status,
    selectRequestsError: (state) => state.error,
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeRequests.pending, (state) => {
        state.isLoading = true;
        state.status = 'loading';
        state.error = null;
      })
      .addCase(initializeRequests.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
        state.status = 'succeeded';
      })
      .addCase(initializeRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load requests';
      });
  },
});

export const {
  setRequests,
  createRequest,
  updateRequestStatus,
  updateRequest,
  removeRequest,
  clearRequests,
  setRequestsLoading,
  setRequestsError,
} = requestsSlice.actions;

export const {
  selectAllRequests,
  selectRequestById,
  selectRequestsByFromUserId,
  selectRequestsByStatus,
  selectPendingRequests,
  selectRequestsLoading,
  selectRequestsStatus,
  selectRequestsError,
} = requestsSlice.selectors;

// Compatibility aliases with reference naming.
export const addRequest = createRequest;
export const deleteRequest = removeRequest;
export const loadRequests = initializeRequests;

export const requestsReducer = requestsSlice.reducer;
export default requestsSlice.reducer;
