import { Injectable, signal } from '@angular/core';
import { Notify } from '../modals/notification.modal';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  notifications = signal<Notify[]>([]);
  private readonly TIMEOUT = 5000;

  constructor() { }

  showSuccess(message: string) {
    this.addNotification(message, 'success');
  }

  showError(message: string) {
    this.addNotification(message, 'error');
  }

  showInfo(message: string) {
    this.addNotification(message, 'info');
  }

  addNotification(message: string, type: Notify['type']) {
    const id = Date.now();
    const newNotification: Notify = { id, message, type };
    this.notifications.update(current => [...current, newNotification]);

    setTimeout(() => {
      this.removeNotification(id);
    }, this.TIMEOUT);
  }

  removeNotification(id: number) {
    this.notifications.update(current => current.filter(n => n.id !== id));
  }
  
}
