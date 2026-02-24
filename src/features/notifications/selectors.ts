import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { Notification } from './types';

const selectNotificationItems = (state: RootState): Notification[] =>
  state.notifications?.items ?? [];

export const selectUnreadCount = (state: RootState): number =>
  state.notifications?.unreadCount ?? 0;

export const selectUnreadNotifications = createSelector(
  [selectNotificationItems],
  (items): Notification[] => items.filter((n) => !n.isRead)
);

export const selectReadNotifications = createSelector(
  [selectNotificationItems],
  (items): Notification[] => items.filter((n) => n.isRead)
);

export const selectFirstUnreadNotification = createSelector(
  [selectNotificationItems],
  (items): Notification | undefined => items.find((n) => !n.isRead)
);
