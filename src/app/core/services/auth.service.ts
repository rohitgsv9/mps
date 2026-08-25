import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { LoginRequest } from '../models/login-request';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/Auth`;

  login(credentials: LoginRequest): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/login`,
      credentials
    );
  }
}
