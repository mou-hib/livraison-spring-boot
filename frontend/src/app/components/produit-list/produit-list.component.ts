import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Produit } from '../../model/produit';
import { ProduitService } from '../../service/produit.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { ConfirmDeleteComponent } from '../confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-produit-list',
  standalone: true,
  imports: [RouterLink, FormsModule, CurrencyPipe, NgClass, AlertMessageComponent, ConfirmDeleteComponent],
  templateUrl: './produit-list.component.html'
})
export class ProduitListComponent implements OnInit {
  readonly SEUIL_STOCK = 5;   // below this stock, the line is shown in orange

  produits: Produit[] = [];
  recherche = '';
  stockFaibleSeulement = false;
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.successMessage = history.state?.message ?? '';
    this.loadProduits();
  }

  // All the products, or only the low-stock ones (custom query of the backend)
  loadProduits(): void {
    this.loading = true;
    const request = this.stockFaibleSeulement
      ? this.produitService.getStockFaible(this.SEUIL_STOCK)
      : this.produitService.getAll();

    request.subscribe({
      next: (data) => {
        this.produits = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.loading = false;
      }
    });
  }

  get produitsFiltres(): Produit[] {
    const texte = this.recherche.toLowerCase();
    return this.produits.filter(p => p.nom.toLowerCase().includes(texte));
  }

  nomsCategories(produit: Produit): string {
    return produit.categories.map(c => c.nom).join(', ') || '-';
  }

  onDelete(produit: Produit): void {
    this.errorMessage = '';
    this.produitService.delete(produit.id!).subscribe({
      next: () => {
        this.produits = this.produits.filter(p => p.id !== produit.id);
        this.successMessage = 'Produit "' + produit.nom + '" supprimé';
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
