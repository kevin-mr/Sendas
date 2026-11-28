import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import Ajv from 'ajv';
import type { Circuit } from '../../../contracts/circuit';
import circuitSchema from '../../../contracts/circuit.schema.json';
import { CircuitSessionService } from './circuit-session.service';

export const preparedCircuitId = 'tarija-historico-cultural';
const savedCircuitsKey = 'sendas.saved-circuits';

type PreparedCircuitState =
  | { status: 'idle' | 'loading' | 'error' }
  | { status: 'ready'; circuit: Circuit };

const matchesSchema = new Ajv({ strict: true }).compile<Circuit>(circuitSchema);

function isValidCircuit(value: unknown): value is Circuit {
  if (!matchesSchema(value)) {
    return false;
  }
  const stopIds = new Set(value.stops.map((stop) => stop.id));
  const missionIds = new Set(value.stops.map((stop) => stop.mission.id));
  return stopIds.size === value.stops.length && missionIds.size === value.stops.length;
}

@Injectable({ providedIn: 'root' })
export class CircuitCatalogService {
  private readonly http = inject(HttpClient);
  private readonly sessionStore = inject(CircuitSessionService);
  private readonly preparedState = signal<PreparedCircuitState>({ status: 'idle' });
  private readonly generated = signal<Circuit | null>(null);
  private readonly document = inject(DOCUMENT);
  private readonly saved = signal<Circuit[]>(this.readSaved());

  readonly savedCircuits = this.saved.asReadonly();
  readonly preparedStatus = computed(() => this.preparedState().status);
  readonly prepared = computed(() => {
    const state = this.preparedState();
    return state.status === 'ready' ? state.circuit : null;
  });

  find(id: string): Circuit | null {
    const active = this.sessionStore.session()?.circuit;
    if (active?.id === id) {
      return active;
    }
    if (id === preparedCircuitId) {
      return this.prepared();
    }
    const result = this.generated();
    return result?.id === id ? result : this.saved().find((circuit) => circuit.id === id) ?? null;
  }

  saveGeneratedCircuit(circuit: Circuit): void {
    if (circuit.source === 'prepared' || this.saved().some(({ id }) => id === circuit.id)) return;
    const saved = [circuit, ...this.saved()];
    this.saved.set(saved);
    try {
      this.document.defaultView?.sessionStorage.setItem(savedCircuitsKey, JSON.stringify(saved));
    } catch {
      // The current app session can still use the in-memory list.
    }
  }

  private readSaved(): Circuit[] {
    try {
      const stored = this.document.defaultView?.sessionStorage.getItem(savedCircuitsKey);
      const value: unknown = stored ? JSON.parse(stored) : [];
      return Array.isArray(value)
        ? value.filter((item): item is Circuit => isValidCircuit(item) &&
          item.source !== 'prepared' && item.id !== preparedCircuitId)
        : [];
    } catch {
      return [];
    }
  }

  setGeneratedCircuit(value: unknown): value is Circuit {
    if (!isValidCircuit(value) || value.source === 'prepared' || value.id === preparedCircuitId) {
      return false;
    }
    this.generated.set(value);
    return true;
  }

  loadPrepared(): void {
    const status = this.preparedStatus();
    if (status === 'loading' || status === 'ready') {
      return;
    }
    this.preparedState.set({ status: 'loading' });
    this.http.get<unknown>(`data/${preparedCircuitId}.json`, { timeout: 10000 }).subscribe({
      next: (value) => {
        if (isValidCircuit(value) && value.source === 'prepared' && value.id === preparedCircuitId) {
          this.preparedState.set({ status: 'ready', circuit: value });
        } else {
          this.preparedState.set({ status: 'error' });
        }
      },
      error: () => this.preparedState.set({ status: 'error' }),
    });
  }
}
