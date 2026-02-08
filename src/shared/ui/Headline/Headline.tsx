import React from 'react';
import styles from './Headline.module.css';

/**
 * Допустимые уровни заголовков (HTML-семантика)
 */
type HeadlineLevel = 1 | 2 | 3 | 4 | 5 | 6;

const LEVEL_TO_TAG: Record<HeadlineLevel, React.ElementType> = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
  5: 'h5',
  6: 'h6',
};

export interface HeadlineProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /**
   * Семантический уровень заголовка
   */
  level?: HeadlineLevel;

  /**
   * Дополнительный элемент справа (опционально)
   */
  action?: React.ReactNode;

  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

export const Headline = ({
  level = 2,
  action,
  className = '',
  ariaLabel,
  children,
  ...rest
}: HeadlineProps) => {
  const Tag = LEVEL_TO_TAG[level];

  const classes = [
    styles.root,
    styles[`level-${level}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.wrapper}>
      <Tag className={classes} aria-label={ariaLabel} {...rest}>
        {children}
      </Tag>

      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
};
