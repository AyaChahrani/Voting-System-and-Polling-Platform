import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { lutimesSync } from 'fs';

@Injectable({
  providedIn: 'root',
})
export class AuthentificationService {
  private loginUrl = 'http://localhost:3000/login';
  private registerUrl = 'http://localhost:3000/register';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    const loginData = { username, password };
    return this.http.post(this.loginUrl, loginData, {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  register(user: {
    firstName: string;
    lastName: string;
    birthday: string;
    phoneNumber: string;
    city: string;
    email: string;
    password: string;
  }): Observable<any> {
    return this.http.post(this.registerUrl, user, {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  setUserData(firstname: string, lastname: string, id_user: string): void {
    // Vérification si on est dans un environnement navigateur avant d'utiliser sessionStorage
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const userData = { firstname, lastname, id_user };
      sessionStorage.setItem('userData', JSON.stringify(userData));
    }
  }

  getUserData(): { firstname: string; lastname: string; id_user: string } | null {
    // Vérification si on est dans un environnement navigateur avant d'utiliser sessionStorage
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const userData = sessionStorage.getItem('userData');
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  }

  clearUserData(): void {
    // Vérification si on est dans un environnement navigateur avant d'utiliser sessionStorage
    if (typeof window !== 'undefined' && window.sessionStorage) {
      sessionStorage.removeItem('userData');
    }
  }
}

