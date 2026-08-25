import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-sidebar.component.html',
  styleUrl: './admin-sidebar.component.css'
})
export class AdminSidebarComponent {
menuItems = [
    {
      label: 'Dashboard',
      icon: 'bi-speedometer2',
      route: '/admin'
    },
    {
      label: 'Bookings',
      icon: 'bi-calendar-check',
      route: '/admin/bookings'
    },
    {
      label: 'Gallery',
      icon: 'bi-images',
      route: '/admin/gallery'
    },
    {
      label: 'Services',
      icon: 'bi-camera',
      route: '/admin/services'
    },
    {
      label: 'Contact Queries',
      icon: 'bi-chat-left-text',
      route: '/admin/queries'
    },
    {
      label: 'Testimonials',
      icon: 'bi-star',
      route: '/admin/testimonials'
    },
    {
      label: 'Settings',
      icon: 'bi-gear',
      route: '/admin/settings'
    }
  ];

  logout(): void {
    console.log('Logout clicked');

    // Later:
    // this.authService.logout();
  }
}
