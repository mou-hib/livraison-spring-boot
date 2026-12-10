import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';
import { NgClass } from '@angular/common';

// Child component used by every page to show a success or error message.
//   Parent -> child : @Input message, @Input type
//   Child -> parent : @Output closed (the user clicked on X, or the success message timed out)
@Component({
  selector: 'app-alert-message',
  standalone: true,
  imports: [NgClass],
  templateUrl: './alert-message.component.html'
})
export class AlertMessageComponent implements OnChanges, OnDestroy {
  @Input() message = '';
  @Input() type: 'success' | 'danger' = 'success';
  @Output() closed = new EventEmitter<void>();

  private timer: any;

  // ngOnChanges: called each time the parent gives a NEW message.
  // A success message disappears alone after 4 seconds (an error stays until the user closes it).
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['message']) {
      clearTimeout(this.timer);
      if (this.message && this.type === 'success') {
        this.timer = setTimeout(() => this.close(), 4000);
      }
    }
  }

  close(): void {
    clearTimeout(this.timer);
    this.closed.emit(); // notify the parent, which empties its message
  }

  // ngOnDestroy: the user left the page -> stop the timer (no code running on a dead component)
  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
