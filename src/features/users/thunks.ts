import type { AppDispatch, RootState } from '@/app/store';
import type { CreateSkillDto } from '@/entities/skill/types';
import type { CreateUserDto } from '@/entities/user/types';
import { createSkill } from '@/features/skills/slice';
import { uploadSkillImages } from '@/shared/api/storage';
import { setUsers } from './slice';

export interface CreateUserWithSkillDto {
  user: CreateUserDto;
  /** images — файлы с формы; перед сохранением загружаются в Supabase, сохраняются только publicUrl */
  skill: Omit<CreateSkillDto, 'userId' | 'images'> & { images: File[] };
}

const getNextId = (items: { id: number }[]): number =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

export const createUserWithSkill =
  (dto: CreateUserWithSkillDto) =>
  async (dispatch: AppDispatch, getState: () => RootState): Promise<void> => {
    const imageUrls =
      dto.skill.images.length > 0 ? await uploadSkillImages(dto.skill.images) : [];
    const state = getState();
    const userId = getNextId(state.users.items);
    const newUser = {
      id: userId,
      ...dto.user,
    };

    dispatch(setUsers([...state.users.items, newUser]));
    dispatch(
      createSkill({
        ...dto.skill,
        userId,
        images: imageUrls,
      })
    );
  };
