import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DocumentsService {
  private baseUrl = 'http://localhost:8000/api/documents';

  constructor(private http: HttpClient) {}

  getOnlyOfficeConfig(documentId: string): Observable<any> {
  const token = this.getCookie('aiuthor-access');
    
  return this.http.get(
    `${this.baseUrl}/onlyoffice/config/${documentId}/`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}

private getCookie(name: string): string | null {
  
  const match = document.cookie.match(
    new RegExp('(^| )' + name + '=([^;]+)')
  );
  return match ? decodeURIComponent(match[2]) : null;
}


}
