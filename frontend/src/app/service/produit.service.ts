import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../model/produit';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProduitService {
  private apiUrl = environment.apiUrl + '/produits';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.apiUrl);
  }

  getById(id: number): Observable<Produit> {
    return this.http.get<Produit>(`${this.apiUrl}/${id}`);
  }

  create(produit: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.apiUrl, produit);
  }

  update(id: number, produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.apiUrl}/${id}`, produit);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // GET /api/produits/stock-faible?seuil=5
  getStockFaible(seuil: number): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/stock-faible`, { params: { seuil } });
  }

  // GET /api/produits/categorie/{nom} -> products of one category
  getByCategorie(nom: string): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/categorie/${encodeURIComponent(nom)}`);
  }
}
