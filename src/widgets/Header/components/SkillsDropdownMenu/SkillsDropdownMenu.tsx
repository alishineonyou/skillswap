import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { initializeCategories } from '@/features/categories/slice';
import { selectCategoriesWithSubcategories } from '@/features/categories/selectors';
import { 
  setSkillTypeFilter, 
  setCategoryFilters,
} from '@/features/filters/slice';
import { closeSkillsMenu } from '@/features/ui/slice'; 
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
  const navigate = useNavigate();
  const location = useLocation();
  const categories = useAppSelector(selectCategoriesWithSubcategories);
  
  // Состояние из Redux для программного открытия
  const shouldOpenFromRedux = useAppSelector(state => state.ui?.isSkillsMenuOpen);
  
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
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width,
      });
    }
  };

  // закрытие по клику вне и Esc
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      // Проверяем, есть ли клик внутри кнопки или меню
      const isClickInsideButton = buttonRef.current?.contains(target);
      const isClickInsideMenu = menuRef.current?.contains(target);
      
      // Если клик НЕ внутри кнопки И НЕ внутри меню — закрываем
      if (!isClickInsideButton && !isClickInsideMenu) {
        handleClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    // Добавляем слушатели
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

  // Открытие меню
  const handleOpen = useCallback(() => {
  updatePosition();
  setIsOpen(true);
}, []);

  // Обработка программного открытия из футера
  useEffect(() => {
    if (shouldOpenFromRedux) {
      // Прокрутка наверх
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Открываем меню
      handleOpen();
      
      // Сбрасываем флаг
      dispatch(closeSkillsMenu());
    }
  }, [shouldOpenFromRedux, dispatch, handleOpen]);

  // Закрытие меню
  const handleClose = () => {
    setIsOpen(false);
  };

  const handleCategorySelect = (categoryId: EntityId) => {
    const category = categories.find((item) => item.id === categoryId);
    if (!category) {
      return;
    }

    const subcategoryIds = category.subcategories.map((sub) => sub.id);

    dispatch(setSkillTypeFilter('all'));
    dispatch(setCategoryFilters(subcategoryIds));
    handleClose();
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleSubcategorySelect = (subcategoryId: EntityId) => {
    dispatch(setSkillTypeFilter('all'));
    dispatch(setCategoryFilters([subcategoryId]));
    handleClose();
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={clsx(styles.dropdownButton, className)}
        onClick={isOpen ? handleClose : handleOpen}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Все навыки"
      >
        <span>Все навыки</span>
        <img
          src={chevronDownIcon}
          alt=""
          className={clsx(styles.chevron, isOpen && styles.chevronOpen)}
          aria-hidden="true"
        />
      </button>

      <MenuPanel
        ref={menuRef}
        categories={categories}
        isOpen={isOpen}
        position={position}
        onCategoryClick={handleCategorySelect}
        onSubcategoryClick={handleSubcategorySelect}
        onClose={handleClose}
      />
    </>
  );
};