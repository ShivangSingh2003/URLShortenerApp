import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShortenForm } from './features/shorten/shorten-form/shorten-form';

@Component({
  imports: [RouterOutlet, ShortenForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('URLShortenerApp');
}
