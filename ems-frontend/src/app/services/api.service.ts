import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://127.0.0.1:8000/api/';

  constructor(private http: HttpClient) {}

  

  getEmployees(): Observable<any> {
    return this.http.get(this.baseUrl + 'employees/?format=json');
  }

  addEmployee(data: any): Observable<any> {
  return this.http.post(this.baseUrl + 'employees/', data);
}


  getDepartments(): Observable<any> {
    return this.http.get(this.baseUrl + 'departments/?format=json');
  }

  getDashboardData(): Observable<any> {
    return this.http.get(this.baseUrl + 'dashboard/?format=json');
  }
}