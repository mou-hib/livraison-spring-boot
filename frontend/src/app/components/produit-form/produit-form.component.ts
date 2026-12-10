import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Categorie } from '../../model/categorie';
import { Produit } from '../../model/produit';
import { CategorieService } from '../../service/categorie.service';
import { ProduitService } from '../../service/produit.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-produit-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, AlertMessageComponent],
  templateUrl: './produit-form.component.html'
})
export class ProduitFormComponent implements OnInit {
  produitForm: FormGroup;
  produitId: number | null = null;
  categories: Categorie[] = [];   // choices of the <select multiple>
  errorMessage = '';
  saving = false;
  notFound = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private produitService: ProduitService,
    private categorieService: CategorieService
  ) {
    this.produitForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      prix: [null, [Validators.required, Validators.min(0.01)]],                         // @Positive
      stock: [0, [Validators.required, Validators.min(0), Validators.pattern('^[0-9]+$')]], // @Min(0), int
      categorieIds: [[]]                                                                  // ids of the selected categories
    });
  }

  ngOnInit(): void {
    this.categorieService.getAll().subscribe({
      next: (data) => this.categories = data,
      error: (err) => this.errorMessage = getErrorMessage(err)
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    this.produitId = idParam ? +idParam : null;

    if (this.produitId) {
      this.produitService.getById(this.produitId).subscribe({
        next: (produit) => this.produitForm.patchValue({
          ...produit,
          categorieIds: produit.categories.map(c => c.id)
        }),
        error: (err) => {
          this.notFound = true;
          this.errorMessage = getErrorMessage(err);
        }
      });
    }
  }

  saveProduit(): void {
    if (this.produitForm.invalid) {
      this.produitForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    const value = this.produitForm.value;
    // The backend wants the categories as a list of ids: [{ "id": 1 }, { "id": 2 }]
    const produit: Produit = {
      nom: value.nom,
      prix: value.prix,
      stock: value.stock,
      categories: value.categorieIds.map((id: number) => ({ id } as Categorie))
    };

    const request = this.produitId
      ? this.produitService.update(this.produitId, produit)
      : this.produitService.create(produit);

    request.subscribe({
      next: () => this.router.navigate(['/produits'], {
        state: { message: this.produitId ? 'Produit modifié' : 'Produit ajouté' }
      }),
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.saving = false;
      }
    });
  }

  // Small helper to keep the template short
  showError(champ: string, erreur: string): boolean {
    const control = this.produitForm.get(champ);
    return !!control && control.touched && control.hasError(erreur);
  }
}
