export interface PointArret {
  id: number;
  ville: string;
  ordre: number;
  heureDePassage: string; 
  prix: number;
}

export interface Conducteur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
}

export interface Vehicule {
  id: number;
  marque: string;
  modele: string;
  immatriculation: string;
  nombrePlaces: number;
  couleur?: string;
}

export interface Trajet {
  id: number;
  dateDepart: string;
  nombrePlacesDisponibles: number;
  conducteur: Conducteur;
  vehicule: Vehicule;
  pointsArret: PointArret[];
}