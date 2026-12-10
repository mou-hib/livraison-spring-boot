import { Client } from './client';
import { Livreur } from './livreur';
import { Produit } from './produit';

// Same values as the Java enum StatutCommande
export type StatutCommande = 'EN_ATTENTE' | 'EN_COURS' | 'LIVREE' | 'ANNULEE';

// Same fields as the Java entity LigneCommande (one product in an order)
export interface LigneCommande {
  id?: number;
  quantite: number;          // int (> 0)
  prixUnitaire?: number;     // copied by the server from the product price
  produit: Produit;
}

// Same fields as the Java entity Commande (backend DS1)
// The fields with "?" are filled by the server when the order is created.
export interface Commande {
  id?: number;
  dateCommande?: string;     // LocalDateTime -> ISO text, e.g. "2026-12-10T21:30:00"
  statut?: StatutCommande;   // always EN_ATTENTE when created
  adresseLivraison: string;
  client: Client;
  livreur?: Livreur | null;  // empty until a driver is assigned
  lignes: LigneCommande[];
}
