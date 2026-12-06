import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'http://localhost:3000/getuserinfo';
  private apiappUrl='http://localhost:3000/updateuserinfo';
  constructor(private http:HttpClient) { }

  getUserById(userId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${userId}`);
  }
  updateUserProfile(userId: string, userData: any): Observable<any> {
    return this.http.put<any>(`${this.apiappUrl}/${userId}`, userData);
  }
}
