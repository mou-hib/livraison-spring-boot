import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Produit } from '../../model/produit';
import { ProduitService } from '../../service/produit.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-produit-details',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, AlertMessageComponent],
  templateUrl: './produit-details.component.html'
})
export class ProduitDetailsComponent implements OnInit {
  produit: Produit | null = null;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private produitService: ProduitService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produitService.getById(id).subscribe({
      next: (produit) => this.produit = produit,
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
