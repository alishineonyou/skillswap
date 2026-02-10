import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useState,
} from 'react';

import styles from './CheckboxGroup.module.css';

import type { CheckboxProps } from '@/shared/ui/Checkbox';

type Orientation = 'vertical' | 'horizontal' | 'grid';

interface BaseProps {
  label?: string;
  description?: string;
  error?: string;
  className?: string;
  children?: React.ReactNode;
  orientation?: Orientation;
  required?: boolean;
  disabled?: boolean;
  columns?: number; // only for grid
  showCounter?: boolean;
  maxSelections?: number;
}

export type CheckboxGroupProps = BaseProps &
  (
    | { value: string[]; defaultValue?: never }
    | { value?: string[]; defaultValue: string[] }
  ) & {
    name: string;
    onChange?: (
      values: string[],
      event: React.ChangeEvent<HTMLInputElement>
    ) => void;
  };

export const CheckboxGroup = (props: CheckboxGroupProps) => {
  const {
    label,
    description,
    error,
    className,
    children,
    required = false,
    disabled = false,
    orientation = 'vertical',
    columns = 2,
    showCounter = false,
    maxSelections,
    value: controlledValue,
    defaultValue,
    onChange,
    ...rest // <-- здесь лежит name, но мы его осознанно не пробрасываем в Checkbox
  } = props;

  const errorId = useId();
  const descriptionId = useId();

  const isControlled = controlledValue !== undefined;

  const [internalValue, setInternalValue] = useState<string[]>(
    defaultValue ?? []
  );

  const selectedValues = isControlled ? controlledValue! : internalValue;

  const handleChange = (
    childValue: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    let newValues = selectedValues.includes(childValue)
      ? selectedValues.filter((v) => v !== childValue)
      : [...selectedValues, childValue];

    if (maxSelections && newValues.length > maxSelections) {
      return;
    }

    if (!isControlled) {
      setInternalValue(newValues);
    }

    onChange?.(newValues, event);
  };

  const childrenWithProps = Children.map(children, (child) => {
    if (isValidElement<CheckboxProps>(child) && typeof child.props.value === 'string') {
      const childValue = child.props.value;

      return cloneElement(
        child,
        {
          checked: selectedValues.includes(childValue),
          onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
            handleChange(childValue, e),
          disabled,
        } satisfies Partial<CheckboxProps>
      );
    }

    return child;
  });

  return (
    <fieldset
      role="group"
      aria-required={required}
      aria-disabled={disabled}
      aria-invalid={!!error}
      aria-describedby={
        error ? errorId : description ? descriptionId : undefined
      }
      className={`${styles.root} ${styles[orientation]} ${className ?? ''}`.trim()}
      {...rest} // сохраняем совместимость с form libraries
    >
      {label && (
        <legend className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
          {showCounter && maxSelections && (
            <span className={styles.counter}>
              ({selectedValues.length}/{maxSelections})
            </span>
          )}
        </legend>
      )}

      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}

      <div
        className={styles.options}
        style={
          orientation === 'grid'
            ? { gridTemplateColumns: `repeat(${columns}, 1fr)` }
            : undefined
        }
      >
        {childrenWithProps}
      </div>

      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </fieldset>
  );
};
