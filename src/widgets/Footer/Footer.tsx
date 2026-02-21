import { Logo } from '@shared/ui/Logo';
import styles from './Footer.module.css';
import { Link } from '@shared/ui/Link';
import { useAppDispatch } from '@/app/store/hooks';
import { openSkillsMenu } from '@/features/ui/slice';

interface FooterProps {
  copyrightText?: string; 
  showLogo?: boolean;     
}

// Данные для колонок ссылок
const navColumns: { 
  title: string; 
  items: { label: string; to: string; external?: boolean }[];
}[] = [
  {
    title: '1 колонка',
    items: [
      { label: 'О проекте', to: '/about' },
      { label: 'Все навыки', to: '/skills' },
    ],
  },
  {
    title: '2 колонка',
    items: [
      { label: 'Контакты', to: '/contacts' },
      { label: 'Блог', to: '/blog' },
    ],
  },
  {
    title: '3 колонка',
    items: [
      { label: 'Политика конфиденциальности', to: '/', external: true },
      { label: 'Пользовательское соглашение', to: '/', external: true },
    ],
  },
];

export const Footer = ({
  copyrightText = `Skillswap – ${new Date().getFullYear()}`,
  showLogo = true,
}: FooterProps) => {
  const dispatch = useAppDispatch();

  const handleSkillsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(openSkillsMenu());
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        {/* Блок с лого и копирайтом */}
        <div className={styles.logoSection}>
          {showLogo && <Logo isLink={true} />}
          <span
            className={styles.copyright}
            aria-label={`© ${copyrightText}`}
          >
            {copyrightText}
          </span>
        </div>

        {/* Блок с навигацией */}
        <nav aria-label="Нижняя навигация" className={styles.navSection}>
          {navColumns.map((column, colIndex) => (
            <ul key={colIndex} className={styles.column}>
              {column.items.map((item) => (
                <li key={item.to}>
                  {item.label === 'Все навыки' ? (
                    <a
                      href="/"
                      onClick={handleSkillsClick}
                      className={styles.navLink}
                      aria-label={item.label}
                    >
                      {item.label}
                    </a>
                  ) : item.external ? (
                    <a
                      href={item.to}
                      className={styles.navLink}
                      aria-label={item.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className={styles.navLink}
                      aria-label={item.label}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </nav>
      </div>
    </footer>
  );
};