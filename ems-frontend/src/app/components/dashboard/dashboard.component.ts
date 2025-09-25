import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalEmployees: number = 0;
  totalDepartments: number = 0;
  recentLogs: string[] = ['User John logged in', 'New employee added', 'Payroll processed']; // optional

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.getEmployeesCount();
    this.getDepartmentsCount();
  }

  getEmployeesCount() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/employees/?format=json')
      .subscribe(data => this.totalEmployees = data.length);
  }

  getDepartmentsCount() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/departments/?format=json')
      .subscribe(data => this.totalDepartments = data.length);
  }
}
