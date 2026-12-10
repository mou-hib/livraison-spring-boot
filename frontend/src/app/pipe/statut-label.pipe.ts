import { Pipe, PipeTransform } from '@angular/core';
import { StatutCommande } from '../model/commande';

// Custom pipe: turns the enum value of the backend into a readable text.
// Usage in a template:  {{ commande.statut | statutLabel }}   EN_ATTENTE -> "En attente"
@Pipe({ name: 'statutLabel' })
export class StatutLabelPipe implements PipeTransform {
  transform(statut: StatutCommande | undefined): string {
    switch (statut) {
      case 'EN_ATTENTE': return 'En attente';
      case 'EN_COURS':   return 'En cours de livraison';
      case 'LIVREE':     return 'Livrée';
      case 'ANNULEE':    return 'Annulée';
      default:           return '-';
    }
  }
}
