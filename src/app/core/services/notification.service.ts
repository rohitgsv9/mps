import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Notification {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private notificationSubject = new Subject<Notification>();

  notification$ = this.notificationSubject.asObservable();

  showSuccess(message: string): void {
    this.notificationSubject.next({
      type: 'success',
      message: message
    });
  }

  showError(message: string): void {
    this.notificationSubject.next({
      type: 'error',
      message: message
    });
  }

  showWarning(message: string): void {
    this.notificationSubject.next({
      type: 'warning',
      message: message
    });
  }

  showInfo(message: string): void {
    this.notificationSubject.next({
      type: 'info',
      message: message
    });
  }
}