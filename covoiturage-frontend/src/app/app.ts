import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TrajetService } from './services/trajet.service';
import { Trajet } from './models/trajet.model';

@Component({
  selector: 'app-root',
  imports: [DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly trajetService = inject(TrajetService);

  trajets = signal<Trajet[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.trajetService.getTrajets().subscribe({
      next: (data) => {
        this.trajets.set(data);
        this.loading.set(false);
      },
      error: (err: unknown) => {
        this.error.set('Impossible de charger les trajets.');
        this.loading.set(false);
        console.error(err);
      },
    });
  }
}