import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Categorie } from '../../model/categorie';
import { CategorieService } from '../../service/categorie.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';
import { ConfirmDeleteComponent } from '../confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-categorie-list',
  standalone: true,
  imports: [RouterLink, FormsModule, AlertMessageComponent, ConfirmDeleteComponent],
  templateUrl: './categorie-list.component.html'
})
export class CategorieListComponent implements OnInit {
  categories: Categorie[] = [];
  recherche = '';          // two-way binding with the search field
  loading = true;
  successMessage = '';
  errorMessage = '';

  constructor(private categorieService: CategorieService) {}

  // ngOnInit: the component is ready -> load the data from the backend
  ngOnInit(): void {
    this.successMessage = history.state?.message ?? ''; // message sent by the form after a save
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.categorieService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.loading = false;
      }
    });
  }

  // List shown in the table = list filtered by the search text
  get categoriesFiltrees(): Categorie[] {
    const texte = this.recherche.toLowerCase();
    return this.categories.filter(c => c.nom.toLowerCase().includes(texte));
  }

  // Called by the child <app-confirm-delete> through its @Output
  onDelete(categorie: Categorie): void {
    this.errorMessage = '';
    this.categorieService.delete(categorie.id!).subscribe({
      next: () => {
        // remove the line only when the server said OK -> the screen stays consistent
        this.categories = this.categories.filter(c => c.id !== categorie.id);
        this.successMessage = 'Catégorie "' + categorie.nom + '" supprimée';
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
