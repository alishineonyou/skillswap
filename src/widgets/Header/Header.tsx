import { Logo } from '@/shared/ui/Logo';
import { Button } from '@/shared/ui/Button';
import { SearchInput } from './components/SearchInput';
import { Link } from '@/shared/ui/Link';
import { SkillsDropdownMenu } from './components/SkillsDropdownMenu';
import { UserMenu } from './components/UserMenu/UserMenu';
import { useAuth } from '@/features/auth/hooks/useAuth';
import styles from './Header.module.css';
import { useNavigate, useLocation } from 'react-router-dom'; 

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation(); 
  const { user, isAuthenticated } = useAuth();

  const handleLoginClick = () => {
    // Передаем текущий путь в state
    navigate('/login', { state: { from: location.pathname } });
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Logo isLink={true} />
        
        <ul className={styles.navList}>
          <li>
            <Link to="/about" className={styles.navLink}>
              О проекте
            </Link>
          </li>
          <li>
            <SkillsDropdownMenu />
          </li>
        </ul>

        <div className={styles.input}>
          <SearchInput />
        </div>
        
        {/* Кнопка смены темы */}
        <button className={styles.moonButton} aria-label="Переключить тему">
          <img src="/src/assets/moon.svg" alt="" />
        </button>

        {/* Динамическая часть: кнопки входа или меню пользователя */}
        <div className={styles.authSection}>
          {isAuthenticated() && user ? (
            <UserMenu user={user} />
          ) : (
            <div className={styles.authButtons}>
              <Button 
                variant="secondary" 
                className={styles.loginButton}
                onClick={handleLoginClick} 
              >
                Войти
              </Button>
              <Button 
                variant="primary" 
                className={styles.registerButton}
                onClick={handleRegisterClick}
              >
                Зарегистрироваться
              </Button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};