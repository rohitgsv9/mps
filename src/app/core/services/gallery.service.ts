import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { GalleryResponse, GalleryUploadResponse } from '../models/gallery';

@Injectable({
  providedIn: 'root'
})
export class GalleryService {

  private apiUrl = `${environment.apiUrl}/Gallery`;

  constructor(
    private http: HttpClient
  ) {}

  getGallery(
    page: number = 1,
    pageSize: number = 10
  ): Observable<GalleryResponse> {

    const params = new HttpParams()
      .set('page', page)
      .set('pageSize', pageSize);

    return this.http.get<GalleryResponse>(
      this.apiUrl,
      { params }
    );
  }

  // POST Gallery Image
  uploadGallery(
    title: string,
    category: string,
    featured: boolean,
    image: File
  ): Observable<GalleryUploadResponse> {

    const formData = new FormData();

    formData.append('Title', title);
    formData.append('Category', category);
    formData.append('Featured', featured.toString());
    formData.append('Image', image);

    return this.http.post<GalleryUploadResponse>(
      `${this.apiUrl}/upload`,
      formData
    );
  }
}