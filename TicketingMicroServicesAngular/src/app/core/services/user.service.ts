import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.usersApiUrl}/users`;

  constructor(private http: HttpClient) {}

  getUsers(role?: UserRole): Observable<User[]> {
    let params = new HttpParams();
    if (role !== undefined) {
      params = params.set('role', role.toString());
    }
    return this.http.get<User[]>(this.apiUrl, { params });
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
}
