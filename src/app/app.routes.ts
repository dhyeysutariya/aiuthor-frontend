import { Routes } from '@angular/router';
import { DashboardComponent } from './views/dashboard/dashboard.component';
import { LoginComponent } from './views/login/login.component';
import { OnlyOfficeEditorComponent } from './views/onlyoffice-editor/onlyoffice-editor.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'document/:id', component: OnlyOfficeEditorComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/dashboard' }
];
