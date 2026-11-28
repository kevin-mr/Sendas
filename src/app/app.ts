import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'sendas-root',
  imports: [RouterLink, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="app-header">
      <div class="container">
        <a class="wordmark" routerLink="/">Sendas<span aria-hidden="true">.</span></a>
      </div>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
})
export class App {}
