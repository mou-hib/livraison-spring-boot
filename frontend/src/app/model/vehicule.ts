// Same values as the Java enum TypeVehicule
export type TypeVehicule = 'VELO' | 'MOTO' | 'VOITURE';

// Same fields as the Java entity Vehicule (backend DS1)
export interface Vehicule {
  id?: number;
  immatriculation: string;   // unique
  type: TypeVehicule;
  capaciteKg: number;        // int (> 0)
}
