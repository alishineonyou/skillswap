import { useId } from 'react';

import styles from './Radio.module.css';

export interface RadioProps {
  name?: string;
  value: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  description?: string;
  className?: string;
  id?: string;
}

export const Radio = ({
  name,
  value,
  checked,
  defaultChecked,
  onChange,
  label,
  description,
  className,
  id: idProp,
}: RadioProps) => {
  const generatedId = useId();
  const id = idProp ?? generatedId;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(value, event);
  };

  return (
    <div className={`${styles.root} ${className ?? ''}`.trim()}>
      <label className={styles.clickArea} htmlFor={id}>
        <input
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={handleChange}
          className={styles.input}
          aria-label={label ?? value}
          aria-describedby={description ? `${id}-description` : undefined}
        />
        <span className={styles.indicator} aria-hidden="true" />
      </label>
      <span className={styles.content}>
        {(label ?? value) && <span className={styles.labelText}>{label ?? value}</span>}
        {description && (
          <span id={`${id}-description`} className={styles.description}>
            {description}
          </span>
        )}
      </span>
    </div>
  );
};
