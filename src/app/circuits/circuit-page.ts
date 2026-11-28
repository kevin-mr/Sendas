import { DOCUMENT } from '@angular/common';
import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, effect, inject, Injector, signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { LucideArrowLeft, LucideChevronRight, LucideClock, LucideCompass, LucideLandmark, LucideMapPin, LucideWallet } from '@lucide/angular';
import type { Circuit } from '../../../contracts/circuit';
import { CircuitCatalogService, preparedCircuitId } from './circuit-catalog.service';
import { CircuitPhoto } from './circuit-photo';
import { CircuitProgress } from './circuit-progress';
import { CircuitSessionService } from './circuit-session.service';
import type { StopPage } from './stop-page';

@Component({
  selector: 'sendas-circuit-page',
  imports: [
    CircuitPhoto, CircuitProgress, RouterLink, RouterOutlet, LucideArrowLeft, LucideChevronRight,
    LucideClock, LucideCompass, LucideLandmark, LucideMapPin, LucideWallet,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './circuit-page.html',
})
export class CircuitPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly document = inject(DOCUMENT);
  protected readonly catalog = inject(CircuitCatalogService);
  protected readonly sessionStore = inject(CircuitSessionService);
  private readonly params = toSignal(this.route.paramMap, { requireSync: true });
  protected readonly circuitId = computed(() => this.params().get('circuitId') ?? '');
  protected readonly circuit = computed(() => this.catalog.find(this.circuitId()));
  protected readonly isSaved = computed(() => this.catalog.savedCircuits().some(({ id }) => id === this.circuitId()));
  protected readonly session = computed(() => {
    const active = this.sessionStore.session();
    return active?.circuit.id === this.circuitId() ? active : null;
  });
  protected readonly completedCount = computed(() => this.session()?.completedMissionIds.length ?? 0);
  protected readonly prepared = computed(() => this.circuitId() === preparedCircuitId);
  protected readonly detailOpen = signal(false);
  protected readonly stopUnavailable = signal(false);
  private listScrollTop: number | null = null;

  constructor() {
    effect(() => {
      if (this.prepared()) {
        if (this.catalog.preparedStatus() === 'idle') {
          this.catalog.loadPrepared();
        }
      } else if (!this.circuit()) {
        void this.router.navigate(['/'], { replaceUrl: true, info: 'circuit-unavailable' });
      }
    });
  }

  protected start(circuit: Circuit): void {
    this.sessionStore.start(circuit);
    afterNextRender(() => this.document.getElementById('circuit-progress')?.focus(), {
      injector: this.injector,
    });
  }

  protected openStop(): void {
    this.stopUnavailable.set(false);
    this.listScrollTop = this.document.defaultView?.scrollY ?? 0;
    this.detailOpen.set(true);
  }

  protected closeStop(detail: StopPage): void {
    this.detailOpen.set(false);
    if (this.router.currentNavigation()?.extras.info === 'stop-unavailable') {
      this.stopUnavailable.set(true);
      return;
    }
    const stopId = detail.stopId();
    const scrollTop = this.listScrollTop;
    if (!stopId) {
      return;
    }
    afterNextRender(() => {
      const row = this.document.getElementById(`stop-${stopId}`);
      const window = this.document.defaultView;
      if (window && row) {
        // Restore after Angular schedules its own history scroll.
        window.requestAnimationFrame(() => {
          if (!this.detailOpen() && row.isConnected) {
            row.focus({ preventScroll: scrollTop !== null });
            if (scrollTop !== null) {
              window.scrollTo({ top: scrollTop, behavior: 'instant' });
            }
          }
        });
      }
    }, { injector: this.injector });
  }
}
