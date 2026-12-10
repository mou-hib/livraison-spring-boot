import { Component, EventEmitter, Input, Output } from '@angular/core';

// Child component: a "Supprimer" button that asks for a confirmation.
// It does NOT delete anything itself: it only NOTIFIES the parent with @Output,
// and the parent (the list page) calls the service.
@Component({
  selector: 'app-confirm-delete',
  standalone: true,
  templateUrl: './confirm-delete.component.html'
})
export class ConfirmDeleteComponent {
  @Input() disabled = false;                       // parent -> child
  @Output() confirmed = new EventEmitter<void>();  // child -> parent

  asking = false;

  confirm(): void {
    this.asking = false;
    this.confirmed.emit();
  }
}
