import type { InputHTMLAttributes } from 'react';

import styles from './checkbox.module.css';

export type CheckboxVariant = 'category' | 'subcategory';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  variant?: CheckboxVariant;
};

const buildClassName = (className?: string) => {
  return [styles.root, className].filter(Boolean).join(' ');
};

export const Checkbox = ({
  variant = 'subcategory',
  className,
  ...props
}: CheckboxProps) => {
  return (
    <label className={buildClassName(className)} data-variant={variant}>
      <input type="checkbox" className={styles.input} {...props} />
      <span className={styles.box} aria-hidden="true">
        <span className={styles.icon} />
      </span>
    </label>
  );
};

export const CategoryCheckbox = (props: Omit<CheckboxProps, 'variant'>) => {
  return <Checkbox variant="category" {...props} />;
};

export const SubcategoryCheckbox = (props: Omit<CheckboxProps, 'variant'>) => {
  return <Checkbox variant="subcategory" {...props} />;
};
