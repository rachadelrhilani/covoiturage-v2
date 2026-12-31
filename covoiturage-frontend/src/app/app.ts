import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Trajet } from './models/trajet.model';
import { TrajetService } from './services/trajet.service';
import { Header } from './components/header/header';
import { TrajetCard } from './components/trajet-card/trajet-card';
import { TrajetDetail } from './components/trajet-detail/trajet-detail';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Header, TrajetCard, TrajetDetail],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly trajetService = inject(TrajetService);
  trajetSelectionne = signal<Trajet | null>(null);

  trajets = signal<Trajet[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);


  villeDepartFiltre = signal('');
  villeArriveeFiltre = signal('');

  trajetsFiltres = computed(() => {
    const dep = this.villeDepartFiltre().trim().toLowerCase();
    const arr = this.villeArriveeFiltre().trim().toLowerCase();

    return this.trajets().filter((trajet) => {
      if (!dep && !arr) return true;

      if (trajet.pointsArret && trajet.pointsArret.length >= 2) {
        const etapesTriees = [...trajet.pointsArret].sort((a, b) => a.ordre - b.ordre);
        const indexDepart = dep
          ? etapesTriees.findIndex((p) => p.ville.toLowerCase().includes(dep))
          : 0;
        const indexArrivee = arr
          ? etapesTriees.findIndex(
              (p, i) => i > indexDepart && p.ville.toLowerCase().includes(arr)
            )
          : etapesTriees.length - 1;

        if (dep && indexDepart === -1) return false;
        if (arr && indexArrivee === -1) return false;
        return indexDepart < indexArrivee;
      }

      const matchDep = !dep || trajet.villeDepart.toLowerCase().includes(dep);
      const matchArr = !arr || trajet.villeArrivee.toLowerCase().includes(arr);
      return matchDep && matchArr;
    });
  });

  ngOnInit(): void {
    this.trajetService.getTrajets().subscribe({
      next: (data) => {
        this.trajets.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Impossible de charger les trajets.');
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