import { NavLink } from 'react-router-dom';
import { ProfileExchangesIcon } from '@/shared/ui/icons/ProfileExchangesIcon';
import { ProfileFavoritesIcon } from '@/shared/ui/icons/ProfileFavoritesIcon';
import { ProfilePersonalDataIcon } from '@/shared/ui/icons/ProfilePersonalDataIcon';
import { ProfileRequestsIcon } from '@/shared/ui/icons/ProfileRequestsIcon';
import { ProfileSkillsIcon } from '@/shared/ui/icons/ProfileSkillsIcon';
import styles from './ProfileMenu.module.css';

interface ProfileMenuProps {
  userSkillId: number | null;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [styles.item, isActive ? styles.itemActive : ''].filter(Boolean).join(' ');

export const ProfileMenu = ({ userSkillId }: ProfileMenuProps) => {
  return (
    <nav className={styles.menu} aria-label="Меню профиля">
      <ul className={styles.list}>
        <li>
          <button type="button" className={[styles.item, styles.itemDisabled].join(' ')} disabled>
            <ProfileRequestsIcon className={styles.icon} aria-hidden="true" />
            <span>Заявки</span>
          </button>
        </li>

        <li>
          <button type="button" className={[styles.item, styles.itemDisabled].join(' ')} disabled>
            <ProfileExchangesIcon className={styles.icon} aria-hidden="true" />
            <span>Мои обмены</span>
          </button>
        </li>

        <li>
          <NavLink to="/favorites" className={navLinkClass}>
            <ProfileFavoritesIcon className={styles.icon} aria-hidden="true" />
            <span>Избранное</span>
          </NavLink>
        </li>

        <li>
          {userSkillId ? (
            <NavLink to={`/skill/${userSkillId}`} className={navLinkClass}>
              <ProfileSkillsIcon className={styles.icon} aria-hidden="true" />
              <span>Мой навык</span>
            </NavLink>
          ) : (
            <button
              type="button"
              className={[styles.item, styles.itemDisabled].join(' ')}
              disabled
            >
              <ProfileSkillsIcon className={styles.icon} aria-hidden="true" />
              <span>Мой навык</span>
            </button>
          )}
        </li>

        <li>
          <NavLink to="/profile" className={navLinkClass} end>
            <ProfilePersonalDataIcon className={styles.icon} aria-hidden="true" />
            <span>Личные данные</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};
