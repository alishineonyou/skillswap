// Базовые типы для начала работы

export interface User {
  id: number;
  name: string;
  avatar?: string;
  email: string;
  city?: string;
}

export interface Skill {
  id: number;
  title: string;
  description: string;
  type: 'canTeach' | 'wantToLearn';
  category: string;
  subcategory?: string;
  author: User;
  likesCount: number;
  createdAt: string;
  tags: string[];
}

export interface SkillFilters {
  search?: string;
  category?: string;
  type?: 'all' | 'canTeach' | 'wantToLearn';
}

