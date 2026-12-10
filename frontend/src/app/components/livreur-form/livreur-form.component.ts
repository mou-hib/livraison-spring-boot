import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Livreur } from '../../model/livreur';
import { Vehicule } from '../../model/vehicule';
import { LivreurService } from '../../service/livreur.service';
import { VehiculeService } from '../../service/vehicule.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-livreur-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, AlertMessageComponent],
  templateUrl: './livreur-form.component.html'
})
export class LivreurFormComponent implements OnInit {
  livreurForm: FormGroup;
  livreurId: number | null = null;
  vehiculesLibres: Vehicule[] = [];   // vehicles not used by ANOTHER driver (rule OneToOne of DS1)
  errorMessage = '';
  saving = false;
  notFound = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private livreurService: LivreurService,
    private vehiculeService: VehiculeService
  ) {
    this.livreurForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      telephone: ['', [Validators.required, Validators.pattern('^[0-9+ ]{8,15}$')]],
      vehiculeId: [null]   // optional: a driver can have no vehicle
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.livreurId = idParam ? +idParam : null;

    if (this.livreurId) {
      this.livreurService.getById(this.livreurId).subscribe({
        next: (livreur) => this.livreurForm.patchValue({
          nom: livreur.nom,
          telephone: livreur.telephone,
          vehiculeId: livreur.vehicule?.id ?? null
        }),
        error: (err) => {
          this.notFound = true;
          this.errorMessage = getErrorMessage(err);
        }
      });
    }

    // Load the vehicles, then keep only the free ones
    this.vehiculeService.getAll().subscribe({
      next: (vehicules) => {
        this.livreurService.getAll().subscribe(livreurs => {
          const pris = livreurs
            .filter(l => l.id !== this.livreurId && l.vehicule)
            .map(l => l.vehicule!.id);
          this.vehiculesLibres = vehicules.filter(v => !pris.includes(v.id));
        });
      },
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }

  saveLivreur(): void {
    if (this.livreurForm.invalid) {
      this.livreurForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    const value = this.livreurForm.value;
    // The backend wants the vehicle by its id: "vehicule": { "id": 1 }  (or null)
    const livreur: Livreur = {
      nom: value.nom,
      telephone: value.telephone,
      vehicule: value.vehiculeId ? { id: value.vehiculeId } as Vehicule : null
    };

    const request = this.livreurId
      ? this.livreurService.update(this.livreurId, livreur)
      : this.livreurService.create(livreur);

    request.subscribe({
      next: () => this.router.navigate(['/livreurs'], {
        state: { message: this.livreurId ? 'Livreur modifié' : 'Livreur ajouté' }
      }),
      error: (err) => {
        this.errorMessage = getErrorMessage(err);
        this.saving = false;
      }
    });
  }

  showError(champ: string, erreur: string): boolean {
    const control = this.livreurForm.get(champ);
    return !!control && control.touched && control.hasError(erreur);
  }
}
