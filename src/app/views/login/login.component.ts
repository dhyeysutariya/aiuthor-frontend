import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <h2>Login</h2>
      <input placeholder="Username" [(ngModel)]="username" />
      <input placeholder="Password" [(ngModel)]="password" type="password"/>
      <button (click)="login()">Login</button>
      <div>{{msg}}</div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  msg = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: e => this.msg = JSON.stringify(e.error)
    });
  }
}
