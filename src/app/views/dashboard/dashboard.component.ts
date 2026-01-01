import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink   // ✅ REQUIRED for [routerLink] in standalone
  ],
  template: `
    <div>
      <h2>Welcome {{ me?.username }}</h2>
      <button (click)="logout()">Logout</button>

      <h3>Your Documents</h3>

      <ul *ngIf="documents.length; else empty">
        <li *ngFor="let doc of documents">
          <a [routerLink]="['/document', doc.id]">
            {{ doc.file?.split('/')!.pop() || 'Untitled document' }}
          </a>
        </li>
      </ul>

      <ng-template #empty>
        <p>No documents found.</p>
      </ng-template>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  me: { username: string } | null = null;
  documents: Array<{ id: string; file?: string }> = [];

  constructor(
    private auth: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadMe();
    this.loadDocuments();
  }

  private loadMe(): void {
    this.auth.me().subscribe({
      next: user => (this.me = user),
      error: () => this.router.navigate(['/login'])
    });
  }

  private loadDocuments(): void {
    this.http
      .get<Array<{ id: string; file?: string }>>(
        'http://localhost:8000/api/documents/',
        { withCredentials: true } // ✅ sends aiuthor-access cookie
      )
      .subscribe({
        next: docs => (this.documents = docs),
        error: err => console.error('Failed to load documents', err)
      });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
