import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { DepartmentService } from '../../services/department.service';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.css']
})
export class EmployeeAddComponent implements OnInit {

  employee = { name: '', roll: '', city: '', department: null };
  departments: any[] = [];

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService.getDepartments().subscribe({
      next: data => this.departments = data,
      error: err => console.error('Error loading departments', err)
    });
  }

  onSubmit() {
    this.employeeService.addEmployee(this.employee).subscribe({
      next: () => {
        alert('Employee added successfully');
        this.router.navigate(['/employees']);
      },
      error: err => {
        console.error('Error adding employee', err);
        alert('Failed to add employee');
      }
    });
  }
}
