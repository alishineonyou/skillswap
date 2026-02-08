export type EntityId = number;
export type ISODateString = string;

export type Gender = 'male' | 'female' | 'other';

export interface City {
  id: EntityId;
  name: string;
}

export type CitiesResponse = City[];

export interface Category {
  id: EntityId;
  name: string;
  color: string;
  icon: string;
}

export interface Subcategory {
  id: EntityId;
  name: string;
  categoryId: EntityId;
}

export interface CategoriesResponse {
  categories: Category[];
  subcategories: Subcategory[];
}

export interface Skill {
  id: EntityId;
  userId: EntityId;
  name: string;
  subcategoryId: EntityId;
  description: string;
  images: string[];
  likes: EntityId[];
}

export type SkillsResponse = Skill[];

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
