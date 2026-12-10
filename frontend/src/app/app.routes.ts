import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CategorieListComponent } from './components/categorie-list/categorie-list.component';
import { CategorieFormComponent } from './components/categorie-form/categorie-form.component';
import { CategorieDetailsComponent } from './components/categorie-details/categorie-details.component';
import { ProduitListComponent } from './components/produit-list/produit-list.component';
import { ProduitFormComponent } from './components/produit-form/produit-form.component';
import { ProduitDetailsComponent } from './components/produit-details/produit-details.component';
import { ClientListComponent } from './components/client-list/client-list.component';
import { ClientFormComponent } from './components/client-form/client-form.component';
import { ClientDetailsComponent } from './components/client-details/client-details.component';
import { VehiculeListComponent } from './components/vehicule-list/vehicule-list.component';
import { VehiculeFormComponent } from './components/vehicule-form/vehicule-form.component';
import { VehiculeDetailsComponent } from './components/vehicule-details/vehicule-details.component';
import { LivreurListComponent } from './components/livreur-list/livreur-list.component';
import { LivreurFormComponent } from './components/livreur-form/livreur-form.component';
import { LivreurDetailsComponent } from './components/livreur-details/livreur-details.component';
import { CommandeListComponent } from './components/commande-list/commande-list.component';
import { CommandeFormComponent } from './components/commande-form/commande-form.component';
import { CommandeDetailsComponent } from './components/commande-details/commande-details.component';

// Same pattern for each entity:  list  |  /new = add  |  /:id = details  |  /:id/edit = edit
// ("new" is written BEFORE ":id", otherwise "new" would be read as an id)
export const routes: Routes = [
  { path: '', component: HomeComponent },

  { path: 'categories', component: CategorieListComponent },
  { path: 'categories/new', component: CategorieFormComponent },
  { path: 'categories/:id', component: CategorieDetailsComponent },
  { path: 'categories/:id/edit', component: CategorieFormComponent },

  { path: 'produits', component: ProduitListComponent },
  { path: 'produits/new', component: ProduitFormComponent },
  { path: 'produits/:id', component: ProduitDetailsComponent },
  { path: 'produits/:id/edit', component: ProduitFormComponent },

  { path: 'clients', component: ClientListComponent },
  { path: 'clients/new', component: ClientFormComponent },
  { path: 'clients/:id', component: ClientDetailsComponent },
  { path: 'clients/:id/edit', component: ClientFormComponent },

  { path: 'vehicules', component: VehiculeListComponent },
  { path: 'vehicules/new', component: VehiculeFormComponent },
  { path: 'vehicules/:id', component: VehiculeDetailsComponent },
  { path: 'vehicules/:id/edit', component: VehiculeFormComponent },

  { path: 'livreurs', component: LivreurListComponent },
  { path: 'livreurs/new', component: LivreurFormComponent },
  { path: 'livreurs/:id', component: LivreurDetailsComponent },
  { path: 'livreurs/:id/edit', component: LivreurFormComponent },

  { path: 'commandes', component: CommandeListComponent },
  { path: 'commandes/new', component: CommandeFormComponent },
  { path: 'commandes/:id', component: CommandeDetailsComponent },
  { path: 'commandes/:id/edit', component: CommandeFormComponent },

  { path: '**', redirectTo: '' }   // unknown URL -> home page
];
