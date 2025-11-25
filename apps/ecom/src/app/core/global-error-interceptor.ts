import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { catchError, throwError } from 'rxjs';

import { NotificationService } from '../services/notification.service';

export const globalErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifier = inject(NotificationService);
  return next(req)
  .pipe(
    catchError((error) => {
      if (error.status === 0) {
        notifier.showError('A network error occurred. Please check your internet connection.');
      } else if (error.status >= 500) {
        notifier.showError('A server error occurred. Please try again later.');
      } else if (error.status >= 400) {
        notifier.showError('A client error occurred. Please check your request and try again.');
      } else {
        notifier.showError('An error occurred: ' + error.message);
      }
      return throwError(() => error);
    })
  )
};
