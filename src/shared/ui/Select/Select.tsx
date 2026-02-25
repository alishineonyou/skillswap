import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDownIcon } from '@/shared/ui/icons/ChevronDownIcon';

import styles from './Select.module.css';

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectProps = {
  options: SelectOption[];
  size?: 'short' | 'standard' | 'long';
  label?: string;
  labelClassName?: string;
  triggerClassName?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  unknownValuePlaceholder?: string;
  disabled?: boolean;
  error?: string;
  name?: string;
  id?: string;
  className?: string;
  valueClassName?: string;
};

const EMPTY_VALUE = '';

const getFirstEnabledOptionIndex = (options: SelectOption[]): number =>
  options.findIndex((option) => !option.disabled);

const getNextEnabledIndex = (
  options: SelectOption[],
  currentIndex: number,
  direction: 1 | -1
): number => {
  if (options.length === 0) {
    return -1;
  }

  let index = currentIndex;
  for (let attempt = 0; attempt < options.length; attempt += 1) {
    index = (index + direction + options.length) % options.length;
    if (!options[index]?.disabled) {
      return index;
    }
  }

  return -1;
};

export const Select = ({
  options,
  size = 'standard',
  label,
  labelClassName,
  triggerClassName,
  value,
  defaultValue,
  onChange,
  placeholder = 'Выберите значение',
  unknownValuePlaceholder = 'Значение не найдено',
  disabled = false,
  error,
  name,
  id,
  className,
  valueClassName,
}: SelectProps) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? EMPTY_VALUE);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const generatedId = useId();
  const selectId = id ?? generatedId;
  const listboxId = `${selectId}-listbox`;
  const errorId = `${selectId}-error`;

  const rootRef = useRef<HTMLDivElement>(null);

  const selectedValue = isControlled ? (value ?? EMPTY_VALUE) : internalValue;

  const selectedOption = useMemo(
    () => options.find((option) => option.value === selectedValue),
    [options, selectedValue]
  );

  const isUnknownControlledValue = isControlled && selectedValue !== EMPTY_VALUE && !selectedOption;

  useEffect(() => {
    if (isControlled) {
      return;
    }

    if (
      internalValue !== EMPTY_VALUE &&
      !options.some((option) => option.value === internalValue)
    ) {
      setInternalValue(EMPTY_VALUE);
    }
  }, [isControlled, internalValue, options]);

  useEffect(() => {
    if (disabled) {
      setIsOpen(false);
    }
  }, [disabled]);

  useEffect(() => {
    if (!isOpen || disabled) {
      return;
    }

    const handlePointerDownOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDownOutside);

    return () => {
      document.removeEventListener('mousedown', handlePointerDownOutside);
    };
  }, [disabled, isOpen]);

  const updateValue = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  const openList = () => {
    if (disabled || options.length === 0) {
      return;
    }

    const selectedIndex = selectedOption
      ? options.findIndex((option) => option.value === selectedOption.value)
      : -1;
    const startIndex = selectedIndex >= 0 ? selectedIndex : getFirstEnabledOptionIndex(options);

    setActiveIndex(startIndex);
    setIsOpen(true);
  };

  const closeList = () => {
    setIsOpen(false);
  };

  const toggleList = () => {
    if (isOpen) {
      closeList();
      return;
    }

    openList();
  };

  const selectOption = (option: SelectOption) => {
    if (option.disabled) {
      return;
    }

    updateValue(option.value);
    closeList();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    if (event.key === 'Tab') {
      closeList();
      return;
    }

    if (event.key === 'Escape') {
      if (isOpen) {
        event.preventDefault();
        closeList();
      }
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();

      if (!isOpen) {
        openList();
        return;
      }

      const direction: 1 | -1 = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((prev) => {
        const baseIndex = prev >= 0 ? prev : getFirstEnabledOptionIndex(options);
        return getNextEnabledIndex(options, baseIndex, direction);
      });

      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();

      if (!isOpen) {
        openList();
        return;
      }

      if (activeIndex >= 0 && options[activeIndex] && !options[activeIndex].disabled) {
        selectOption(options[activeIndex]);
      } else {
        closeList();
      }
    }
  };

  const triggerLabel = selectedOption
    ? selectedOption.label
    : isUnknownControlledValue
      ? unknownValuePlaceholder
      : placeholder;

  const triggerClasses = [
    styles.trigger,
    triggerClassName ?? '',
    isOpen ? styles.triggerOpen : '',
    disabled ? styles.triggerDisabled : '',
    error ? styles.triggerError : '',
  ]
    .filter(Boolean)
    .join(' ');

  const rootClasses = [styles.root, isOpen ? styles.rootOpen : '', className ?? '']
    .filter(Boolean)
    .join(' ');
  const sizeClass = styles[`size_${size}`];

  return (
    <div ref={rootRef} className={[rootClasses, sizeClass].filter(Boolean).join(' ')}>
      {name ? (
        <input type="hidden" name={name} value={selectedOption?.value ?? EMPTY_VALUE} />
      ) : null}

      {label ? (
        <label
          className={[styles.label, labelClassName ?? ''].filter(Boolean).join(' ')}
          htmlFor={selectId}
        >
          {label}
        </label>
      ) : null}

      <div className={styles.field}>
        <button
          id={selectId}
          type="button"
          role="combobox"
          className={triggerClasses}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-expanded={isOpen}
          aria-activedescendant={
            isOpen && activeIndex >= 0 ? `${selectId}-option-${activeIndex}` : undefined
          }
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          aria-disabled={disabled}
          disabled={disabled}
          onClick={toggleList}
          onKeyDown={handleTriggerKeyDown}
        >
          <span
            className={[
              styles.value,
              valueClassName ?? '',
              !selectedOption && !isUnknownControlledValue ? styles.valuePlaceholder : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {triggerLabel}
          </span>
          <span
            className={[styles.chevron, isOpen ? styles.chevronOpen : ''].filter(Boolean).join(' ')}
            aria-hidden="true"
          >
            <ChevronDownIcon className={styles.chevronIcon} />
          </span>
        </button>

        {isOpen && (
          <div id={listboxId} role="listbox" className={styles.listbox} aria-labelledby={selectId}>
            {options.map((option, index) => {
              const isSelected = selectedOption?.value === option.value;
              const isActive = activeIndex === index;

              return (
                <button
                  id={`${selectId}-option-${index}`}
                  key={option.value}
                  type="button"
                  role="option"
                  className={[
                    styles.option,
                    isSelected ? styles.optionSelected : '',
                    isActive ? styles.optionActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-selected={isSelected}
                  aria-disabled={Boolean(option.disabled)}
                  disabled={option.disabled}
                  tabIndex={-1}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectOption(option)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
};
