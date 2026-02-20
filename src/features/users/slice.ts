import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AsyncStatus, EntityId } from '@/entities/base.ts';
import usersApi from '@/entities/user/api';
import type { UpdateUserDto, User } from '@/entities/user/types';
import { createUserWithSkill } from './thunks';

export interface UsersState {
  items: User[];
  isLoading: boolean;
  status: AsyncStatus;
  error: string | null;
}

interface UpdateUserPayload {
  userId: EntityId;
  dto: UpdateUserDto;
}

const initialState: UsersState = {
  items: [],
  isLoading: false,
  status: 'idle',
  error: null,
};

export const initializeUsers = createAsyncThunk<User[], void>(
  'users/initialize',
  async () => usersApi.getUsers(),
  {
    condition: (_, { getState }) => {
      const state = (getState() as { users: UsersState }).users;

      if (state.isLoading) {
        return false;
      }

      // Keep users in memory after first successful fetch.
      return state.status !== 'succeeded';
    },
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.items = action.payload;
    },
    updateUser: (state, action: PayloadAction<UpdateUserPayload>) => {
      const user = state.items.find((item) => item.id === action.payload.userId);
      if (!user) {
        return;
      }

      Object.assign(user, action.payload.dto);
    },
    removeUser: (state, action: PayloadAction<EntityId>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setUsersLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      state.status = action.payload ? 'loading' : state.status;
    },
    setUsersError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeUsers.pending, (state) => {
        state.isLoading = true;
        state.status = 'loading';
        state.error = null;
      })
      .addCase(initializeUsers.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading = false;
        state.status = 'succeeded';
      })
      .addCase(initializeUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.status = 'failed';
        state.error = action.error.message ?? 'Ошибка при загрузке пользователей';
      })
      .addCase(createUserWithSkill.pending, (state) => {
        state.isLoading = true;
        state.status = 'loading';
        state.error = null;
      })
      .addCase(createUserWithSkill.fulfilled, (state, action) => {
        state.items.push(action.payload.user);
        state.isLoading = false;
        state.status = 'succeeded';
      })
      .addCase(createUserWithSkill.rejected, (state, action) => {
        state.isLoading = false;
        state.status = 'failed';
        state.error = action.payload ?? action.error.message ?? 'Ошибка регистрации';
      });
  },
  selectors: {
    selectAllUsers: (state) => state.items,
    selectUserById: (state, userId: EntityId) => state.items.find((user) => user.id === userId),
    selectUsersLoading: (state) => state.isLoading,
    selectUsersStatus: (state) => state.status,
    selectUsersError: (state) => state.error,
  },
});

export const {
  setUsers,
  updateUser,
  removeUser,
  setUsersLoading,
  setUsersError,
} = usersSlice.actions;

export const {
  selectAllUsers,
  selectUserById,
  selectUsersLoading,
  selectUsersStatus,
  selectUsersError,
} = usersSlice.selectors;

export const usersReducer = usersSlice.reducer;
