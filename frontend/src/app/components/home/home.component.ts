import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  cartes = [
    { lien: '/commandes/new', titre: 'Passer une commande', texte: 'Choisir un client et des produits.' },
    { lien: '/commandes', titre: 'Suivre les commandes', texte: 'Assigner un livreur, livrer ou annuler.' },
    { lien: '/produits', titre: 'Catalogue', texte: 'Produits, prix, stock et catégories.' },
    { lien: '/livreurs', titre: 'Livreurs', texte: 'Livreurs, disponibilité et véhicules.' }
  ];
}
