import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientService } from '../../service/client.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, AlertMessageComponent],
  templateUrl: './client-form.component.html'
})
export class ClientFormComponent implements OnInit {
  clientForm: FormGroup;
  clientId: number | null = null;
  errorMessage = '';
  saving = false;
  notFound = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService
  ) {
    this.clientForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.pattern('^[0-9+ ]{8,15}$')]],   // optional, but if given: 8 to 15 digits
      adresse: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.clientId = idParam ? +idParam : null;

    if (this.clientId) {
      this.clientService.getById(this.clientId).subscribe({
        next: (client) => this.clientForm.patchValue(client),
        error: (err) => {
          this.notFound = true;
          this.errorMessage = getErrorMessage(err);
        }
      });
    }
  }

  saveClient(): void {
    if (this.clientForm.invalid) {
      this.clientForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    const client = { ...this.clientForm.value, telephone: this.clientForm.value.telephone || null };

    const request = this.clientId
      ? this.clientService.update(this.clientId, client)
      : this.clientService.create(client);

    request.subscribe({
      next: () => this.router.navigate(['/clients'], {
        state: { message: this.clientId ? 'Client modifié' : 'Client ajouté' }
      }),
      error: (err) => {
        this.errorMessage = getErrorMessage(err); // e.g. 409 "Un client avec cet email existe deja"
        this.saving = false;
      }
    });
  }

  showError(champ: string, erreur: string): boolean {
    const control = this.clientForm.get(champ);
    return !!control && control.touched && control.hasError(erreur);
  }
}
