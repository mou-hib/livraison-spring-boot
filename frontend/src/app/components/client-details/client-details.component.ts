import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Client } from '../../model/client';
import { Commande } from '../../model/commande';
import { ClientService } from '../../service/client.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { StatutBadgeComponent } from '../statut-badge/statut-badge.component';

@Component({
  selector: 'app-client-details',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, AlertMessageComponent, StatutBadgeComponent],
  templateUrl: './client-details.component.html'
})
export class ClientDetailsComponent implements OnInit {
  client: Client | null = null;
  commandes: Commande[] = [];
  totalDepense = 0;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private clientService: ClientService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.clientService.getById(id).subscribe({
      next: (client) => {
        this.client = client;
        // the client exists -> load its order history and the total spent (custom query of DS1)
        this.clientService.getCommandes(id).subscribe(data => this.commandes = data);
        this.clientService.getTotalDepense(id).subscribe(data => this.totalDepense = data.totalDepense);
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
