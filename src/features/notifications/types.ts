export type NotificationType = 'exchange_offer' | 'exchange_accepted' | 'exchange_rejected';

export interface Notification {
  id: string;
  type: NotificationType;
  userId: number;
  fromUserId: number;
  fromUserName: string;
  exchangeId?: string;
  skillId?: number;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationsState {
  items: Notification[];
  unreadCount: number;
  isLoading: boolean;
}

export interface NotificationsStorage {
  version: number;
  updatedAt: string;
  data: Notification[];
}
