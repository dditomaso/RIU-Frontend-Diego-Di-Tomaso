import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroesStore } from './heroes/store/heroes.store';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatProgressBarModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
   
  public store = inject(HeroesStore);
}
