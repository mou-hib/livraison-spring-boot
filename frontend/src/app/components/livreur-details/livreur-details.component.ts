import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { Livreur } from '../../model/livreur';
import { LivreurService } from '../../service/livreur.service';
import { getErrorMessage } from '../../service/error-message';
import { AlertMessageComponent } from '../alert-message/alert-message.component';

@Component({
  selector: 'app-livreur-details',
  standalone: true,
  imports: [RouterLink, NgClass, AlertMessageComponent],
  templateUrl: './livreur-details.component.html'
})
export class LivreurDetailsComponent implements OnInit {
  livreur: Livreur | null = null;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private livreurService: LivreurService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.livreurService.getById(id).subscribe({
      next: (livreur) => this.livreur = livreur,
      error: (err) => this.errorMessage = getErrorMessage(err)
    });
  }
}
