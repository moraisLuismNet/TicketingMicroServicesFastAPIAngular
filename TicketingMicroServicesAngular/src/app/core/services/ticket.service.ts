import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Ticket,
  CreateTicketDTO,
  UpdateTicketDTO,
  UpdateTicketStatusDTO,
  TicketAttachment
} from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = `${environment.ticketsApiUrl}/tickets`;

  constructor(private http: HttpClient) {}

  getTickets(filters?: {
    status?: string;
    priority?: string;
    search?: string;
  }): Observable<Ticket[]> {
    let params = new HttpParams()
      .set('page', '1')
      .set('pageSize', '1000');

    if (filters) {
      if (filters.status) params = params.set('status', filters.status);
      if (filters.priority) params = params.set('priority', filters.priority);
      if (filters.search) params = params.set('search', filters.search);
    }

    return this.http.get<{ data: Ticket[]; total: number }>(this.apiUrl, { params })
      .pipe(map(res => res.data));
  }

  getMyTickets(): Observable<Ticket[]> {
    return this.http.get<{ data: Ticket[]; total: number }>(`${this.apiUrl}/my`, {
      params: new HttpParams().set('page', '1').set('pageSize', '1000')
    }).pipe(map(res => res.data));
  }

  assignTicket(id: number, agentId: number): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.apiUrl}/${id}/assign`, { agentId });
  }

  getTicketById(id: number): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/${id}`);
  }

  createTicket(data: CreateTicketDTO): Observable<Ticket> {
    return this.http.post<Ticket>(this.apiUrl, data);
  }

  updateTicket(id: number, data: UpdateTicketDTO): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/${id}`, data);
  }

  updateTicketStatus(id: number, data: UpdateTicketStatusDTO): Observable<Ticket> {
    return this.http.patch<Ticket>(`${this.apiUrl}/${id}/status`, data);
  }

  deleteTicket(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  uploadAttachment(ticketId: number, file: File): Observable<TicketAttachment> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<TicketAttachment>(`${this.apiUrl}/${ticketId}/attachments`, formData);
  }

  downloadAttachment(ticketId: number, attachmentId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${ticketId}/attachments/${attachmentId}`, { responseType: 'blob' });
  }
}
