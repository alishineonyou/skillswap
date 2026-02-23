import { useEffect, useMemo, useState } from 'react';
import { Checkbox, Button } from '@/shared/ui';
import { CheckboxGroup } from '@/shared/ui/CheckboxGroup';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { initializeCategories } from '@/features/categories/slice';
import {
  toggleCategorySelection,
  toggleSubcategorySelection,
} from '@/features/filters/slice';
import type { Category, Subcategory } from '@/entities/category/types';
import chevronDownIcon from '@/assets/chevron-down.svg';
import styles from './CategoryFilter.module.css';

const VISIBLE_CATEGORIES_COUNT = 6;

export const CategoryFilter = () => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories?.categories ?? []);
  const subcategories = useAppSelector((state) => state.categories?.subcategories ?? []);
  const selectedIds = useAppSelector((state) => state.filters?.selectedCategoryIds ?? []);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [expandedCategoryIds, setExpandedCategoryIds] = useState<Set<number>>(
    () => new Set()
  );

  useEffect(() => {
    dispatch(initializeCategories());
  }, [dispatch]);

  useEffect(() => {
    if (categories.length <= VISIBLE_CATEGORIES_COUNT) {
      setShowAllCategories(false);
    }
  }, [categories.length]);

  // СБРАСЫВАЕМ РАСКРЫТЫЕ КАТЕГОРИИ, КОГДА НЕТ ВЫБРАННЫХ ID
  useEffect(() => {
    if (selectedIds.length === 0) {
      setExpandedCategoryIds(new Set());
    }
  }, [selectedIds]);

  // АВТОМАТИЧЕСКОЕ РАСКРЫТИЕ КАТЕГОРИЙ ПРИ ВЫБОРЕ ПОДКАТЕГОРИИ
  useEffect(() => {
    const categoriesWithSelection = new Set<number>();
    
    // Находим все категории, у которых есть выбранные подкатегории
    selectedIds.forEach(id => {
      const sub = subcategories.find(s => s.id === id);
      if (sub) {
        categoriesWithSelection.add(sub.categoryId);
      }
    });

    // Раскрываем категории с выбранными подкатегориями
    setExpandedCategoryIds(prev => {
      const next = new Set(prev);
      categoriesWithSelection.forEach(id => next.add(id));
      return next;
    });
  }, [selectedIds, subcategories]);

  // ЗАКРЫВАЕМ КАТЕГОРИИ, В КОТОРЫХ НИЧЕГО НЕ ВЫБРАНО
  useEffect(() => {
    // Находим все категории, у которых есть выбранные подкатегории
    const categoriesWithSelection = new Set<number>();
    
    selectedIds.forEach(id => {
      const sub = subcategories.find(s => s.id === id);
      if (sub) {
        categoriesWithSelection.add(sub.categoryId);
      }
    });

    // Закрываем категории, в которых ничего не выбрано
    setExpandedCategoryIds(prev => {
      const next = new Set(prev);
      // Удаляем все категории, которых нет в categoriesWithSelection
      for (const catId of next) {
        if (!categoriesWithSelection.has(catId)) {
          next.delete(catId);
        }
      }
      return next;
    });
  }, [selectedIds, subcategories]);

  const initialCategories = categories.slice(0, VISIBLE_CATEGORIES_COUNT);
  const extraCategories = categories.slice(VISIBLE_CATEGORIES_COUNT);

  const subcategoriesByCategory = useMemo(() => {
    const map = new Map<number, Subcategory[]>();
    subcategories.forEach((sub) => {
      const arr = map.get(sub.categoryId) || [];
      arr.push(sub);
      map.set(sub.categoryId, arr);
    });
    return map;
  }, [subcategories]);

  const effectiveSelectedIds = useMemo(() => {
    const result = new Set(selectedIds);
    categories.forEach((cat) => {
      const subs = subcategoriesByCategory.get(cat.id) || [];
      if (subs.length > 0 && subs.every((s) => selectedIds.includes(s.id))) {
        result.add(cat.id);
      }
    });
    return Array.from(result);
  }, [selectedIds, categories, subcategoriesByCategory]);

  const handleCategoryToggle = (categoryId: number) => {
    const categorySubs = subcategoriesByCategory.get(categoryId) || [];
    const subIds = categorySubs.map((s) => s.id);
    const allSubsSelected =
      categorySubs.length > 0 &&
      categorySubs.every((sub) => selectedIds.includes(sub.id));
    const categoryOrSubsSelected =
      categorySubs.length > 0
        ? allSubsSelected
        : selectedIds.includes(categoryId);

    dispatch(
      toggleCategorySelection({
        categoryId,
        subcategoryIds: subIds,
        isDeselecting: categoryOrSubsSelected,
      })
    );
  };

  const handleSubcategoryToggle = (subcategoryId: number) => {
    dispatch(toggleSubcategorySelection(subcategoryId));
  };

  const renderCategoryRow = (category: Category) => {
    const categorySubs = subcategoriesByCategory.get(category.id) || [];
    const hasSubcategories = categorySubs.length > 0;
    const allSubsSelected =
      hasSubcategories &&
      categorySubs.every((sub) => selectedIds.includes(sub.id));
    const isCategoryChecked = hasSubcategories
      ? allSubsSelected
      : selectedIds.includes(category.id);
    const isIndeterminate =
      hasSubcategories &&
      expandedCategoryIds.has(category.id) &&
      !allSubsSelected;
    const isExpanded = expandedCategoryIds.has(category.id);

    const toggleExpand = () => {
      setExpandedCategoryIds((prev) => {
        const next = new Set(prev);
        if (next.has(category.id)) {
          next.delete(category.id);
        } else {
          next.add(category.id);
        }
        return next;
      });
    };

    return (
      <div
        key={category.id}
        className={hasSubcategories ? styles.categoryRow : undefined}
      >
        {hasSubcategories && (
          <img
            src={chevronDownIcon}
            alt=""
            className={`${styles.chevronIcon} ${isExpanded ? styles.chevronExpanded : ''}`}
            aria-hidden="true"
          />
        )}
        <Checkbox
          className={
            isIndeterminate ? styles.categoryCheckbox : undefined
          }
          name={`category-${category.id}`}
          value={String(category.id)}
          checked={isCategoryChecked}
          indeterminate={isIndeterminate}
          onChange={() => handleCategoryToggle(category.id)}
        >
          <span
            onClick={toggleExpand}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleExpand();
              }
            }}
          >
            {category.name}
          </span>
        </Checkbox>
        {hasSubcategories && (
          <div
            className={`${styles.subcategoriesWrapper} ${isExpanded ? styles.expanded : ''}`}
          >
            <div className={styles.subcategoriesInner}>
              <div className={styles.subcategoriesList}>
                {categorySubs.map((sub) => (
                  <Checkbox
                    key={sub.id}
                    name={`subcategory-${sub.id}`}
                    value={String(sub.id)}
                    checked={selectedIds.includes(sub.id)}
                    onChange={() => handleSubcategoryToggle(sub.id)}
                  >
                    <span>{sub.name}</span>
                  </Checkbox>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Функция для обработки изменений в CheckboxGroup
  const handleGroupChange = (values: string[]) => {
    // Преобразуем строки обратно в числа
    const numberValues = values.map(Number);
    
    // Находим, какие элементы были добавлены/удалены
    const prevSet = new Set(effectiveSelectedIds);
    const newSet = new Set(numberValues);
    
    // Элементы, которые были удалены
    const removed = effectiveSelectedIds.filter(id => !newSet.has(id));
    // Элементы, которые были добавлены
    const added = numberValues.filter(id => !prevSet.has(id));
    
    // Обрабатываем изменения
    added.forEach(id => {
      // Определяем, категория это или подкатегория
      const isCategory = categories.some(c => c.id === id);
      if (isCategory) {
        handleCategoryToggle(id);
      } else {
        handleSubcategoryToggle(id);
      }
    });
    
    removed.forEach(id => {
      const isCategory = categories.some(c => c.id === id);
      if (isCategory) {
        handleCategoryToggle(id);
      } else {
        handleSubcategoryToggle(id);
      }
    });
  };

  return (
    <div>
      <CheckboxGroup
        name="categories"
        label="Навыки"
        value={effectiveSelectedIds.map(String)}
        onChange={handleGroupChange}
        orientation="vertical"
      >
        {initialCategories.map(renderCategoryRow)}
        {extraCategories.length > 0 && (
          <div
            className={`${styles.extraCategoriesWrapper} ${showAllCategories ? styles.expanded : ''}`}
          >
            <div className={styles.extraCategoriesInner}>
              {extraCategories.map(renderCategoryRow)}
            </div>
          </div>
        )}
      </CheckboxGroup>
      {categories.length > VISIBLE_CATEGORIES_COUNT && (
        <Button
          variant="text"
          size="medium"
          className={styles.showAllButton}
          onClick={() => setShowAllCategories(!showAllCategories)}
          endIcon={
            <img
              src={chevronDownIcon}
              alt=""
              className={`${styles.showAllChevron} ${showAllCategories ? styles.showAllChevronExpanded : ''}`}
              aria-hidden="true"
            />
          }
        >
          <span className={styles.showAllButtonText}>
            {showAllCategories ? 'Свернуть' : 'Все категории'}
          </span>
        </Button>
      )}
    </div>
  );
};