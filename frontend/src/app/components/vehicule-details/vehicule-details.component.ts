import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UpperCasePipe } from '@angular/common';
import { Vehicule } from '../../model/vehicule';
import { VehiculeService } from '../../service/vehicule.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-vehicule-details',
  standalone: true,
  imports: [RouterLink, UpperCasePipe, AlertMessageComponent],
  templateUrl: './vehicule-details.component.html'
})
export class VehiculeDetailsComponent implements OnInit {
  vehicule: Vehicule | null = null;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private vehiculeService: VehiculeService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.vehiculeService.getById(id).subscribe({
      next: (vehicule) => this.vehicule = vehicule,
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
