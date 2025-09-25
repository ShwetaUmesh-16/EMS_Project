import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DepartmentService } from '../../services/department.service';

@Component({
  selector: 'app-department-add',
  templateUrl: './department-add.component.html'
})
export class DepartmentAddComponent {

  department = { name: '' };

  constructor(
    private departmentService: DepartmentService,
    private router: Router
  ) { }

  onSubmit(): void {
    this.departmentService.addDepartment(this.department).subscribe({
      next: () => {
        alert('Department added successfully');
        this.router.navigate(['/departments']);
      },
      error: err => {
        console.error('Error adding department:', err);
        alert('Failed to add department');
      }
    });
  }
}
