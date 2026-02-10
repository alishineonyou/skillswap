import { Logo } from '../../shared/ui/Logo';
import styles from './Footer.module.css';
import { Link } from 'react-router-dom';
// import { Link } from '../../shared/ui/Link'// компонент еще не создан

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
                <Link to="/about">О проекте</Link>
              </li>
              <li>
                <a href="#">Все навыки</a>
              </li>
            </div>

            <div className={styles.column}>
              <li>
                <a href="#">Контакты</a>
              </li>
              <li>
                <Link to="/blog">Блог</Link>
              </li>
            </div>

            <div className={styles.column}>
              <li>
                <a href="#">Политика конфиденциальности</a>
              </li>
              <li>
                <a href="#">Пользовательское соглашение</a>
              </li>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
