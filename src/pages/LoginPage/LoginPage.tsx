import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LoginPage.module.css';
import illustration from './assets/login-illustration.svg';
import { useAuth } from '@/features/auth/hooks/useAuth';

import googleIcon from '../../assets/Google.svg';
import appleIcon from '../../assets/Apple.svg';
import eyeOpenIcon from '../../assets/eye.svg'; 
import eyeClosedIcon from '../../assets/eye-slash.svg'; 

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, error, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false); // Для отслеживания фокуса

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  // Редирект если уже авторизован
  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/profile');
    }
  }, [isAuthenticated, navigate]);

  const validate = useCallback(() => {
    const newErrors: typeof errors = {};

    if (!email.trim()) {
      newErrors.email = 'Email обязателен';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Некорректный email';
    }

    if (!password.trim()) {
      newErrors.password = 'Пароль обязателен';
    } else if (password.length < 8) {
      newErrors.password = 'Минимум 8 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [email, password]);

  const handleBlur = useCallback(() => {
    validate();
  }, [validate]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const success = await login({ email, password });

    if (success) {
      navigate('/profile');
    }
  }, [email, password, login, navigate, validate]);

  const handleGoogleLogin = () => {
    // TODO: Реализовать вход через Google
    console.log('Google login');
  };

  const handleAppleLogin = () => {
    // TODO: Реализовать вход через Apple
    console.log('Apple login');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handlePasswordFocus = () => {
    setIsPasswordFocused(true);
  };

  const handlePasswordBlur = () => {
    setIsPasswordFocused(false);
    handleBlur();
  };

  return (
    <div className={styles.wrapper}>
      {/* Левая колонка — форма */}
      <div className={styles.left}>
        {/* Кнопки входа через соцсети */}
        <div className={styles.socialButtons}>
          <button type="button" className={styles.socialButton} onClick={handleGoogleLogin}>
            <img src={googleIcon} alt="Google" />
            <span>Продолжить с Google</span>
          </button>

          <button type="button" className={styles.socialButton} onClick={handleAppleLogin}>
            <img src={appleIcon} alt="Apple" />
            <span>Продолжить с Apple</span>
          </button>
        </div>

        {/* Разделитель */}
        <div className={styles.divider}>
          <span>или</span>
        </div>

        {/* Форма входа по email */}
        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={handleBlur}
              placeholder="Введите email"
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </div>

          <div className={styles.field}>
            <label>Пароль</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={handlePasswordFocus}
                onBlur={handlePasswordBlur}
                placeholder="Введите пароль"  // Исправлено
              />
              <button
                type="button"
                className={styles.eye}
                onClick={togglePasswordVisibility}
                tabIndex={-1}
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
              >
                <img
                  src={showPassword ? eyeOpenIcon : eyeClosedIcon}
                  alt={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                  className={styles.eyeIcon}
                />
              </button>
            </div>
            {/* Показываем подсказку только когда поле в фокусе */}
            {isPasswordFocused && (
              <div className={styles.hint}>Пароль должен содержать не менее 8 знаков</div>
            )}
            {errors.password && <span className={styles.error}>{errors.password}</span>}
          </div>

          {error && <div className={styles.authError}>Неверный email или пароль</div>}

          <button type="submit" className={styles.primaryButton} disabled={isLoading}>
            {isLoading ? 'Входим...' : 'Далее'}
          </button>
        </form>
      </div>

      {/* Правая колонка — картинка и текст */}
      <div className={styles.right}>
        <img src={illustration} alt="Login illustration" />
        <h2 className={styles.welcomeTitle}>Добро пожаловать в SkillSwap!</h2>
        <p className={styles.description}>
          Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми
        </p>
      </div>
    </div>
  );
};