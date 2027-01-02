import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { TrajetsPage } from './components/trajets-page/trajets-page';

@Component({
  selector: 'app-root',
  imports: [Header, TrajetsPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  totalTrajets = signal(0);
}