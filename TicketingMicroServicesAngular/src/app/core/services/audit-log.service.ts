import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuditLog } from '../models/audit-log.model';

@Injectable({
  providedIn: 'root'
})
export class AuditLogService {
  private apiUrl = `${environment.auditLogsApiUrl}/audit-logs`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<AuditLog[]> {
    return this.http.get<{ data: AuditLog[]; total: number }>(this.apiUrl, {
      params: { page: '1', pageSize: '1000' }
    }).pipe(map(res => res.data));
  }

  getByEntity(entityName: string, recordId: number): Observable<AuditLog[]> {
    return this.http.get<AuditLog[]>(`${this.apiUrl}/${entityName}/${recordId}`);
  }
}
