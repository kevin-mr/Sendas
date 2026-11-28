import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LucideSignpost } from '@lucide/angular';

@Component({
  selector: 'sendas-root',
  imports: [RouterLink, RouterOutlet, LucideSignpost],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="app-header">
      <div class="container app-header-content">
        <a class="wordmark" routerLink="/">
          <span class="brand-mark"><svg lucideSignpost aria-hidden="true"></svg></span>
          <span>Sendas<span class="brand-period" aria-hidden="true">.</span></span>
        </a>
        <nav class="app-nav" aria-label="Navegación principal">
          <a class="nav-current" routerLink="/">Circuitos</a>
        </nav>
      </div>
    </header>
    <main class="container">
      <router-outlet />
    </main>
    <footer class="app-footer">
      <div class="container">Sendas <span>· Circuitos histórico-culturales de Tarija</span></div>
    </footer>
  `,
})
export class App {}
