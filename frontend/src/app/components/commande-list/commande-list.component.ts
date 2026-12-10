import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Commande, StatutCommande } from '../../model/commande';
import { CommandeService } from '../../service/commande.service';
import { getErrorMessage } from '../../service/error-message';
import { StatutLabelPipe } from '../../pipe/statut-label.pipe';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { ConfirmDeleteComponent } from '../confirm-delete/confirm-delete.component';
import { StatutBadgeComponent } from '../statut-badge/statut-badge.component';

@Component({
  selector: 'app-commande-list',
  standalone: true,
  imports: [RouterLink, FormsModule, CurrencyPipe, DatePipe, StatutLabelPipe,
            AlertMessageComponent, ConfirmDeleteComponent, StatutBadgeComponent],
  templateUrl: './commande-list.component.html'
})
export class CommandeListComponent implements OnInit {
  readonly statuts: StatutCommande[] = ['EN_ATTENTE', 'EN_COURS', 'LIVREE', 'ANNULEE'];

  commandes: Commande[] = [];
  statutChoisi = '';      // '' = all the statuses
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(private commandeService: CommandeService) {}

  ngOnInit(): void {
    this.successMessage = history.state?.message ?? '';
    this.loadCommandes();
  }

  // All the orders, or only one status (custom query GET /api/commandes/statut/{statut})
  loadCommandes(): void {
    this.loading = true;
    const request = this.statutChoisi
      ? this.commandeService.getByStatut(this.statutChoisi as StatutCommande)
      : this.commandeService.getAll();

    request.subscribe({
      next: (data) => {
        this.commandes = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.loading = false;
      }
    });
  }

  total(commande: Commande): number {
    return commande.lignes.reduce((somme, l) => somme + l.quantite * (l.prixUnitaire ?? 0), 0);
  }

  // Backend rule: only a finished order (LIVREE or ANNULEE) can be deleted
  estTerminee(commande: Commande): boolean {
    return commande.statut === 'LIVREE' || commande.statut === 'ANNULEE';
  }

  onDelete(commande: Commande): void {
    this.errorMessage = '';
    this.commandeService.delete(commande.id!).subscribe({
      next: () => {
        this.commandes = this.commandes.filter(c => c.id !== commande.id);
        this.successMessage = 'Commande n°' + commande.id + ' supprimée';
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
