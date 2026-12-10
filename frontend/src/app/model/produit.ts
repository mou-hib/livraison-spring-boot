import { Categorie } from './categorie';

// Same fields as the Java entity Produit (backend DS1)
export interface Produit {
  id?: number;
  nom: string;
  prix: number;              // double  (> 0)
  stock: number;             // int     (>= 0)
  categories: Categorie[];   // @ManyToMany
}
