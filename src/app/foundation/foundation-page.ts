import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="foundation-panel surface" aria-labelledby="foundation-title">
      <h1 id="foundation-title">Sendas</h1>
      <p>Exploración histórico-cultural de Tarija.</p>
      <p class="notice notice--info">Los circuitos todavía no están disponibles.</p>
    </section>
  `,
})
export class FoundationPage {}
