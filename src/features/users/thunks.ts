import { createAsyncThunk } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { CreateSkillDto, Skill } from '@/entities/skill/types';
import type { User } from '@/entities/user/types';
import { authService } from '@/features/users/authService';
import { storageService } from '@/shared/api/storage';
import type { RegistrationData } from '@/pages/RegisterPage/types';

const STORAGE_CURRENT_USER_KEY = 'skillswap_current_user_id';
const STORAGE_CURRENT_USER_DATA_KEY = 'skillswap_current_user';

const getNextUserId = (items: User[]): number =>
  items.length ? Math.max(...items.map((u) => u.id)) + 1 : 1;

const getNextSkillId = (items: Skill[]): number =>
  items.length ? Math.max(...items.map((s) => s.id)) + 1 : 1;

/**
 * Асинхронный thunk: создание пользователя и его навыка.
 * Последовательность: хеш пароля → проверка email → создание пользователя (без изображений) →
 * загрузка изображений в Storage → создание навыка с URL → сохранение в Redux (через extraReducers) и localStorage → автовход.
 *
 * Использует authService для работы с пользователями и storageService для загрузки изображений.
 * Вход: RegistrationData (включая File[] в teachSkill.images).
 * Выход: { user, skill }. При ошибке - откат и понятные сообщения.
 */
export const createUserWithSkill = createAsyncThunk<
  { user: User; skill: Skill },
  RegistrationData,
  { state: RootState; rejectValue: string }
>(
  'users/createUserWithSkill',
  async (data, { getState, rejectWithValue }) => {
    const state = getState();
    const users = state.users.items;
    const skills = state.skills.items;

    if (!authService.checkEmailUnique(users, data.email)) {
      return rejectWithValue('Этот email уже занят');
    }

    const userDto = await authService.buildCreateUserDto(data);
    const userId = getNextUserId(users);
    const newUser: User = {
      id: userId,
      ...userDto,
    };

    let imageUrls: string[] = [];
    const files = data.teachSkill?.images ?? [];
    if (files.length > 0) {
      try {
        imageUrls = await storageService.uploadSkillImagesWithRollback(files);
      } catch (err) {
        return rejectWithValue(err instanceof Error ? err.message : 'Не удалось загрузить изображения');
      }
    }

    const skillDto: CreateSkillDto = {
      userId,
      name: data.teachSkill.name,
      subcategoryId: data.teachSkill.subcategoryId,
      description: data.teachSkill.description ?? '',
      images: imageUrls,
      likes: [],
    };
    const skillId = getNextSkillId(skills);
    const newSkill: Skill = {
      id: skillId,
      ...skillDto,
    };

    try {
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, String(newUser.id));
      localStorage.setItem(STORAGE_CURRENT_USER_DATA_KEY, JSON.stringify(newUser));
    } catch {
      // автовход в localStorage
    }

    return { user: newUser, skill: newSkill };
  }
);
