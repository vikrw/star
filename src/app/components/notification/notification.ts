import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
import { Notify } from '../../modals/notification.modal';

@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrl: './notification.scss'
})
export class Notification {
  private notificationService = inject(NotificationService);
  notifications = this.notificationService.notifications;

  getNotificationStyles(type: Notify['type']) {
    switch (type) {
      case 'success':
        return 'bg-green-500 text-white';
      case 'error':
        return 'bg-red-500 text-white';
      case 'info':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  }

  removeNotification(id: number) {
    this.notificationService.removeNotification(id);
  }
}
