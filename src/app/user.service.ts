import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { url } from 'node:inspector';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private imgUrl = 'https://picsum.photos/v2/list?page=1&limit=10';
  private postUrl = 'https://jsonplaceholder.typicode.com/posts';
  constructor(private http:HttpClient) { }

  getImages():Observable<any[]>{
    return this.http.get<any[]>(this.imgUrl);
  }

  postData(payload:any):Observable<any>{
    return this.http.post(this.postUrl, payload)
  }

  getLoginDta():Observable<any>{
    return this.http.get<any>(this.imgUrl)
  }
}
