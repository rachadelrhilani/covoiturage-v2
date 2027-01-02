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

  filtrerTrajets(trajets: Trajet[], depart: string, arrivee: string): Trajet[] {
    const dep = depart.trim().toLowerCase();
    const arr = arrivee.trim().toLowerCase();
    if (!dep && !arr) return trajets;

    return trajets.filter((trajet) => {
      if (trajet.pointsArret && trajet.pointsArret.length >= 2) {
        const etapes = [...trajet.pointsArret].sort((a, b) => a.ordre - b.ordre);
        const indexDep = dep
          ? etapes.findIndex((p) => p.ville.toLowerCase().includes(dep))
          : 0;
        const indexArr = arr
          ? etapes.findIndex(
              (p, i) => i > indexDep && p.ville.toLowerCase().includes(arr)
            )
          : etapes.length - 1;

        if (dep && indexDep === -1) return false;
        if (arr && indexArr === -1) return false;
        return indexDep < indexArr;
      }

      const matchDep = !dep || trajet.villeDepart.toLowerCase().includes(dep);
      const matchArr = !arr || trajet.villeArrivee.toLowerCase().includes(arr);
      return matchDep && matchArr;
    });
  }
}