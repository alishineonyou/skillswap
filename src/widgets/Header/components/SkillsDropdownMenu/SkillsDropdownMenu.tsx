import { useState, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { initializeCategories } from '@/features/categories/slice';
import { selectCategoriesWithSubcategories } from '@/features/categories/selectors';
import { setSkillTypeFilter, setCategoryFilters } from '@/features/filters/slice';
import type { EntityId } from '@/entities/base';
import { MenuPanel } from './components/MenuPanel';
import styles from './SkillsDropdownMenu.module.css';
import chevronDownIcon from '@/assets/chevron-down.svg';

export interface SkillsDropdownMenuProps {
  /** Дополнительные классы для кнопки */
  className?: string;
}

export const SkillsDropdownMenu = ({ className = '' }: SkillsDropdownMenuProps) => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector(selectCategoriesWithSubcategories);
  
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number; width: number } | null>(null);
  
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Загрузка категорий при монтировании
  useEffect(() => {
    dispatch(initializeCategories());
  }, [dispatch]);

  // Обновление позиции меню
  const updatePosition = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 8, // 8px отступ от кнопки
        left: rect.left,
        width: rect.width,
      });
    }
  };

  // Открытие меню
  const handleOpen = () => {
    updatePosition();
    setIsOpen(true);
  };

  // Закрытие меню
  const handleClose = () => {
    setIsOpen(false);
  };

  // Обработчик клика по категории
  const handleCategoryClick = (categoryId: EntityId) => {
    // Применяем фильтр по категории (все подкатегории)
    dispatch(setSkillTypeFilter('all')); // Сбрасываем на "Все"
    dispatch(setCategoryFilters([categoryId]));
    handleClose();
  };

  // Обработчик клика по подкатегории
  const handleSubcategoryClick = (subcategoryId: EntityId) => {
    // Применяем фильтр по конкретной подкатегории
    dispatch(setSkillTypeFilter('all')); // Сбрасываем на "Все"
    dispatch(setCategoryFilters([subcategoryId]));
    handleClose();
  };

  // Закрытие при клике вне и по Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current && 
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current && 
        !buttonRef.current.contains(event.target as Node)
      ) {
        handleClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  // Обновление позиции при ресайзе
  useEffect(() => {
    if (!isOpen) return;

    const handleResize = () => {
      updatePosition();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  // Обновление позиции при скролле
  useEffect(() => {
    if (!isOpen) return;

    const handleScroll = () => {
      updatePosition();
    };

    window.addEventListener('scroll', handleScroll, true);
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, [isOpen]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.dropdownButton} ${className}`}
        onClick={isOpen ? handleClose : handleOpen}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Все навыки"
      >
        <span>Все навыки</span>
        <img
          src={chevronDownIcon}
          alt=""
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
          aria-hidden="true"
        />
      </button>

      <MenuPanel
        ref={menuRef}
        categories={categories}
        isOpen={isOpen}
        position={position}
        onCategoryClick={handleCategoryClick}
        onSubcategoryClick={handleSubcategoryClick}
        onClose={handleClose}
      />
    </>
  );
};