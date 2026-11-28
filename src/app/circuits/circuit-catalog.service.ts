import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import Ajv from 'ajv';
import type { Circuit } from '../../../contracts/circuit';
import circuitSchema from '../../../contracts/circuit.schema.json';
import { CircuitSessionService } from './circuit-session.service';

export const preparedCircuitId = 'tarija-historico-cultural';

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
    return result?.id === id ? result : null;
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
