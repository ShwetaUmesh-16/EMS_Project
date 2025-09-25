import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DepartmentService } from '../../services/department.service';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'  
})

@Component({
  selector: 'app-department-list',
  templateUrl: './department-list.component.html'
})

export class DepartmentListComponent implements OnInit {
  departments: any[] = [];

  constructor(
    private deptService: DepartmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchDepartments();
  }

  fetchDepartments() {
    this.deptService.getDepartments().subscribe({
      next: data => this.departments = data,
      error: err => console.error('Error fetching departments', err)
    });
  }

  editDepartment(id: number) {
    this.router.navigate(['/edit-department', id]);
  }

  deleteDepartment(id: number) {
    if (confirm('Are you sure you want to delete this department?')) {
      this.deptService.deleteDepartment(id).subscribe({
        next: () => {
          alert('Department deleted successfully!');
          this.departments = this.departments.filter(d => d.id !== id);
        },
        error: err => {
          alert('Failed to delete department.');
          console.error('Delete error:', err);
        }
      });
    }
  }

  addDepartment() {
    this.router.navigate(['/add-department']);
  }
}
