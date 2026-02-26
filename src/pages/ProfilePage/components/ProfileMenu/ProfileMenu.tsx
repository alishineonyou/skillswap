import { NavLink } from 'react-router-dom';
<<<<<<< HEAD
import clsx from 'clsx';
import { ProfileExchangesIcon } from '@/shared/ui/icons/ProfileExchangesIcon';
import { ProfileFavoritesIcon } from '@/shared/ui/icons/ProfileFavoritesIcon';
import { ProfilePersonalDataIcon } from '@/shared/ui/icons/ProfilePersonalDataIcon';
import { ProfileRequestsIcon } from '@/shared/ui/icons/ProfileRequestsIcon';
import { ProfileSkillsIcon } from '@/shared/ui/icons/ProfileSkillsIcon';
=======
import { Icon } from '@/shared/ui/Icon';
>>>>>>> develop
import styles from './ProfileMenu.module.css';

interface ProfileMenuProps {
  userSkillId: number | null;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  clsx(styles.item, isActive && styles.itemActive);

export const ProfileMenu = ({ userSkillId }: ProfileMenuProps) => {
  return (
    <nav className={styles.menu} aria-label="Меню профиля">
      <ul className={styles.list}>
        <li>
<<<<<<< HEAD
          <button type="button" className={clsx(styles.item, styles.itemDisabled)} disabled>
            <ProfileRequestsIcon className={styles.icon} aria-hidden="true" />
=======
          <button type="button" className={[styles.item, styles.itemDisabled].join(' ')} disabled>
            <Icon name="requests" size={24} className={styles.icon} aria-hidden="true" />
>>>>>>> develop
            <span>Заявки</span>
          </button>
        </li>

        <li>
<<<<<<< HEAD
          <button type="button" className={clsx(styles.item, styles.itemDisabled)} disabled>
            <ProfileExchangesIcon className={styles.icon} aria-hidden="true" />
=======
          <button type="button" className={[styles.item, styles.itemDisabled].join(' ')} disabled>
            <Icon name="exchanges" size={24} className={styles.icon} aria-hidden="true" />
>>>>>>> develop
            <span>Мои обмены</span>
          </button>
        </li>

        <li>
          <NavLink to="/favorites" className={navLinkClass}>
            <Icon name="like" size={24} className={styles.icon} aria-hidden="true" />
            <span>Избранное</span>
          </NavLink>
        </li>

        <li>
          {userSkillId ? (
            <NavLink to={`/skill/${userSkillId}`} className={navLinkClass}>
              <Icon name="skills" size={24} className={styles.icon} aria-hidden="true" />
              <span>Мой навык</span>
            </NavLink>
          ) : (
            <button
              type="button"
              className={clsx(styles.item, styles.itemDisabled)}
              disabled
            >
              <Icon name="skills" size={24} className={styles.icon} aria-hidden="true" />
              <span>Мой навык</span>
            </button>
          )}
        </li>

        <li>
          <NavLink to="/profile" className={navLinkClass} end>
            <Icon name="user" size={24} className={styles.icon} aria-hidden="true" />
            <span>Личные данные</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};