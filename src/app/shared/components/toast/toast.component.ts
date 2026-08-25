import { Component, OnInit } from '@angular/core';
import { NotificationService, Notification } from '../../../core/services/notification.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css'
})
export class ToastComponent implements OnInit {

  notification: Notification | null = null;

  constructor(
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {

    this.notificationService.notification$.subscribe({
      next: (notification: Notification) => {

        this.notification = notification;

        setTimeout(() => {
          this.notification = null;
        }, 3000);

      }
    });

  }

  close(): void {
    this.notification = null;
  }
}