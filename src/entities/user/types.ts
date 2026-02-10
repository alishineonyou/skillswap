import type { EntityId, Gender, ISODateString } from '@/entities/base.ts';

export interface User {
  id: EntityId;
  avatarUrl: string;
  name: string;
  email: string;
  about: string;
  cityId: EntityId;
  dateOfBirth: ISODateString;
  gender: Gender;
  registrationDate: ISODateString;
  skillInterests: EntityId[];
  passwordHash: string;
}

export type UsersResponse = User[];
export type CreateUserDto = Omit<User, 'id'>;
export type UpdateUserDto = Partial<Omit<User, 'id'>>;
