import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Livraison Express';
  menu = [
    { lien: '/commandes', label: 'Commandes' },
    { lien: '/clients', label: 'Clients' },
    { lien: '/produits', label: 'Produits' },
    { lien: '/categories', label: 'Catégories' },
    { lien: '/livreurs', label: 'Livreurs' },
    { lien: '/vehicules', label: 'Véhicules' }
  ];
}
