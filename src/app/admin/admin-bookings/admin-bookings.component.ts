import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Booking, BookingResponse } from '../../core/models/booking';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-admin-bookings',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-bookings.component.html',
  styleUrl: './admin-bookings.component.css'
})
export class AdminBookingsComponent implements OnInit {

  selectedBooking: Booking | null = null;

  searchText = '';
  selectedStatus = 'All';
  selectedEvent = 'All';

  // ==========================================
  // BOOKINGS
  // ==========================================

  bookings: Booking[] = [];

  // ==========================================
  // PAGINATION
  // ==========================================

  page = 1;
  pageSize = 10;

  totalRecords = 0;
  totalPages = 0;

  hasPreviousPage = false;
  hasNextPage = false;

  // ==========================================
  // LOADING
  // ==========================================

  loading = false;


  constructor(
    private bookingService: BookingService
  ) {}


  // ==========================================
  // INITIALIZE
  // ==========================================

  ngOnInit(): void {

    this.loadBookings();

  }


  // ==========================================
  // GET BOOKINGS API
  // ==========================================

  loadBookings(): void {

    this.loading = true;

    this.bookingService
      .getBookings(this.page, this.pageSize)
      .subscribe({

        next: (response: BookingResponse) => {

          console.log(
            'Booking API Response:',
            response
          );

          // Store API data
          this.bookings = response.data;

          // Pagination
          this.page = response.page;
          this.pageSize = response.pageSize;

          this.totalRecords =
            response.totalRecords;

          this.totalPages =
            response.totalPages;

          this.hasPreviousPage =
            response.hasPreviousPage;

          this.hasNextPage =
            response.hasNextPage;

          this.loading = false;

        },

        error: (error:any) => {

          console.error(
            'Error loading bookings:',
            error
          );

          this.loading = false;

        }

      });

  }


  // ==========================================
  // FILTER BOOKINGS
  // ==========================================

  get filteredBookings(): Booking[] {

    return this.bookings.filter(booking => {

      const search =
        this.searchText
          .toLowerCase()
          .trim();


      const matchesSearch =
        booking.eventName
          .toLowerCase()
          .includes(search) ||

        booking.phoneNumber
          .includes(search);


      const matchesStatus =
        this.selectedStatus === 'All' ||

        booking.status ===
          this.selectedStatus;


      const matchesEvent =
        this.selectedEvent === 'All' ||

        booking.eventName ===
          this.selectedEvent;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesEvent
      );

    });

  }


  // ==========================================
  // TOTAL BOOKINGS
  // ==========================================

  get totalBookings(): number {

    return this.totalRecords;

  }


  // ==========================================
  // PENDING BOOKINGS
  // ==========================================

  get pendingBookings(): number {

    return this.bookings.filter(
      booking =>
        booking.status === 'Pending'
    ).length;

  }


  // ==========================================
  // CONFIRMED BOOKINGS
  // ==========================================

  get confirmedBookings(): number {

    return this.bookings.filter(
      booking =>
        booking.status === 'Confirmed'
    ).length;

  }


  // ==========================================
  // COMPLETED BOOKINGS
  // ==========================================

  get completedBookings(): number {

    return this.bookings.filter(
      booking =>
        booking.status === 'Completed'
    ).length;

  }


  // ==========================================
  // VIEW BOOKING
  // ==========================================

  viewBooking(booking: Booking): void {

    this.selectedBooking = booking;

  }


  // ==========================================
  // CLOSE DETAILS
  // ==========================================

  closeDetails(): void {

    this.selectedBooking = null;

  }


  // ==========================================
  // CONFIRM BOOKING
  // ==========================================

  confirmBooking(booking: Booking): void {

    booking.status = 'Confirmed';

    console.log(
      'Booking confirmed:',
      booking
    );

  }


  // ==========================================
  // REJECT BOOKING
  // ==========================================

  rejectBooking(booking: Booking): void {

    booking.status = 'Cancelled';

    console.log(
      'Booking cancelled:',
      booking
    );

  }


  // ==========================================
  // PAGINATION - NEXT
  // ==========================================

  nextPage(): void {

    if (!this.hasNextPage) {
      return;
    }

    this.page++;

    this.loadBookings();

  }


  // ==========================================
  // PAGINATION - PREVIOUS
  // ==========================================

  previousPage(): void {

    if (!this.hasPreviousPage) {
      return;
    }

    this.page--;

    this.loadBookings();

  }


  // ==========================================
  // INITIALS
  // ==========================================

  getInitials(name: string): string {

    return name
      .split(' ')
      .map(word => word.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();

  }


  // ==========================================
  // FORMAT DATE
  // ==========================================

  formatDate(date: string): string {

    return new Date(date).toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }
    );

  }

}