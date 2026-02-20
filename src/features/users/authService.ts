import type { CreateUserDto } from '@/entities/user/types';
import type { User } from '@/entities/user/types';
import type { RegistrationData } from '@/pages/RegisterPage/types';

/** Хеширование пароля (SHA-256). Пароль не хранится в открытом виде. */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Проверка уникальности email среди существующих пользователей. */
export function checkEmailUnique(users: User[], email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return !users.some((u) => u.email.toLowerCase() === normalized);
}

/** Формирует CreateUserDto из RegistrationData (с хешем пароля). */
export async function buildCreateUserDto(data: RegistrationData): Promise<CreateUserDto> {
  const passwordHash = await hashPassword(data.password);
  const skillInterests = (data.skillInterests ?? []).flatMap((s) => s.subcategoryIds ?? []);
  return {
    name: data.name,
    email: data.email.trim().toLowerCase(),
    about: '',
    cityId: data.cityId ?? 0,
    dateOfBirth: (data.dateOfBirth ?? new Date().toISOString().slice(0, 10)) as CreateUserDto['dateOfBirth'],
    gender: (data.gender ?? 'other') as CreateUserDto['gender'],
    registrationDate: new Date().toISOString().slice(0, 10) as CreateUserDto['registrationDate'],
    skillInterests,
    passwordHash,
    avatarSeed: data.avatarSeed ?? null,
  };
}

export const authService = {
  hashPassword,
  checkEmailUnique,
  buildCreateUserDto,
};
