import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trajet } from '../models/trajet.model';

@Injectable({
  providedIn: 'root',
})
export class TrajetService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/trajets';

  getTrajets(): Observable<Trajet[]> {
    return this.http.get<Trajet[]>(this.apiUrl);
  }
}