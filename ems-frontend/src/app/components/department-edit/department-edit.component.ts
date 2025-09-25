import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentService } from '../../services/department.service';

@Component({
  selector: 'app-department-edit',
  templateUrl: './department-edit.component.html',
  styleUrls: ['./department-edit.component.css']
})
export class DepartmentEditComponent implements OnInit {

  departmentId: any;
  department: any = { name: '' };

  constructor(
    private route: ActivatedRoute,
    private departmentService: DepartmentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.departmentId = this.route.snapshot.paramMap.get('id');
    if (this.departmentId) {
      this.fetchDepartment(this.departmentId);
    }
  }

  fetchDepartment(id: any) {
    this.departmentService.getDepartment(id).subscribe({
      next: data => this.department = data,
      error: err => {
        console.error('Error loading department:', err);
        alert('Department not found.');
        this.router.navigate(['/departments']);
      }
    });
  }

  updateDepartment() {
    if (this.departmentId) {
      this.departmentService.updateDepartment(this.departmentId, this.department).subscribe({
        next: () => {
          alert('Department updated successfully');
          this.router.navigate(['/departments']);
        },
        error: err => {
          console.error('Error updating department:', err);
          alert('Failed to update department');
        }
      });
    }
  }

  deleteDepartment() {
    if (confirm('Are you sure you want to delete this department?')) {
      this.departmentService.deleteDepartment(this.departmentId).subscribe({
        next: () => {
          alert('Department deleted successfully');
          this.router.navigate(['/departments']);
        },
        error: err => {
          console.error('Error deleting department:', err);
          alert('Failed to delete department');
        }
      });
    }
  }
}
