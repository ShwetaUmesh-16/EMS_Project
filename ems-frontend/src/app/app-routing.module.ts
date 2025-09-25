import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { DepartmentListComponent } from './components/department-list/department-list.component';
import { EmployeeAddComponent } from './components/employee-add/employee-add.component';
import { DepartmentAddComponent } from './components/department-add/department-add.component';
import { EmployeeEditComponent } from './components/employee-edit/employee-edit.component';
import { DepartmentEditComponent } from './components/department-edit/department-edit.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'employees', component: EmployeeListComponent, canActivate: [AuthGuard] },
  { path: 'departments', component: DepartmentListComponent, canActivate: [AuthGuard] },
  { path: 'add-employee', component: EmployeeAddComponent, canActivate: [AuthGuard] },
  { path: 'edit-employee/:id', component: EmployeeEditComponent, canActivate: [AuthGuard] },
  { path: 'add-department', component: DepartmentAddComponent, canActivate: [AuthGuard] },
  { path: 'edit-department/:id', component: DepartmentEditComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
