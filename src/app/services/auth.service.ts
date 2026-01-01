import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> { 
    return this.http.post(`${this.api}/api/auth/user/login/`, { username, password }, { withCredentials: true });
  }

  me(): Observable<any> {
    return this.http.get(`${this.api}/api/user/me/`, { withCredentials: true });
  }

  logout(): void {
    document.cookie = 'aiuthor-access=; Max-Age=0; path=/;';
  }

  getToken(): string | null {
    const match = document.cookie.match(/(^|;) ?aiuthor-access=([^;]*)/);
    return match ? match[2] : null;
  }
}
