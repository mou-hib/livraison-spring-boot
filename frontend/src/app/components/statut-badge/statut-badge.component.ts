import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { StatutCommande } from '../../model/commande';
import { StatutLabelPipe } from '../../pipe/statut-label.pipe';

// Child component: shows the status of an order as a colored badge.
// The parent gives the status with @Input.
@Component({
  selector: 'app-statut-badge',
  standalone: true,
  imports: [NgClass, StatutLabelPipe],
  template: `
    <span class="badge"
          [ngClass]="{
            'text-bg-warning':   statut === 'EN_ATTENTE',
            'text-bg-primary':   statut === 'EN_COURS',
            'text-bg-success':   statut === 'LIVREE',
            'text-bg-secondary': statut === 'ANNULEE'
          }">
      {{ statut | statutLabel }}
    </span>
  `
})
export class StatutBadgeComponent {
  @Input() statut?: StatutCommande;
}
