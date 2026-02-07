import { ReactNode } from 'react';
import styles from './Tag.module.css';
  
import skillsData from '../../../../public/db/skills.json';

interface SkillsCategory {
  id: number;
  category: string;
  subcategories: string[];
}

const skills = (skillsData as SkillsCategory[]) ?? [];

const SUBCATEGORY_TO_CATEGORY = skills.reduce<Record<string, string>>(
  (acc, item) => {
    item.subcategories.forEach((sub) => {
      acc[sub] = item.category;
    });
    return acc;
  },
  {}
);

// Название категории → slug для CSS-класса
const CATEGORY_NAME_TO_SLUG: Record<string, string> = {
  'Бизнес и карьера': 'business',
  'Творчество и искусство': 'creativity',
  'Иностранные языки': 'languages',
  'Образование и развитие': 'education',
  'Дом и уют': 'home',
  'Здоровье и лайфстайл': 'health',
};

const CATEGORY_CLASSES: Record<string, string> = {
  business: styles.tag_business,
  creativity: styles.tag_creativity,
  languages: styles.tag_languages,
  education: styles.tag_education,
  home: styles.tag_home,
  health: styles.tag_health,
  overflow: styles.tag_overflow,
};

export interface TagProps {
  /** Текст подкатегории - стиль подставится автоматически по принадлежности к категории */
  children: ReactNode;
  /** Число для варианта overflow: отобразится "+N", когда подкатегорий больше чем места */
  overflow?: number;
}

export const Tag = ({ children, overflow }: TagProps) => {
  const isOverflow = typeof overflow === 'number';
  const displayText = isOverflow ? `+${overflow}` : children;
  const categoryName = SUBCATEGORY_TO_CATEGORY[String(children)];
  const categorySlug = isOverflow
    ? 'overflow'
    : (categoryName && CATEGORY_NAME_TO_SLUG[categoryName]) ?? 'overflow';
  const variantClass = CATEGORY_CLASSES[categorySlug] ?? styles.tag_overflow;

  return <span className={`${styles.tag} ${variantClass}`}>{displayText}</span>;
>>>>>>> develop
};
