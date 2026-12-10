import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LowerCasePipe } from '@angular/common';
import { Client } from '../../model/client';
import { ClientService } from '../../service/client.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { ConfirmDeleteComponent } from '../confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [RouterLink, FormsModule, LowerCasePipe, AlertMessageComponent, ConfirmDeleteComponent],
  templateUrl: './client-list.component.html'
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  recherche = '';
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(private clientService: ClientService) {}

  ngOnInit(): void {
    this.successMessage = history.state?.message ?? '';
    this.loadClients();
  }

  loadClients(): void {
    this.loading = true;
    this.clientService.getAll().subscribe({
      next: (data) => {
        this.clients = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.loading = false;
      }
    });
  }

  // search by name or email
  get clientsFiltres(): Client[] {
    const texte = this.recherche.toLowerCase();
    return this.clients.filter(c =>
      c.nom.toLowerCase().includes(texte) || c.email.toLowerCase().includes(texte));
  }

  onDelete(client: Client): void {
    this.errorMessage = '';
    this.clientService.delete(client.id!).subscribe({
      next: () => {
        this.clients = this.clients.filter(c => c.id !== client.id);
        this.successMessage = 'Client "' + client.nom + '" supprimé';
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
