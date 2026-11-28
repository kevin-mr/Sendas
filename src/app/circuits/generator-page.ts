import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideSparkles } from '@lucide/angular';
import type { Weather, GenerateCircuitRequest } from '../../../contracts/circuit';
import limits from '../../../contracts/generation-limits.json';
import { CircuitCatalogService, preparedCircuitId } from './circuit-catalog.service';
import { CircuitGeneratorService } from './circuit-generator.service';

const numberRange = (min: number, max: number, decimal = false) => [
  Validators.required, Validators.min(min), Validators.max(max),
  Validators.pattern(decimal ? /^\d+(\.\d{1,2})?$/ : /^\d+$/),
];
const weatherLabels: Record<Weather, string> = {
  sunny: 'Soleado', cloudy: 'Nublado', rain: 'Lluvia', hot: 'Caluroso', cold: 'Frío',
};

@Component({
  selector: 'sendas-generator-page',
  imports: [ReactiveFormsModule, RouterLink, LucideArrowLeft, LucideSparkles],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './generator-page.html',
})
export class GeneratorPage {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly catalog = inject(CircuitCatalogService);
  private readonly generator = inject(CircuitGeneratorService);
  private request?: AbortController;
  protected readonly prepared = ['/circuitos', preparedCircuitId];
  protected readonly simulation = this.generator.canSimulate &&
    inject(ActivatedRoute).snapshot.queryParamMap.get('simular') === '1';
  protected readonly weatherOptions = (limits.weather as Weather[]).map((value) => ({ value, label: weatherLabels[value] }));
  protected readonly loading = signal(false);
  protected readonly error = signal<'unavailable' | 'infeasible' | 'timeout' | null>(null);
  protected readonly form = new FormGroup({
    availableMinutes: new FormControl<number | null>(null, numberRange(1, limits.availableMinutes)),
    weather: new FormControl<Weather | null>(null, Validators.required),
    partySize: new FormControl<number | null>(null, numberRange(1, limits.partySize)),
    budgetTotalBob: new FormControl<number | null>(null, numberRange(0, limits.budgetTotalBob, true)),
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.request?.abort());
  }

  protected async submit(): Promise<void> {
    if (this.loading()) return;
    this.error.set(null);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      const field = Object.entries(this.form.controls).find(([, control]) => control.invalid)?.[0];
      if (field) this.document.getElementById(field)?.focus();
      return;
    }
    const request = new AbortController();
    this.request = request;
    this.loading.set(true);
    const timer = setTimeout(() => {
      if (this.request === request) {
        request.abort();
        this.error.set('timeout');
        this.loading.set(false);
      }
    }, 22000);
    try {
      const result = this.simulation ? await this.generator.simulate() :
        await this.generator.generate(this.form.getRawValue() as GenerateCircuitRequest, request.signal);
      if (request.signal.aborted) return;
      if (!this.catalog.setGeneratedCircuit(result)) throw new Error('Resultado inválido');
      await this.router.navigate(['/circuitos', result.id]);
    } catch (error) {
      if (request.signal.aborted) return;
      const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : null;
      const details = typeof error === 'object' && error !== null && 'details' in error ? error.details : null;
      const infeasible = code === 'functions/failed-precondition' && typeof details === 'object' &&
        details !== null && 'reason' in details && details.reason === 'NO_FEASIBLE_CIRCUIT';
      this.error.set(infeasible ? 'infeasible' : code === 'functions/deadline-exceeded' ? 'timeout' : 'unavailable');
    } finally {
      clearTimeout(timer);
      if (this.request === request && !request.signal.aborted) this.loading.set(false);
    }
  }
}
