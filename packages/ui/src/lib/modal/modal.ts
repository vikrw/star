import { Component, input, output } from '@angular/core';

@Component({
  selector: 'lib-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  isOpen = input<boolean>(false);
  variant = input<'success' | 'error' | 'info'>('success');
  title = input<string>('');
  description = input<string>('');
  primaryButtonText = input<string>('Continue');

  primaryAction = output<void>();
  close = output<void>();

  onBackdropClick(event: MouseEvent) {
    // Only close if clicking the backdrop itself, not the card
    if ((event.target as HTMLElement).classList.contains('backdrop')) {
      this.close.emit();
    }
  }
}
