import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Client } from '../model/client';
import { Commande } from '../model/commande';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private apiUrl = environment.apiUrl + '/clients';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl);
  }

  getById(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${id}`);
  }

  create(client: Client): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }

  update(id: number, client: Client): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/${id}`, client);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // GET /api/clients/{id}/commandes -> order history of the client
  getCommandes(id: number): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiUrl}/${id}/commandes`);
  }

  // GET /api/clients/{id}/total-depense -> { clientId, totalDepense }
  getTotalDepense(id: number): Observable<{ clientId: number; totalDepense: number }> {
    return this.http.get<{ clientId: number; totalDepense: number }>(`${this.apiUrl}/${id}/total-depense`);
  }
}
