// src/widgets/Header/Header.tsx
import { Logo } from '@/shared/ui/Logo';
import { Button } from '@/shared/ui/Button';
import { SearchInput } from './components/SearchInput';
import { Link } from '@/shared/ui/Link';
import { SkillsDropdownMenu } from './components/SkillsDropdownMenu'; 
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Logo isLink={true} />
        
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link to="/about" className={styles.navLink}>
              О проекте
            </Link>
          </li>
          
          <li className={styles.navItem}>
            <SkillsDropdownMenu />
          </li>
        </ul>

        <SearchInput />
        
        <button className={styles.moonButton}>
          <img src="/src/assets/moon.svg" alt="Переключить тему" />
        </button>
        
        <div className={styles.authButtons}>
          <Button variant="secondary" className={styles.loginButton}>
            Войти
          </Button>
          <Button variant="primary" className={styles.registerButton}>
            Зарегистрироваться
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Header;