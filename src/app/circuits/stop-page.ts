import { DOCUMENT } from '@angular/common';
import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, effect, inject, Injector,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  LucideArrowLeft, LucideBookOpen, LucideClock, LucideCompass,
  LucideFlag, LucideInfo, LucideMapPin, LucideWallet,
} from '@lucide/angular';
import { CircuitCatalogService } from './circuit-catalog.service';
import { CircuitPhoto } from './circuit-photo';
import { CircuitProgress } from './circuit-progress';
import { CircuitSessionService } from './circuit-session.service';
import { MissionConfirmation } from './mission-confirmation';

@Component({
  selector: 'sendas-stop-page',
  imports: [
    CircuitPhoto, CircuitProgress, MissionConfirmation, RouterLink, LucideArrowLeft, LucideBookOpen, LucideClock,
    LucideCompass, LucideFlag, LucideInfo, LucideMapPin, LucideWallet,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stop-page.html',
})
export class StopPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly sessionStore = inject(CircuitSessionService);
  protected readonly catalog = inject(CircuitCatalogService);
  private readonly params = toSignal(this.route.paramMap, { requireSync: true });
  private readonly circuitParams = toSignal(this.route.parent!.paramMap, { requireSync: true });

  readonly stopId = computed(() => this.params().get('stopId') ?? '');
  protected readonly circuitId = computed(() => this.circuitParams().get('circuitId') ?? '');
  protected readonly circuit = computed(() => this.catalog.find(this.circuitId()));
  protected readonly stops = computed(() => this.circuit()?.stops ?? []);
  protected readonly stop = computed(() => this.stops().find((item) => item.id === this.stopId()));
  protected readonly stopNumber = computed(() => this.stops().findIndex((item) => item.id === this.stopId()) + 1);
  protected readonly showPhoto = computed(() => this.circuit()?.source === 'prepared' && this.stopId() === 'casa-dorada');
  protected readonly session = computed(() => {
    const active = this.sessionStore.session();
    return active?.circuit.id === this.circuitId() ? active : null;
  });

  protected completeMission(): void {
    const stop = this.stop();
    if (stop && this.session() && this.sessionStore.completeMission(stop.mission.id) &&
        this.sessionStore.finished()) {
      void this.router.navigate(['/circuitos', this.circuitId(), 'completado']);
    }
  }

  constructor() {
    effect(() => {
      if (!this.circuit()) {
        return;
      }
      if (!this.stop()) {
        void this.router.navigate(['/circuitos', this.circuitId()], {
          replaceUrl: true,
          info: 'stop-unavailable',
        });
        return;
      }
      afterNextRender(() => this.document.getElementById('stop-title')?.focus(), {
        injector: this.injector,
      });
    });
  }
}
