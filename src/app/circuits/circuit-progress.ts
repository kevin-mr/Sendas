import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LucideFlag } from '@lucide/angular';

@Component({
  selector: 'sendas-circuit-progress',
  imports: [LucideFlag],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="surface progress-summary">
      <h2 class="section-heading"><svg lucideFlag aria-hidden="true"></svg> Progreso del circuito</h2>
      <label [attr.for]="progressId()">{{ completed() }} de {{ total() }} misiones completadas</label>
      <progress [id]="progressId()" [value]="completed()" [max]="total()"></progress>
    </section>
  `,
})
export class CircuitProgress {
  readonly progressId = input.required<string>();
  readonly completed = input.required<number>();
  readonly total = input.required<number>();
}
