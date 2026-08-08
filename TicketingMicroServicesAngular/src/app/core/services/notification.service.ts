import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Notification, NotificationsResponse } from '../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = `${environment.notificationsApiUrl}/notifications`;

  constructor(private http: HttpClient) {}

  getMyNotifications(page = 1, pageSize = 10): Observable<NotificationsResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<NotificationsResponse>(`${this.apiUrl}/my`, { params });
  }

  getAllNotifications(page = 1, pageSize = 10): Observable<NotificationsResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<NotificationsResponse>(`${this.apiUrl}/all`, { params });
  }

  markAsRead(id: number): Observable<Notification> {
    return this.http.patch<Notification>(`${this.apiUrl}/${id}/read`, {});
  }
}
