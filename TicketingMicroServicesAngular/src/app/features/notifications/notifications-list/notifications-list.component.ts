import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../core/services/notification.service';
import { AuthService } from '../../../core/services/auth.service';
import { Notification } from '../../../core/models/notification.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-notifications-list',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './notifications-list.component.html',
  styleUrls: ['./notifications-list.component.css']
})
export class NotificationsListComponent implements OnInit {
  notifications: Notification[] = [];
  paginatedNotifications: Notification[] = [];
  isLoading = true;
  isAdmin = false;

  currentPage = 1;
  pageSize = 10;

  constructor(
    private notificationService: NotificationService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.isLoading = true;
    const request = this.isAdmin
      ? this.notificationService.getAllNotifications(1, 1000)
      : this.notificationService.getMyNotifications(1, 1000);

    request.subscribe({
      next: (response) => {
        this.notifications = response.data.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        this.updatePagination();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching notifications', error);
        this.isLoading = false;
      }
    });
  }

  updatePagination(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedNotifications = this.notifications.slice(startIndex, endIndex);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updatePagination();
  }

  markAsRead(notification: Notification): void {
    this.notificationService.markAsRead(notification.id).subscribe({
      next: (updated) => {
        notification.isRead = updated.isRead;
        notification.readAt = updated.readAt;
      },
      error: (error) => {
        console.error('Error marking notification as read', error);
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }
}
