import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Commande } from '../../model/commande';
import { Livreur } from '../../model/livreur';
import { CommandeService } from '../../service/commande.service';
import { LivreurService } from '../../service/livreur.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { StatutBadgeComponent } from '../statut-badge/statut-badge.component';

// Details of an order + the business actions of DS1: assign a driver, deliver, cancel
@Component({
  selector: 'app-commande-details',
  standalone: true,
  imports: [RouterLink, FormsModule, CurrencyPipe, DatePipe, AlertMessageComponent, StatutBadgeComponent],
  templateUrl: './commande-details.component.html'
})
export class CommandeDetailsComponent implements OnInit {
  commande: Commande | null = null;
  livreursDisponibles: Livreur[] = [];
  livreurChoisi: number | null = null;   // two-way binding with the <select>
  successMessage = '';
  errorMessage = '';
  enCours = false;                       // an action is running -> buttons disabled

  constructor(
    private route: ActivatedRoute,
    private commandeService: CommandeService,
    private livreurService: LivreurService
  ) {}

  ngOnInit(): void {
    this.successMessage = history.state?.message ?? '';
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.commandeService.getById(id).subscribe({
      next: (commande) => {
        this.commande = commande;
        this.loadLivreursDisponibles();
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }

  loadLivreursDisponibles(): void {
    if (this.commande?.statut === 'EN_ATTENTE') {
      this.livreurService.getDisponibles().subscribe(data => this.livreursDisponibles = data);
    }
  }

  get total(): number {
    return this.commande!.lignes.reduce((somme, l) => somme + l.quantite * (l.prixUnitaire ?? 0), 0);
  }

  assigner(): void {
    this.executer(this.commandeService.assigner(this.commande!.id!, this.livreurChoisi!), 'Livreur assigné : la commande est en cours');
  }

  livrer(): void {
    this.executer(this.commandeService.livrer(this.commande!.id!), 'Commande livrée');
  }

  annuler(): void {
    this.executer(this.commandeService.annuler(this.commande!.id!), 'Commande annulée : le stock a été remis à jour');
  }

  // Runs one action; the screen is updated ONLY with the answer of the server
  private executer(action: Observable<Commande>, message: string): void {
    this.enCours = true;
    this.errorMessage = '';
    action.subscribe({
      next: (commande) => {
        this.commande = commande;
        this.successMessage = message;
        this.livreurChoisi = null;
        this.enCours = false;
      },
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.enCours = false;
        this.loadLivreursDisponibles(); // refresh the list (a driver may have become busy)
      }
    });
  }
}
