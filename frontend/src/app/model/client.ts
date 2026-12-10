// Same fields as the Java entity Client (backend DS1)
export interface Client {
  id?: number;
  nom: string;
  email: string;             // unique
  telephone: string | null;  // optional
  adresse: string;
}
