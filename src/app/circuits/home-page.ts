import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideArrowRight, LucideBot, LucideCheck, LucideClock, LucideLandmark, LucideMapPin } from '@lucide/angular';
import { CircuitCatalogService } from './circuit-catalog.service';
import { CircuitPhoto } from './circuit-photo';

@Component({
  selector: 'sendas-home-page',
  imports: [CircuitPhoto, RouterLink, LucideArrowRight, LucideBot, LucideCheck, LucideClock, LucideLandmark, LucideMapPin],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly catalog = inject(CircuitCatalogService);
  protected readonly notice = inject(Router).currentNavigation()?.extras.info === 'circuit-unavailable';

  constructor() {
    if (this.catalog.preparedStatus() === 'idle') {
      this.catalog.loadPrepared();
    }
  }
}
