import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAppSelector } from '@/app/store/hooks';
import { selectUnreadNotifications } from '@/features/notifications';
import { Header } from '@/widgets/Header';
import { Footer } from '@/widgets/Footer';
import { NotificationToast } from '@/widgets/Notifications';
import styles from './Layout.module.css';

/** Id уведомлений, которые уже закрыли из тоста (без пометки «прочитано») - не показываем их в тосте снова */
export const Layout = () => {
  const unread = useAppSelector(selectUnreadNotifications);
  const [dismissedFromToastIds, setDismissedFromToastIds] = useState<string[]>([]);

  const firstUnreadToShow = unread.filter((n) => !dismissedFromToastIds.includes(n.id))[0];

  useEffect(() => {
    setDismissedFromToastIds((prev) => prev.filter((id) => unread.some((n) => n.id === id)));
  }, [unread]);

  const handleToastClose = (notificationId: string) => {
    setDismissedFromToastIds((prev) => [...prev, notificationId]);
  };

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.layout__main}>
        <Outlet />
      </main>
      <Footer />
      {firstUnreadToShow && (
        <NotificationToast notification={firstUnreadToShow} onClose={handleToastClose} />
      )}
    </div>
  );
};
