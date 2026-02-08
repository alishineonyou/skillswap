import React, {
  forwardRef,
  useId,
  useState,
  InputHTMLAttributes,
} from 'react';

import styles from './Input.module.css';

export type InputVariant = 'default' | 'filled' | 'outline';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
  error?: boolean | string;
  success?: boolean;
  fullWidth?: boolean;
  label?: string;
  helperText?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  isLoading?: boolean;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    variant = 'default',
    error = false,
    success = false,
    disabled = false,
    fullWidth = true,
    label,
    helperText,
    startAdornment,
    endAdornment,
    isLoading = false,
    className,
    wrapperClassName,
    type = 'text',
    value,
    onChange,
    id,
    ...rest
  } = props;

  const generatedId = useId();
  const inputId = id ?? generatedId;

  const [showPassword, setShowPassword] = useState(false);

  const isError = Boolean(error);
  const isSuccess = !isError && success;

  const helper = typeof error === 'string' ? error : helperText ?? '';

  const isPassword = type === 'password';
  const actualType = isPassword && showPassword ? 'text' : type;

  const showClearBtn =
    !disabled &&
    !isLoading &&
    endAdornment == null &&
    value != null &&
    value !== '';

  const handleClear = () => {
    if (!ref || typeof ref === 'function') {
      // fallback - просто вызвать onChange
      onChange?.({
        target: { value: '' },
      } as React.ChangeEvent<HTMLInputElement>);
      return;
    }

    const inputEl = ref.current;
    if (!inputEl) return;

    const nativeSetter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    )?.set;

    nativeSetter?.call(inputEl, '');
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    inputEl.focus();
  };

  const wrapperClasses = [
    styles.inputWrapper,
    fullWidth ? styles.fullWidth : '',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const containerClasses = [
    styles.inputContainer,
    styles[`variant_${variant}`],
    isError ? styles.inputError : '',
    isSuccess ? styles.inputSuccess : '',
    disabled ? styles.inputDisabled : '',
    isLoading ? styles.inputLoading : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label htmlFor={inputId} className={styles.inputLabel}>
          {label}
        </label>
      )}

      <div className={containerClasses}>
        {startAdornment && (
          <div className={styles.inputAdornmentStart}>
            {startAdornment}
          </div>
        )}

        <input
          id={inputId}
          ref={ref}
          type={actualType}
          disabled={disabled}
          value={value}
          onChange={onChange}
          className={styles.inputField}
          aria-invalid={isError || undefined}
          aria-busy={isLoading || undefined}
          aria-describedby={helper ? `${inputId}-helper` : undefined}
          {...rest}
        />

        <div className={styles.inputAdornmentEnd}>
          {/* Лоадер */}
          {isLoading && <div className={styles.inputSpinner} />}

          {/* Очистка */}
          {showClearBtn && (
            <button
              type="button"
              className={styles.inputIconButton}
              onClick={handleClear}
            >
              ✕
            </button>
          )}

          {/* Переключение пароля */}
          {isPassword && !disabled && (
            <button
              type="button"
              className={styles.inputIconButton}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {/* TODO: Пока в проект не добавлены нужные иконки, потом заменить */}
              {showPassword ? '🙈' : '👁️'}
            </button>
          )}

          {endAdornment}
        </div>
      </div>

      {(helper || isError) && (
        <p
          id={`${inputId}-helper`}
          className={[
            styles.inputHelper,
            isError ? styles.helperError : '',
            isSuccess ? styles.helperSuccess : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {helper}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
