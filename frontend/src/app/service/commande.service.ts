import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Commande, StatutCommande } from '../model/commande';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CommandeService {
  private apiUrl = environment.apiUrl + '/commandes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Commande[]> {
    return this.http.get<Commande[]>(this.apiUrl);
  }

  getById(id: number): Observable<Commande> {
    return this.http.get<Commande>(`${this.apiUrl}/${id}`);
  }

  create(commande: Commande): Observable<Commande> {
    return this.http.post<Commande>(this.apiUrl, commande);
  }

  update(id: number, commande: Commande): Observable<Commande> {
    return this.http.put<Commande>(`${this.apiUrl}/${id}`, commande);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // GET /api/commandes/statut/{statut} -> orders with one status
  getByStatut(statut: StatutCommande): Observable<Commande[]> {
    return this.http.get<Commande[]>(`${this.apiUrl}/statut/${statut}`);
  }

  // --- Business actions (they change the status of the order) ---

  // PUT /api/commandes/{id}/assigner/{livreurId} : EN_ATTENTE -> EN_COURS
  assigner(id: number, livreurId: number): Observable<Commande> {
    return this.http.put<Commande>(`${this.apiUrl}/${id}/assigner/${livreurId}`, {});
  }

  // PUT /api/commandes/{id}/livrer : EN_COURS -> LIVREE
  livrer(id: number): Observable<Commande> {
    return this.http.put<Commande>(`${this.apiUrl}/${id}/livrer`, {});
  }

  // PUT /api/commandes/{id}/annuler : -> ANNULEE (stock is put back)
  annuler(id: number): Observable<Commande> {
    return this.http.put<Commande>(`${this.apiUrl}/${id}/annuler`, {});
  }
}
