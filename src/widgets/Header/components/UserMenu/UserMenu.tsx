import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/app/store/hooks';
import { selectUserById } from '@/features/users/slice';
import { useAvatar } from '@/shared/hooks/useAvatar';
import { UserDropdown } from './components/UserDropdown/UserDropdown';
import styles from './UserMenu.module.css';

interface UserMenuProps {
  user: {
    id: number;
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
  const persistedUser = useAppSelector((state) => selectUserById(state, user.id));

  const effectiveEmail = persistedUser?.email ?? user.email;
  const effectiveGender = persistedUser?.gender ?? user.gender;
  const effectiveName = persistedUser?.name ?? user.name;

  // Генерация аватара через DiceBear
  const avatarUrl = useAvatar({
    email: effectiveEmail || '',
    gender: effectiveGender,
    size: 48,
    avatarSeed: persistedUser?.avatarSeed ?? null,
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
    if (effectiveName) return effectiveName;
    if (effectiveEmail) return effectiveEmail.split('@')[0];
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
          width={24} 
          height={24}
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
          src="/src/assets/like.svg" 
          alt="" 
          width={24} 
          height={24}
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
          
          <span className={styles.userName}>{getUserName()}</span>

          <img
            src={avatarUrl}
            alt={`Аватар ${getUserName()}`}
            className={styles.avatar}
            width={48}
            height={48}
          />
    
        </button>

        {/* Выпадающее меню */}
        {isDropdownOpen && (
          <UserDropdown onClose={() => setIsDropdownOpen(false)} />
        )}
      </div>

    </div>
  );
};
