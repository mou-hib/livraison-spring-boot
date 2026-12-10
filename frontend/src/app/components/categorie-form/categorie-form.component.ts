import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CategorieService } from '../../service/categorie.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

// One form for 2 routes: /categories/new (add) and /categories/:id/edit (edit)
@Component({
  selector: 'app-categorie-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, AlertMessageComponent],
  templateUrl: './categorie-form.component.html'
})
export class CategorieFormComponent implements OnInit {
  categorieForm: FormGroup;
  categorieId: number | null = null;   // null = add mode
  errorMessage = '';
  saving = false;
  notFound = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private categorieService: CategorieService
  ) {
    this.categorieForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]]
    });
  }

  // ngOnInit: read the id in the URL; if there is one, load the category to fill the form
  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.categorieId = idParam ? +idParam : null;

    if (this.categorieId) {
      this.categorieService.getById(this.categorieId).subscribe({
        next: (categorie) => this.categorieForm.patchValue(categorie),
        error: (err) => {
          this.notFound = true;
          this.errorMessage = getErrorMessage(err);
        }
      });
    }
  }

  saveCategorie(): void {
    if (this.categorieForm.invalid) {
      this.categorieForm.markAllAsTouched(); // show all the error messages
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    const request = this.categorieId
      ? this.categorieService.update(this.categorieId, this.categorieForm.value)   // edit mode
      : this.categorieService.create(this.categorieForm.value);                    // add mode

    request.subscribe({
      next: () => this.router.navigate(['/categories'], {
        state: { message: this.categorieId ? 'Catégorie modifiée' : 'Catégorie ajoutée' }
      }),
      error: (err) => {
        // stay on the form with the data typed by the user, and show why it failed
        this.errorMessage = getErrorMessage(err);
        this.saving = false;
      }
    });
  }
}
