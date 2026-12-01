import { inject, Injectable } from '@angular/core';
import { signInAnonymously } from 'firebase/auth';
import { httpsCallable } from 'firebase/functions';
import type { Circuit, GenerateCircuitRequest, GenerateCircuitResponse } from '../../../contracts/circuit';
import { environment } from '../../environments/environment';
import { FirebaseService } from '../shared/firebase.service';

@Injectable({ providedIn: 'root' })
export class CircuitGeneratorService {
  private readonly firebase = inject(FirebaseService);
  readonly canSimulate = environment.simulation !== null;

  async generate(input: GenerateCircuitRequest, signal: AbortSignal): Promise<Circuit> {
    const auth = this.firebase.getAuth();
    await auth.authStateReady();
    signal.throwIfAborted();
    if (!auth.currentUser) await signInAnonymously(auth);
    signal.throwIfAborted();
    const call = httpsCallable<GenerateCircuitRequest, GenerateCircuitResponse>(
      this.firebase.getFunctions(), 'generateCircuit', { timeout: 22000 },
    );
    const { data } = await call(input);
    signal.throwIfAborted();
    if (data?.circuit?.source !== 'gemini' && data?.circuit?.source !== 'fallback') throw new Error('Respuesta inválida');
    return data.circuit;
  }

  async simulate(): Promise<Circuit> {
    if (!environment.simulation) throw new Error('Simulación no disponible');
    return { ...await environment.simulation(), source: 'fixture' };
  }
}
