import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `<header>
      <h1>{{ title() }}</h1>
    </header>
    <nav>
      <a routerLink="/home">Home</a>
      <a routerLink="/sub1">Sub1</a>
      <a routerLink="/sub2">Sub2</a>
    </nav>
    <main>
      <router-outlet />
    </main>`,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('testSSG');
}
