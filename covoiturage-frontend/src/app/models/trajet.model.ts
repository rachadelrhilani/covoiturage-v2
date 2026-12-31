import { Conducteur } from './conducteur.model';
import { Vehicule } from './vehicule.model';
import { PointArret } from './point-arret.model';

export type StatutTrajet = 'PLANIFIE' | 'EN_COURS' | 'TERMINE' | 'ANNULE';

export interface Trajet {
  id: number;
  villeDepart: string;
  villeArrivee: string;
  dateDepart: string;
  placesPropose: number;
  placesRestantes: number;
  prixSegment: number | null;
  statut: StatutTrajet;
  conducteur: Conducteur;
  vehicule: Vehicule;
  pointsArret: PointArret[];
}