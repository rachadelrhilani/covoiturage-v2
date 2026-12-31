import { DatePipe } from '@angular/common';
import { Component, computed, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Trajet } from '../../models/trajet.model';
import { StatutTrajetPipe } from '../../pipes/statut-trajet-pipe';

@Component({
  selector: 'app-trajet-detail',
  imports: [DatePipe, FormsModule, StatutTrajetPipe],
  templateUrl: './trajet-detail.html',
  styleUrl: './trajet-detail.css',
})
export class TrajetDetail {
  trajet = input.required<Trajet>();
  retour = output<void>();

  // Étapes triées par ordre croissant
  etapesTriees = computed(() =>
    [...this.trajet().pointsArret].sort((a, b) => a.ordre - b.ordre)
  );

  // Sélections réactives (Signals)
  monteeId = signal<number | null>(null);
  descenteId = signal<number | null>(null);
  nbPlaces = signal<number>(1);

  constructor() {
    // Initialise montée = 1re étape et descente = dernière étape à l'ouverture
    effect(() => {
      const etapes = this.etapesTriees();
      if (etapes.length >= 2) {
        this.monteeId.set(etapes[0].id);
        this.descenteId.set(etapes[etapes.length - 1].id);
      } else {
        this.monteeId.set(null);
        this.descenteId.set(null);
      }
      this.nbPlaces.set(this.trajet().placesRestantes > 0 ? 1 : 0);
    });
  }

  etapeMontee = computed(() =>
    this.etapesTriees().find((p) => p.id === this.monteeId()) ?? null
  );

  etapeDescente = computed(() =>
    this.etapesTriees().find((p) => p.id === this.descenteId()) ?? null
  );

  // Validation : montée avant descente
  erreurParcours = computed(() => {
    const montee = this.etapeMontee();
    const descente = this.etapeDescente();
    if (!montee || !descente) return null;
    if (montee.ordre >= descente.ordre) {
      return 'La ville de montée doit être située avant la ville de descente.';
    }
    return null;
  });

  // Validation : nombre de places
  erreurPlaces = computed(() => {
    const places = this.nbPlaces();
    const max = this.trajet().placesRestantes;
    if (max <= 0) {
      return 'Ce trajet est complet.';
    }
    if (!Number.isInteger(places) || places < 1) {
      return 'Le nombre de places doit être au moins 1.';
    }
    if (places > max) {
      return `Vous ne pouvez pas réserver plus de ${max} place(s).`;
    }
    return null;
  });

  selectionValide = computed(
    () => !this.erreurParcours() && !this.erreurPlaces()
  );

  // Prix unitaire et total calculés en direct
  prixUnitaire = computed(() => {
    if (this.erreurParcours()) return null;
    const montee = this.etapeMontee();
    const descente = this.etapeDescente();
    if (montee && descente) {
      return descente.prix - montee.prix;
    }
    return this.trajet().prixSegment;
  });

  prixTotal = computed(() => {
    if (!this.selectionValide()) return null;
    const unit = this.prixUnitaire();
    if (unit === null) return null;
    return unit * this.nbPlaces();
  });

  onRetour(): void {
    this.retour.emit();
  }
}