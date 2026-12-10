import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { Vehicule } from '../../model/vehicule';
import { VehiculeService } from '../../service/vehicule.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { ConfirmDeleteComponent } from '../confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-vehicule-list',
  standalone: true,
  imports: [RouterLink, FormsModule, UpperCasePipe, AlertMessageComponent, ConfirmDeleteComponent],
  templateUrl: './vehicule-list.component.html'
})
export class VehiculeListComponent implements OnInit {
  vehicules: Vehicule[] = [];
  recherche = '';
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(private vehiculeService: VehiculeService) {}

  ngOnInit(): void {
    this.successMessage = history.state?.message ?? '';
    this.loadVehicules();
  }

  loadVehicules(): void {
    this.loading = true;
    this.vehiculeService.getAll().subscribe({
      next: (data) => {
        this.vehicules = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.loading = false;
      }
    });
  }

  get vehiculesFiltres(): Vehicule[] {
    const texte = this.recherche.toLowerCase();
    return this.vehicules.filter(v => v.immatriculation.toLowerCase().includes(texte));
  }

  onDelete(vehicule: Vehicule): void {
    this.errorMessage = '';
    this.vehiculeService.delete(vehicule.id!).subscribe({
      next: () => {
        this.vehicules = this.vehicules.filter(v => v.id !== vehicule.id);
        this.successMessage = 'Véhicule ' + vehicule.immatriculation + ' supprimé';
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
