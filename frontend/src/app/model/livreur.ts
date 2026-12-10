import { Vehicule } from './vehicule';

// Same fields as the Java entity Livreur (backend DS1)
export interface Livreur {
  id?: number;
  nom: string;
  telephone: string;
  disponible?: boolean;        // managed by the server (true when created)
  vehicule: Vehicule | null;   // @OneToOne, optional
}
