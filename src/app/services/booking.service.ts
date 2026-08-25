import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Booking, BookingResponse } from '../core/models/booking';


@Injectable({
  providedIn: 'root'
})
export class BookingService {

  constructor(private http: HttpClient) {}

  private apiUrl = `${environment.apiUrl}/Booking`;


  submitBooking(
    booking: Booking
  ): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      booking
    );
  }


  // GET
  getBookings(
    page: number = 1,
    pageSize: number = 10
  ): Observable<BookingResponse> {

    return this.http.get<BookingResponse>(
      `${this.apiUrl}?page=${page}&pageSize=${pageSize}`
    );

  }

}