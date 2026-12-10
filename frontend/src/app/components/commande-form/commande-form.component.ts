import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { Client } from '../../model/client';
import { Commande } from '../../model/commande';
import { Produit } from '../../model/produit';
import { ClientService } from '../../service/client.service';
import { CommandeService } from '../../service/commande.service';
import { ProduitService } from '../../service/produit.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

// Add mode : choose a client, an address and one or more lines (product + quantity)
// Edit mode: backend rule -> only the delivery address can change, and only if the order is EN_ATTENTE
@Component({
  selector: 'app-commande-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, AlertMessageComponent],
  templateUrl: './commande-form.component.html'
})
export class CommandeFormComponent implements OnInit, OnDestroy {
  commandeForm: FormGroup;
  commandeId: number | null = null;
  commande: Commande | null = null;     // the order being edited
  clients: Client[] = [];
  produits: Produit[] = [];
  errorMessage = '';
  saving = false;
  bloquee = false;                      // true = the form cannot be used (not found / not EN_ATTENTE)

  private clientSubscription?: Subscription;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private commandeService: CommandeService,
    private clientService: ClientService,
    private produitService: ProduitService
  ) {
    this.commandeForm = this.fb.group({
      clientId: [null, Validators.required],
      adresseLivraison: ['', [Validators.required, Validators.minLength(5)]],
      lignes: this.fb.array([this.nouvelleLigne()])   // at least one line
    });
  }

  // The lines of the order (FormArray = a dynamic list of small forms)
  get lignes(): FormArray {
    return this.commandeForm.get('lignes') as FormArray;
  }

  nouvelleLigne(): FormGroup {
    return this.fb.group({
      produitId: [null, Validators.required],
      quantite: [1, [Validators.required, Validators.min(1), Validators.pattern('^[0-9]+$')]]
    });
  }

  ajouterLigne(): void {
    this.lignes.push(this.nouvelleLigne());
  }

  supprimerLigne(index: number): void {
    if (this.lignes.length > 1) {
      this.lignes.removeAt(index);
    }
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.commandeId = idParam ? +idParam : null;

    if (this.commandeId) {
      this.loadCommande(this.commandeId);
    } else {
      this.clientService.getAll().subscribe({
        next: (data) => this.clients = data,
        error: (err) => this.errorMessage = getErrorMessage(err)
      });
      this.produitService.getAll().subscribe({
        next: (data) => this.produits = data,
        error: (err) => this.errorMessage = getErrorMessage(err)
      });

      // When a client is chosen, propose his address as delivery address
      this.clientSubscription = this.commandeForm.get('clientId')!.valueChanges.subscribe(clientId => {
        const client = this.clients.find(c => c.id === clientId);
        if (client) {
          this.commandeForm.patchValue({ adresseLivraison: client.adresse });
        }
      });
    }
  }

  private loadCommande(id: number): void {
    // In edit mode the client and the lines cannot change -> only the address is validated
    this.commandeForm.get('clientId')!.clearValidators();
    this.commandeForm.removeControl('lignes');

    this.commandeService.getById(id).subscribe({
      next: (commande) => {
        this.commande = commande;
        this.commandeForm.patchValue({ adresseLivraison: commande.adresseLivraison });
        if (commande.statut !== 'EN_ATTENTE') {
          this.bloquee = true;
          this.errorMessage = 'Seule une commande EN_ATTENTE peut être modifiée.';
        }
      },
      error: (err) => {
        this.bloquee = true;
        this.errorMessage = getErrorMessage(err);
      }
    });
  }

  // Price of the product chosen on one line (to show the sub-total)
  prixProduit(index: number): number {
    const produitId = this.lignes.at(index).get('produitId')!.value;
    return this.produits.find(p => p.id === produitId)?.prix ?? 0;
  }

  saveCommande(): void {
    if (this.commandeForm.invalid) {
      this.commandeForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';
    const value = this.commandeForm.value;

    let request;
    if (this.commandeId) {
      // PUT: the backend only reads adresseLivraison
      request = this.commandeService.update(this.commandeId, { ...this.commande!, adresseLivraison: value.adresseLivraison });
    } else {
      // POST: client and products are sent by id, the server fills date, status, prices and stock
      const commande: Commande = {
        adresseLivraison: value.adresseLivraison,
        client: { id: value.clientId } as Client,
        lignes: value.lignes.map((l: { produitId: number; quantite: number }) => ({
          quantite: l.quantite,
          produit: { id: l.produitId } as Produit
        }))
      };
      request = this.commandeService.create(commande);
    }

    request.subscribe({
      next: (saved) => this.router.navigate(['/commandes', saved.id], {
        state: { message: this.commandeId ? 'Adresse de livraison modifiée' : 'Commande créée' }
      }),
      error: (err) => {
        this.errorMessage = getErrorMessage(err);   // e.g. "Stock insuffisant pour ..."
        this.saving = false;
      }
    });
  }

  showError(champ: string, erreur: string): boolean {
    const control = this.commandeForm.get(champ);
    return !!control && control.touched && control.hasError(erreur);
  }

  // ngOnDestroy: stop listening to the client field when we leave the page (avoids memory leaks)
  ngOnDestroy(): void {
    this.clientSubscription?.unsubscribe();
  }
}
