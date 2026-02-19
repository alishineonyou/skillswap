import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { initializeCategories } from '@/features/categories/slice';
import { selectCategoriesWithSubcategories } from '@/features/categories/selectors';
import { 
  setSkillTypeFilter, 
  setCategoryFilters,
} from '@/features/filters/slice';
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

  // Открытие меню
  const handleOpen = () => {
    updatePosition();
    setIsOpen(true);
  };

  // Закрытие меню
  const handleClose = () => {
    setIsOpen(false);
  };

  
  const handleFilterSelect = (id: EntityId) => {
    dispatch(setSkillTypeFilter('all'));
    dispatch(setCategoryFilters([id]));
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
        onCategoryClick={handleFilterSelect}        
        onSubcategoryClick={handleFilterSelect}    
        onClose={handleClose}
      />
    </>
  );
};