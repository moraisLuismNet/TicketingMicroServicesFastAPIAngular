export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  isRead: boolean;
  readAt?: string;
  status: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
  userName?: string;
}

export interface NotificationsResponse {
  data: Notification[];
  total: number;
}
