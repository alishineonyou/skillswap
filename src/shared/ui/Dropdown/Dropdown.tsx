import clsx from 'clsx';
import React from 'react';
import { Checkbox, Radio } from '@/shared/ui';
import { ChevronDownIcon } from '@/shared/ui/icons/ChevronDownIcon';
import styles from './Dropdown.module.css';

// Описывает одну опцию в выпадающем списке
export type DropdownOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

// Режим работы Dropdown: множественный выбор (чекбоксы) или одиночный (радиокнопки)
export type DropdownMode = 'multiple' | 'single';

// Полный список пропсов (параметров), которые можно передать в компонент
export interface DropdownProps {
  value?: string[]; /** Значение (controlled mode) */
  defaultValue?: string[]; /** Значение по умолчанию (uncontrolled mode) */
  options: DropdownOption[]; /** Массив опций */
  mode?: DropdownMode; /** Режим выбора */
  onChange?: (values: string[]) => void; /** Callback при изменении */
  title?: string; /** Заголовок (отображается на кнопке) */
  placeholder?: string; /** Плейсхолдер когда ничего не выбрано */
  disabled?: boolean; /** Отключен ли дропдаун */
  error?: boolean | string; /** Есть ли ошибка */
  helperText?: string; /** Текст ошибки/подсказки */
  label?: string; /** Лейбл компонента */
  name?: string; /** Имя для формы */
  required?: boolean; /** Требуется ли поле */
}

export const Dropdown: React.FC<DropdownProps> = ({
  value,
  defaultValue,
  options,
  mode = 'multiple',
  onChange,
  title,
  placeholder = 'Выберите опцию',
  disabled = false,
  error,
  helperText,
  label,
  name,
}) => {
  // Функция для безопасного получения массива значений
  const getSafeArray = (input: unknown): string[] => {
    if (Array.isArray(input)) {
      return input;
    }
    // Если пришло что-то другое (undefined, null, string, number), возвращаем пустой массив
    return [];
  };

  // Используем безопасные значения
  const selectedValues = getSafeArray(value ?? defaultValue);

  const [isOpen, setIsOpen] = React.useState(false);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const toggleValue = (optionValue: string) => {
    if (mode === 'single') {
      onChange?.([optionValue]);
      setIsOpen(false); // закрываем после выбора в single режиме
    } else {
      const newValues = selectedValues.includes(optionValue)
        ? selectedValues.filter((v) => v !== optionValue)
        : [...selectedValues, optionValue];
      onChange?.(newValues);
    }
  };

  const getDisplayText = () => {
    if (selectedValues.length > 0) {
      // проверка на пустой массив
      return selectedValues
        .map((val) => options.find((opt) => opt.value === val)?.label || val)
        .join(', ');
    }
    return title || placeholder;
  };

  React.useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!event.target) {
        return;
      }

      const target = event.target as Node;

      if (!(target instanceof Element)) {
        return;
      }

      // Закрываем, только если клик ВНЕ дропдауна И вне триггера
      if (!target.closest(`.${styles.dropdown}`) && !target.closest(`.${styles.trigger}`)) {
        setIsOpen(false);
      }
    };

    // Закрываем по Escape
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  // Определяем текст ошибки и флаги состояния
  const errorText = typeof error === 'string' ? error : '';
  const hasErrorText = !!errorText; // true, если есть текстовый контент ошибки
  const hasErrorFlag = error === true; // true, если error=true (без текста)

  const displayText = errorText || helperText;
  const isError = hasErrorFlag || hasErrorText;

  const triggerId = name || 'dropdown-trigger';
  const helperId = isError ? `${triggerId}-error` : `${triggerId}-helper`;
  const helperRole = isError ? 'alert' : undefined;

  return (
    <div className={styles.dropdown}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
      )}

      <button
        type="button"
        className={clsx(styles.trigger, {
          [styles.error]: error,
        })}
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby={label ? name : undefined}
        id={name}
        aria-label={isOpen ? 'Закрыть список' : 'Открыть список'}
        aria-disabled={disabled}
      >
        <span className={styles.triggerText}>{getDisplayText()}</span>
        <ChevronDownIcon
          className={clsx(styles.chevron, isOpen && styles.rotated)}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className={styles.optionsPanel} // Панель с опциями
          role="listbox" // Указываем, что это список опций
          aria-multiselectable={mode === 'multiple'} // Указываем, что можно выбрать несколько опций (для чекбоксов)
          aria-labelledby={name} // Связываем с заголовком
        >
          {options.map((option) => (
            <div
              key={option.value}
              className={clsx(styles.option, { [styles.disabled]: option.disabled })}
              onClick={() => !option.disabled && toggleValue(option.value)}
              role="option" // Указываем, что это элемент выбора
              aria-selected={selectedValues.includes(option.value)} // Указываем, выбрана ли опция
              aria-disabled={option.disabled} // отмечаем недоступные опции
            >
              {mode === 'single' ? (
                <Radio
                  checked={selectedValues.includes(option.value)}
                  onChange={() => toggleValue(option.value)}
                  value={option.value}
                  label={option.label}
                />
              ) : (
                <Checkbox
                  checked={selectedValues.includes(option.value)}
                  onChange={() => toggleValue(option.value)}
                  disabled={option.disabled}
                >
                  {option.label} 
                </Checkbox>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Показываем error или helperText, но не оба одновременно */}
      {displayText && (
        <div
          id={helperId}
          className={clsx(styles.helperText, isError && styles.errorText)}
          role={helperRole}
        >
          {displayText}
        </div>
      )}
    </div>
  );
};