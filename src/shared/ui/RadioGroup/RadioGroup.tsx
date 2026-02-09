import { Children, cloneElement, isValidElement, useId, useState } from 'react';

import styles from './RadioGroup.module.css';

type RadioGroupBaseProps = {
  name: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  error?: string;
  className?: string;
  children?: React.ReactNode;
  orientation?: 'vertical' | 'horizontal';
  required?: boolean;
};

export type RadioGroupProps = RadioGroupBaseProps &
  (
    | { value: string; defaultValue?: never }
    | { value?: never; defaultValue: string }
  );

export const RadioGroup = ({
  name,
  value: valueProp,
  defaultValue,
  onChange,
  label,
  error,
  className,
  children,
  orientation = 'vertical',
  required = false,
}: RadioGroupProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const errorId = useId();

  const isControlled = valueProp !== undefined;
  const selectedValue = isControlled ? valueProp : internalValue;

  const handleChange = (childValue: string, event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalValue(childValue);
    }
    onChange?.(childValue, event);
  };

  const childrenWithProps = Children.map(children, (child) => {
    if (isValidElement<{ value: string }>(child) && child.props.value !== undefined) {
      const childValue = child.props.value;
      return cloneElement(child, {
        name,
        checked: selectedValue === childValue,
        onChange: (val: string, e: React.ChangeEvent<HTMLInputElement>) =>
          handleChange(val, e),
      } as Partial<{ value: string; name: string; checked: boolean; onChange: (val: string, e: React.ChangeEvent<HTMLInputElement>) => void }>);
    }
    return child;
  });

  return (
    <fieldset
      className={`${styles.root} ${styles[orientation]} ${className ?? ''}`.trim()}
      role="radiogroup"
      aria-required={required}
      aria-invalid={!!error}
      aria-describedby={error ? errorId : undefined}
    >
      {label && (
        <legend className={styles.legend}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </legend>
      )}
      <div className={styles.options}>{childrenWithProps}</div>
      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </fieldset>
  );
};
