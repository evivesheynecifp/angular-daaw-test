import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KitchenComponent } from './kitchen/kitchen.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, KitchenComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('sushi-maker');
}
