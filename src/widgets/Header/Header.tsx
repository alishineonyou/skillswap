// src/widgets/Header/Header.tsx
import { Logo } from '@/shared/ui/Logo';
import { Button } from '@/shared/ui/Button';
import { SearchInput } from './components/SearchInput';
// import { SkillDropMenu } from './components/SkillDropMenu';
import { Link } from '@/shared/ui/Link';
import { SkillsDropdownMenu } from './components/SkillsDropdownMenu'; 
import styles from './Header.module.css';
import { useNavigate } from 'react-router-dom';



export const Header = () => {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Logo isLink={true} />
        
        <ul className={styles.navList}>
          <li>
            <Link 
            to="/about" 
            className={styles.navLink}>
              О проекте
            </Link>
          </li>
          <li>
            <Link 
            to="/skills" 
            className={styles.navLink}>
              Все навыки 
            </Link>
            <img 
            src="/src/assets/chevron-down.svg" 
            alt="Раскрыть список навыков" 
            className={styles.chevronIcon}
            />
          </li>
        </ul>

        <div className={styles.input}>
            <SearchInput/>
        </div>
        
        
        {/* Кнопка смены темы */}
        <button 
          className={styles.moonButton}
          >
          <img 
          src="/src/assets/moon.svg" 
          alt="Переключить тему" 
          />
        </button>

        {/* Кнопки входа/регистрации */}
        <div className={styles.authButtons}>
          <Button 
          variant="secondary" 
          className={styles.loginButton}
          onClick={() => navigate('/login')}
          >
            Войти
          </Button>
          <Button 
          variant="primary" 
          className={styles.registerButton}
          onClick={() => navigate('/register')}
          >
            Зарегистрироваться
          </Button>
        </div>
      </nav>
    </header>
  );
};

