// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://127.0.0.1:8000';
  private signupUrl = 'http://127.0.0.1:8000/api/signup/';

  constructor(private http: HttpClient, private router: Router) {}

  login(user: any) {
    return this.http.post(`${this.baseUrl}/api/login/`, user);
  }

  signup(username: string, password: string): Observable<any> {
    return this.http.post<any>(this.signupUrl, { username, password });
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
  
}
