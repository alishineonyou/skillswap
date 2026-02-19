import { useEffect, useRef } from 'react';
import type { InputHTMLAttributes } from 'react';

import styles from './checkbox.module.css';

export type CheckboxVariant = 'category' | 'subcategory';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  variant?: CheckboxVariant;
  indeterminate?: boolean;
  label?: string; // добавлен пропс label
};

export const Checkbox = ({
  variant = 'subcategory',
  className,
  indeterminate = false,
  label: labelText, // переименовали пропс в labelText
  children,
  ...props
}: CheckboxProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const label = (
    <label
      className={`${styles.clickArea} ${className ?? ''}`.trim()}
      data-variant={variant}
      data-indeterminate={indeterminate || undefined}
    >
      <input
        ref={inputRef}
        type="checkbox"
        className={styles.input}
        {...props}
      />
      <span className={styles.box} aria-hidden="true">
        <span className={styles.icon} />
      </span>
    </label>
  );

  if (children != null) {
    return (
      <div className={styles.root}>
        {label}
        <span className={styles.content}>{children}</span>
      </div>
    );
  }

  return label;
};

export const CategoryCheckbox = (props: Omit<CheckboxProps, 'variant'>) => {
  return <Checkbox variant="category" {...props} />;
};

export const SubcategoryCheckbox = (props: Omit<CheckboxProps, 'variant'>) => {
  return <Checkbox variant="subcategory" {...props} />;
};
