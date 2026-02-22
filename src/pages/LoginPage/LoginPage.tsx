import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LoginPage.module.css';
import illustration from './assets/login-illustration.svg';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

import googleIcon from '../../assets/Google.svg';
import appleIcon from '../../assets/Apple.svg';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, error, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false); // ← ДОБАВЛЕНО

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

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const success = await login({ email, password });

    if (success) {
      navigate('/profile');
    }
  }, [email, password, login, navigate, validate]);

  const handleGoogleLogin = () => {
    console.log('Google login');
  };

  const handleAppleLogin = () => {
    console.log('Apple login');
  };

  return (
    <div className={styles.wrapper}>
      {/* Левая колонка — форма */}
      <div className={styles.left}>
        {/* Кнопки входа через соцсети */}
        <div className={styles.socialButtons}>
          <Button
            variant="secondary"
            size="medium"
            fullWidth
            onClick={handleGoogleLogin}
            startIcon={<img src={googleIcon} alt="" />}
          >
            Продолжить с Google
          </Button>

          <Button
            variant="secondary"
            size="medium"
            fullWidth
            onClick={handleAppleLogin}
            startIcon={<img src={appleIcon} alt="" />}
          >
            Продолжить с Apple
          </Button>
        </div>

        {/* Разделитель */}
        <div className={styles.divider}>
          <span>или</span>
        </div>

        {/* Форма входа по email */}
        <form onSubmit={handleSubmit} noValidate>
          <Input
            type="email"
            label="Email"
            placeholder="Введите email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={validate}
            error={errors.email}
            fullWidth
          />

          <Input
            type={showPassword ? 'text' : 'password'}
            label="Пароль"
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={validate}
            onFocus={() => setIsPasswordFocused(true)}      // ← ДОБАВЛЕНО
            error={errors.password}
            helperText={
              isPasswordFocused && !errors.password          // ← ПОКАЗЫВАЕМ ТОЛЬКО В ФОКУСЕ
                ? "Пароль должен содержать не менее 8 знаков"
                : undefined
            }
            fullWidth
            endAdornment={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
              >
              </button>
            }
          />

          {error && <div className={styles.authError}>Неверный email или пароль</div>}

          <Button
            className={styles.submitButton} 
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            disabled={isLoading}
          >
            {isLoading ? 'Входим...' : 'Войти'}
          </Button>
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