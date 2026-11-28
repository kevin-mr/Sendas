import { computed, Injectable, signal } from '@angular/core';
import type { Circuit, CircuitSession } from '../../../contracts/circuit';

@Injectable({ providedIn: 'root' })
export class CircuitSessionService {
  private readonly activeSession = signal<CircuitSession | null>(null);
  readonly session = this.activeSession.asReadonly();
  readonly finished = computed(() => {
    const session = this.session();
    return session !== null && session.circuit.stops.length > 0 &&
      session.circuit.stops.every(({ mission }) => session.completedMissionIds.includes(mission.id));
  });

  start(circuit: Circuit): void {
    this.activeSession.set({ circuit, completedMissionIds: [] });
  }

  completeMission(missionId: string): boolean {
    const session = this.session();
    if (!session || session.completedMissionIds.includes(missionId) ||
        !session.circuit.stops.some(({ mission }) => mission.id === missionId)) {
      return false;
    }
    this.activeSession.set({ ...session, completedMissionIds: [...session.completedMissionIds, missionId] });
    return true;
  }
}
