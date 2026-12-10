import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Livreur } from '../model/livreur';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LivreurService {
  private apiUrl = environment.apiUrl + '/livreurs';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Livreur[]> {
    return this.http.get<Livreur[]>(this.apiUrl);
  }

  getById(id: number): Observable<Livreur> {
    return this.http.get<Livreur>(`${this.apiUrl}/${id}`);
  }

  create(livreur: Livreur): Observable<Livreur> {
    return this.http.post<Livreur>(this.apiUrl, livreur);
  }

  update(id: number, livreur: Livreur): Observable<Livreur> {
    return this.http.put<Livreur>(`${this.apiUrl}/${id}`, livreur);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // GET /api/livreurs/disponibles -> drivers free to take an order
  getDisponibles(): Observable<Livreur[]> {
    return this.http.get<Livreur[]>(`${this.apiUrl}/disponibles`);
  }
}
