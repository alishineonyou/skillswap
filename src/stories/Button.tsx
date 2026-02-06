import React from 'react';

import './button.css';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
type ButtonSize = 'small' | 'medium' | 'large';

type ButtonOwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  startIcon?: React.ReactNode;
  as?: 'button' | 'a';
  children: React.ReactNode;
  className?: string;
};

type ButtonAsButton = ButtonOwnProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
    href?: never;
  };

type ButtonAsAnchor = ButtonOwnProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

/** Primary UI component for user interaction */
export const Button = (props: ButtonProps) => {
  const {
    variant = 'primary',
    size = 'medium',
    fullWidth = false,
    disabled = false,
    isLoading = false,
    startIcon,
    as = 'button',
    href,
    children,
    className,
    onClick,
    onKeyDown,
    ...rest
  } = props;

  const isDisabled = disabled || isLoading;
  const classes = [
    'storybook-button',
    `storybook-button--${variant}`,
    `storybook-button--${size}`,
    fullWidth ? 'storybook-button--fullWidth' : '',
    isDisabled ? 'storybook-button--disabled' : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ');

  if (as === 'a') {
    const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
      if (isDisabled) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      onClick?.(event);
    };

    const handleKeyDown: React.KeyboardEventHandler<HTMLAnchorElement> = (
      event
    ) => {
      if (isDisabled) {
        event.preventDefault();
        return;
      }
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        (event.currentTarget as HTMLAnchorElement).click();
      }
      onKeyDown?.(event);
    };

    return (
      <a
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        className={classes}
        href={isDisabled ? undefined : href}
        aria-disabled={disabled || undefined}
        aria-busy={isLoading || undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={isDisabled ? -1 : rest.tabIndex}
      >
        {startIcon ? (
          <span className="storybook-button__icon">{startIcon}</span>
        ) : null}
        <span className="storybook-button__content">{children}</span>
      </a>
    );
  }

  return (
    <button
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      className={classes}
      type={(rest as React.ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
      disabled={isDisabled}
      aria-disabled={disabled || undefined}
      aria-busy={isLoading || undefined}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      {startIcon ? (
        <span className="storybook-button__icon">{startIcon}</span>
      ) : null}
      <span className="storybook-button__content">{children}</span>
    </button>
  );
};
