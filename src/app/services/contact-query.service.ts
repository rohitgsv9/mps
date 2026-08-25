import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Contact, ContactResponse } from '../core/models/contact';

@Injectable({
  providedIn: 'root'
})
export class ContactQueryService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/Contact`;

  constructor() {}

  // ==============================
  // POST - Submit Contact Query
  // ==============================
  submitContact(contact: Contact): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      contact
    );
  }


  // ==============================
  // GET - Contacts with Pagination
  // ==============================
  getContacts(
    page: number = 1,
    pageSize: number = 10
  ): Observable<ContactResponse> {

    const params = new HttpParams()
      .set('page', page)
      .set('pageSize', pageSize);

    return this.http.get<ContactResponse>(
      this.apiUrl,
      { params }
    );
  }

}