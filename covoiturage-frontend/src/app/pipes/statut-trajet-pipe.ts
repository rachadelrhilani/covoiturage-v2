import { Pipe, PipeTransform } from '@angular/core';
import { StatutTrajet } from '../models/trajet.model';

@Pipe({
  name: 'statutTrajet',
})
export class StatutTrajetPipe implements PipeTransform {
  private readonly labels: Record<StatutTrajet, string> = {
    PLANIFIE: 'Planifié',
    EN_COURS: 'En cours',
    TERMINE: 'Terminé',
    ANNULE: 'Annulé',
  };

  transform(statut: StatutTrajet, placesRestantes?: number): string {
    if (placesRestantes !== undefined && placesRestantes <= 0 && statut === 'PLANIFIE') {
      return 'Complet';
    }
    return this.labels[statut] ?? statut;
  }
}