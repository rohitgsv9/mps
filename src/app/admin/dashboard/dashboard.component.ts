import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { DashboardService } from '../../core/services/dashboard.service'; 

interface DashboardSummary {
  totalBookings: number;
  pendingBookings: number;
  galleryImages: number;
  newEnquiries: number;
}

interface BookingOverview {
  month: string;
  count: number;
}

interface UpcomingEvent {
  id: number;
  eventName: string;
  eventDate: string;
  phoneNumber: string;
}

interface RecentBooking {
  id: number;
  eventName: string;
  eventDate: string;
  albumImages: number;
  phoneNumber: string;
  status: string;
}

interface DashboardResponse {
  summary: DashboardSummary;
  bookingOverview: BookingOverview[];
  upcomingEvents: UpcomingEvent[];
  recentBookings: RecentBooking[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  private dashboardService = inject(DashboardService);

  // ============================
  // PAGE STATE
  // ============================

  loading = false;

  errorMessage = '';

  // Current date used by HTML
  currentDate = new Date();

  // ============================
  // DASHBOARD DATA
  // ============================

  summary: DashboardSummary = {
    totalBookings: 0,
    pendingBookings: 0,
    galleryImages: 0,
    newEnquiries: 0
  };

  bookingOverview: BookingOverview[] = [];

  upcomingEvents: UpcomingEvent[] = [];

  recentBookings: RecentBooking[] = [];


  // ============================
  // INITIALIZATION
  // ============================

  ngOnInit(): void {
    this.loadDashboard();
  }


  // ============================
  // GET DASHBOARD
  // ============================

  loadDashboard(): void {

    this.loading = true;

    this.errorMessage = '';

    this.dashboardService.getDashboard().subscribe({

      next: (response: DashboardResponse) => {

        console.log('Dashboard API Response:', response);

        this.summary = response.summary;

        this.bookingOverview = response.bookingOverview ?? [];

        this.upcomingEvents = response.upcomingEvents ?? [];

        this.recentBookings = response.recentBookings ?? [];

        this.loading = false;
      },

      error: (error: any) => {

        console.error(
          'Dashboard API Error:',
          error
        );

        this.errorMessage =
          'Unable to load dashboard data. Please try again.';

        this.loading = false;
      }

    });
  }


  // ============================
  // BAR HEIGHT
  // ============================

  getBarHeight(count: number): number {

    if (!this.bookingOverview.length) {
      return 0;
    }

    const maxCount = Math.max(
      ...this.bookingOverview.map(
        item => item.count
      ),
      1
    );

    /*
      Maximum bar height = 100%

      Minimum visible height for a
      non-zero booking = 5%
    */

    if (count === 0) {
      return 0;
    }

    const height =
      (count / maxCount) * 100;

    return Math.max(height, 5);
  }


  // ============================
  // CHECK CURRENT MONTH
  // ============================

  isCurrentMonth(month: string): boolean {

    const currentMonth =
      this.currentDate.toLocaleString(
        'en-US',
        {
          month: 'short'
        }
      );

    return month === currentMonth;
  }


  // ============================
  // INITIALS
  // ============================

  getInitials(name: string): string {

    if (!name) {
      return '';
    }

    return name
      .trim()
      .split(/\s+/)
      .map(word => word.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }


  // ============================
  // DATE
  // ============================

  formatDate(date: string): string {

    if (!date) {
      return '';
    }

    return new Date(date).toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }
    );
  }


  // ============================
  // TIME
  // ============================

  formatTime(date: string): string {

    if (!date) {
      return '';
    }

    return new Date(date).toLocaleTimeString(
      'en-IN',
      {
        hour: '2-digit',
        minute: '2-digit'
      }
    );
  }


  // ============================
  // EVENT DATE
  // ============================

  getEventDay(date: string): string {

    if (!date) {
      return '';
    }

    return new Date(date)
      .getDate()
      .toString()
      .padStart(2, '0');
  }


  getEventMonth(date: string): string {

    if (!date) {
      return '';
    }

    return new Date(date).toLocaleString(
      'en-US',
      {
        month: 'short'
      }
    );
  }


  // ============================
  // RETRY
  // ============================

  retry(): void {
    this.loadDashboard();
  }
}