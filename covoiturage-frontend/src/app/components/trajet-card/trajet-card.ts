import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Trajet } from '../../models/trajet.model';
import { StatutTrajetPipe } from '../../pipes/statut-trajet-pipe';

@Component({
  selector: 'app-trajet-card',
  imports: [DatePipe, StatutTrajetPipe],
  templateUrl: './trajet-card.html',
  styleUrl: './trajet-card.css',
})
export class TrajetCard {
  trajet = input.required<Trajet>();
  selectTrajet = output<Trajet>();

  isComplet = computed(() => this.trajet().placesRestantes <= 0);

  onSelect(): void {
    this.selectTrajet.emit(this.trajet());
  }
}