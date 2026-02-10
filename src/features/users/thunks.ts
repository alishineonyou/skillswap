import type { AppDispatch, RootState } from '@/app/store';
import type { CreateSkillDto } from '@/entities/skill/types';
import type { CreateUserDto } from '@/entities/user/types';
import { createSkill } from '@/features/skills/slice';
import { setUsers } from './slice';

export interface CreateUserWithSkillDto {
  user: CreateUserDto;
  skill: Omit<CreateSkillDto, 'userId'>;
}

const getNextId = (items: { id: number }[]): number =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

export const createUserWithSkill =
  (dto: CreateUserWithSkillDto) => (dispatch: AppDispatch, getState: () => RootState): void => {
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
      })
    );
  };
