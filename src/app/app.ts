import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroesStore } from './heroes/store/heroes.store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
   
  public store = inject(HeroesStore);
}
