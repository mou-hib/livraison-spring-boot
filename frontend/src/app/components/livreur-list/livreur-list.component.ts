import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgClass, NgStyle } from '@angular/common';
import { Livreur } from '../../model/livreur';
import { LivreurService } from '../../service/livreur.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { ConfirmDeleteComponent } from '../confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-livreur-list',
  standalone: true,
  imports: [RouterLink, FormsModule, NgClass, NgStyle, AlertMessageComponent, ConfirmDeleteComponent],
  templateUrl: './livreur-list.component.html'
})
export class LivreurListComponent implements OnInit {
  livreurs: Livreur[] = [];
  recherche = '';
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(private livreurService: LivreurService) {}

  ngOnInit(): void {
    this.successMessage = history.state?.message ?? '';
    this.loadLivreurs();
  }

  loadLivreurs(): void {
    this.loading = true;
    this.livreurService.getAll().subscribe({
      next: (data) => {
        this.livreurs = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.loading = false;
      }
    });
  }

  get livreursFiltres(): Livreur[] {
    const texte = this.recherche.toLowerCase();
    return this.livreurs.filter(l => l.nom.toLowerCase().includes(texte));
  }

  onDelete(livreur: Livreur): void {
    this.errorMessage = '';
    this.livreurService.delete(livreur.id!).subscribe({
      next: () => {
        this.livreurs = this.livreurs.filter(l => l.id !== livreur.id);
        this.successMessage = 'Livreur "' + livreur.nom + '" supprimé';
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
