import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EmployeeService } from '../../services/employee.service';
import { DepartmentService } from '../../services/department.service';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './employee-edit.component.html',
  styleUrls: []
})
export class EmployeeEditComponent implements OnInit {

  employeeId: string | null = null;
  employee: any = { name: '', department: '' };
  departments: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.employeeId = this.route.snapshot.paramMap.get('id');

    if (this.employeeId) {
      this.fetchEmployee(this.employeeId);
    }

    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService.getDepartments().subscribe({
      next: data => this.departments = data,
      error: err => {
        console.error('Error loading departments:', err);
        this.toastr.error('Failed to load departments');
      }
    });
  }

  fetchEmployee(id: string) {
    this.employeeService.getEmployees().subscribe({
      next: employees => {
        const data = employees.find(emp => emp.id === +id);
        if (data) {
          this.employee = {
            id: data.id,
            name: data.name,
            department: data.department?.id || ''
          };
        } else {
          this.toastr.error('Employee not found');
          this.router.navigate(['/employees']);
        }
      },
      error: err => {
        console.error('Error loading employee:', err);
        this.toastr.error('Failed to load employee data');
        this.router.navigate(['/employees']);
      }
    });
  }

  onSubmit() {
    if (this.employeeId) {
      const updatedEmployee = {
        name: this.employee.name,
        department: this.employee.department
      };

      this.employeeService.updateEmployee(+this.employeeId, updatedEmployee).subscribe({
        next: () => {
          this.toastr.success('Employee updated successfully!');
          this.router.navigate(['/employees']);
        },
        error: err => {
          console.error('Update error:', err);
          this.toastr.error('Failed to update employee.');
        }
      });
    }
  }
}
