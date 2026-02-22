import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAvatar } from '@/shared/hooks/useAvatar';
import { UserDropdown } from './components/UserDropdown/UserDropdown';
import styles from './UserMenu.module.css';

interface UserMenuProps {
  user: {
    email: string;
    gender?: 'male' | 'female' | 'other';
    name?: string;
  };
}

export const UserMenu = ({ user }: UserMenuProps) => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  // Генерация аватара через DiceBear
  const avatarUrl = useAvatar({
    email: user?.email || '',
    gender: user?.gender,
    size: 32
  });

  // Закрытие по клику вне меню
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Закрытие по Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Открытие модального окна уведомлений (заглушка)
  const handleNotificationsClick = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
  };

  // Переход на избранное
  const handleFavoritesClick = () => {
    navigate('/favorites');
  };

  // Получаем имя пользователя
  const getUserName = () => {
    if (user?.name) return user.name;
    if (user?.email) return user.email.split('@')[0];
    return 'Пользователь';
  };

  return (
    <div className={styles.userMenu} ref={menuRef}>
      {/* Иконка уведомлений (колокольчик) */}
      <button
        className={styles.iconButton}
        onClick={handleNotificationsClick}
        aria-label="Уведомления"
        title="Уведомления"
      >
        <img 
          src="/src/assets/notification.svg" 
          alt="" 
          width={20} 
          height={20}
          className={styles.icon}
        />
      </button>

      {/* Иконка избранного (сердечко) */}
      <button
        className={styles.iconButton}
        onClick={handleFavoritesClick}
        aria-label="Избранное"
        title="Избранное"
      >
        <img 
          src="/src/assets/heart.svg" 
          alt="" 
          width={20} 
          height={20}
          className={styles.icon}
        />
      </button>

      {/* Имя и аватар - открывает выпадающее меню */}
      <div className={styles.userInfo}>
        <button
          className={styles.userButton}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          aria-label="Меню пользователя"
          aria-expanded={isDropdownOpen}
          aria-haspopup="true"
          title="Меню пользователя"
        >
          <img
            src={avatarUrl}
            alt={`Аватар ${getUserName()}`}
            className={styles.avatar}
            width={32}
            height={32}
          />
          <span className={styles.userName}>{getUserName()}</span>
          <img 
            src="/src/assets/chevron-down.svg" 
            alt="" 
            width={16} 
            height={16}
            className={`${styles.chevron} ${isDropdownOpen ? styles.chevronUp : ''}`}
          />
        </button>

        {/* Выпадающее меню */}
        {isDropdownOpen && (
          <UserDropdown onClose={() => setIsDropdownOpen(false)} />
        )}
      </div>

      {/* Модальное окно уведомлений (заглушка) */}
      {isNotificationsOpen && (
        <div 
          className={styles.notificationsModal}
          role="dialog"
          aria-label="Окно уведомлений"
        >
          <div className={styles.notificationsHeader}>
            <h3>Уведомления</h3>
            <button 
              className={styles.closeButton}
              onClick={() => setIsNotificationsOpen(false)}
              aria-label="Закрыть окно уведомлений"
              title="Закрыть"
            >
              <img 
                src="/src/assets/cross.svg" 
                alt="" 
                width={16} 
                height={16}
              />
            </button>
          </div>
          <div className={styles.notificationsContent}>
            <p>У вас пока нет уведомлений</p>
          </div>
        </div>
      )}
    </div>
  );
};