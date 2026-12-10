import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Categorie } from '../../model/categorie';
import { Produit } from '../../model/produit';
import { CategorieService } from '../../service/categorie.service';
import { ProduitService } from '../../service/produit.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-categorie-details',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, AlertMessageComponent],
  templateUrl: './categorie-details.component.html'
})
export class CategorieDetailsComponent implements OnInit {
  categorie: Categorie | null = null;
  produits: Produit[] = [];
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private categorieService: CategorieService,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.categorieService.getById(id).subscribe({
      next: (categorie) => {
        this.categorie = categorie;
        // GET /api/produits/categorie/{nom} -> products of this category
        this.produitService.getByCategorie(categorie.nom).subscribe({
          next: (produits) => this.produits = produits,
          error: (err) => this.errorMessage = getErrorMessage(err)
        });
      },
      error: (err) => this.errorMessage = getErrorMessage(err) // 404 -> "Ressource introuvable"
    });
  }
}
