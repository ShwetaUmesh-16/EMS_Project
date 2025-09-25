import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
})
export class EmployeeFormComponent implements OnInit {
  departments: any[] = [];
  employee = {
    name: '',
    department: '',
  };

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.getDepartments().subscribe((data) => {
      this.departments = data;
    });
  }

  onSubmit() {
    const payload = {
      name: this.employee.name,
      department: parseInt(this.employee.department)
    };

    this.api.addEmployee(payload).subscribe(() => {
      alert('Employee added successfully!');
      this.router.navigate(['/employees']);
    });
  }
}
