import { Logo } from '@shared/ui/Logo';
import styles from './Footer.module.css';
import { Link } from '@shared/ui/Link';

// Получаем текущий год
const currentYear = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Блок с лого и копирайтом */}
        <div className={styles.logoSection}>
          <Logo isLink={false} />
          <span className={styles.copyright}>Skillswap – {currentYear}</span>
        </div>

        {/* Блок с навигацией */}
        <div className={styles.navSection}>
            <div className={styles.column}>
              <li>
                <Link 
                to="/about"
                className={styles.navLink}
                >О проекте</Link>
              </li>
              <li>
                <Link 
                to="/skills" 
                className={styles.navLink}
                >Все навыки</Link>
              </li>
            </div>

            <div className={styles.column}>
              <li>
                <Link 
                to="/contacts"
                className={styles.navLink}
                >Контакты</Link>
              </li>
              <li>
                <Link to="/blog" className={styles.navLink}>Блог</Link>
              </li>
            </div>

            <div className={styles.column}>
              <li>
                <a href="#" className={styles.navLink}>Политика конфиденциальности</a>
              </li>
              <li>
                <a href="#" className={styles.navLink}>Пользовательское соглашение</a>
              </li>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
