import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TypeVehicule } from '../../model/vehicule';
import { VehiculeService } from '../../service/vehicule.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-vehicule-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, AlertMessageComponent],
  templateUrl: './vehicule-form.component.html'
})
export class VehiculeFormComponent implements OnInit {
  readonly types: TypeVehicule[] = ['VELO', 'MOTO', 'VOITURE'];  // same values as the Java enum

  vehiculeForm: FormGroup;
  vehiculeId: number | null = null;
  errorMessage = '';
  saving = false;
  notFound = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private vehiculeService: VehiculeService
  ) {
    this.vehiculeForm = this.fb.group({
      // letters, digits, spaces and "-" only, e.g. "123 TU 4567"
      immatriculation: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20),
                             Validators.pattern('^[A-Za-z0-9 -]+$')]],
      type: ['', Validators.required],
      capaciteKg: [null, [Validators.required, Validators.min(1), Validators.pattern('^[0-9]+$')]]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.vehiculeId = idParam ? +idParam : null;

    if (this.vehiculeId) {
      this.vehiculeService.getById(this.vehiculeId).subscribe({
        next: (vehicule) => this.vehiculeForm.patchValue(vehicule),
        error: (err) => {
          this.notFound = true;
          this.errorMessage = getErrorMessage(err);
        }
      });
    }
  }

  saveVehicule(): void {
    if (this.vehiculeForm.invalid) {
      this.vehiculeForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    const vehicule = {
      ...this.vehiculeForm.value,
      immatriculation: this.vehiculeForm.value.immatriculation.toUpperCase()
    };

    const request = this.vehiculeId
      ? this.vehiculeService.update(this.vehiculeId, vehicule)
      : this.vehiculeService.create(vehicule);

    request.subscribe({
      next: () => this.router.navigate(['/vehicules'], {
        state: { message: this.vehiculeId ? 'Véhicule modifié' : 'Véhicule ajouté' }
      }),
      error: (err) => {
        this.errorMessage = getErrorMessage(err); // e.g. 409 when the plate already exists
        this.saving = false;
      }
    });
  }

  showError(champ: string, erreur: string): boolean {
    const control = this.vehiculeForm.get(champ);
    return !!control && control.touched && control.hasError(erreur);
  }
}
