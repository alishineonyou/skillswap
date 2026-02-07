import React from 'react';
import { Logo } from '../../shared/ui/Logo';
import styles from './Footer.module.css';
import { Link } from 'react-router-dom';

// Получаем текущий год
const currentYear = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Логотип */}
        <Logo isLink={false} />

        {/* Блок с копирайтом */}
        <span className={styles.copyright}>
          Skillswap – {currentYear}
        </span>

        {/* Основное меню футера */}
        <div className={styles.footerLinks}>
          <div className={styles.col}>
            <ul>
              <li><Link to="/about">О проекте</Link></li>
              <li><Link to="/skills">Все навыки</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <ul>
              <li><Link to="/contacts">Контакты</Link></li>
              <li><Link to="/blog">Блог</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <ul>
              <li><Link to="/privacy">Политика конфиденциальности</Link></li>
              <li><Link to="/terms">Пользовательское соглашение</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
