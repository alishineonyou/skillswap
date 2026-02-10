import { Logo } from '@/shared/ui/Logo';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
// import { Link } from '../../shared/ui/Link'// компонент еще не создан
import styles from './Header.module.css';


const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Logo isLink={true} />
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <a href="/about" className={styles.navLink}>
              О проекте
            </a>
          </li>
          <li className={styles.navItem}>
            <a href="/skills" className={styles.navLink}>
              Все навыки 
            </a>
            <img src="/src/assets/chevron-down.svg" alt="Раскрыть список навыков" />
          </li>
        </ul>

        <Input />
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