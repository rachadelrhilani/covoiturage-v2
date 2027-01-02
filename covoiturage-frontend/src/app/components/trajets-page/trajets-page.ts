import { Component, OnInit, computed, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Trajet } from '../../models/trajet.model';
import { TrajetService } from '../../services/trajet.service';
import { TrajetCard } from '../trajet-card/trajet-card';
import { TrajetDetail } from '../trajet-detail/trajet-detail';

@Component({
  selector: 'app-trajets-page',
  imports: [FormsModule, TrajetCard, TrajetDetail],
  templateUrl: './trajets-page.html',
  styleUrl: './trajets-page.css',
})
export class TrajetsPage implements OnInit {
  private readonly trajetService = inject(TrajetService);

  countChange = output<number>();

  trajets = signal<Trajet[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  villeDepartFiltre = signal('');
  villeArriveeFiltre = signal('');
  trajetSelectionne = signal<Trajet | null>(null);

  trajetsFiltres = computed(() => {
    const filtered = this.trajetService.filtrerTrajets(
      this.trajets(),
      this.villeDepartFiltre(),
      this.villeArriveeFiltre()
    );
    this.countChange.emit(filtered.length);
    return filtered;
  });

  ngOnInit(): void {
    this.chargerTrajets();
  }

  chargerTrajets(): void {
    this.loading.set(true);
    this.error.set(null);

    this.trajetService.getTrajets().subscribe({
      next: (data) => {
        this.trajets.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur chargement trajets :', err);
        this.error.set('Impossible de contacter le serveur. Vérifiez que l’API est démarrée.');
        this.loading.set(false);
      },
    });
  }

  reinitialiserFiltres(): void {
    this.villeDepartFiltre.set('');
    this.villeArriveeFiltre.set('');
  }

  onTrajetSelected(trajet: Trajet): void {
    this.trajetSelectionne.set(trajet);
  }

  onRetourListe(): void {
    this.trajetSelectionne.set(null);
  }
}