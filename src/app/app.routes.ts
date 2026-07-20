import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { EmployeeListComponent } from './pages/employee-list/employee-list';
import { EmployeeFormComponent } from './pages/employee-form/employee-form';
import { NotFound } from './pages/not-found/not-found';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent, title: 'EMS - Login' },
  { path: 'list', component: EmployeeListComponent, canActivate: [authGuard], title: 'EMS - Employee List' },
  { path: 'new-employee', component: EmployeeFormComponent, canActivate: [authGuard], title: 'EMS - Add Employee' },
  { path: 'edit-employee/:id', component: EmployeeFormComponent, canActivate: [authGuard], title: 'EMS - Edit Employee' },
  { path: '**', component: NotFound }
];