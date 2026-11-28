import { DOCUMENT } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideCheck, LucideLandmark } from '@lucide/angular';
import { CircuitProgress } from './circuit-progress';
import { CircuitSessionService } from './circuit-session.service';
import { MissionConfirmation } from './mission-confirmation';

@Component({
  imports: [CircuitProgress, MissionConfirmation, RouterLink, LucideCheck, LucideLandmark],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './completed-page.html',
})
export class CompletedPage {
  protected readonly session = inject(CircuitSessionService).session;

  constructor() {
    const document = inject(DOCUMENT);
    afterNextRender(() => document.getElementById('completed-title')?.focus());
  }
}
