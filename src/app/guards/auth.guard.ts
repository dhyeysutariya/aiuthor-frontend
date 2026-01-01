import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private http: HttpClient) {}
    authService = inject(AuthService)

  canActivate(): Observable<boolean> {
    return this.authService.me().pipe(
      map(() => true), // user is valid
      catchError(() => {
        this.router.navigate(['/login']);
        return of(false);
      })
    );
  }
}
