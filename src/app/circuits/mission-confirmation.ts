import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LucideBadgeCheck } from '@lucide/angular';

@Component({
  selector: 'sendas-mission-confirmation',
  imports: [LucideBadgeCheck],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="notice mission-confirmation" role="status">
      <svg lucideBadgeCheck aria-hidden="true"></svg>
      <div><strong>Misión completada</strong><br>Sticker: {{ title() }}</div>
    </div>
  `,
})
export class MissionConfirmation {
  readonly title = input.required<string>();
}
