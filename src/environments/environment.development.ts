import type { Circuit } from '../../contracts/circuit';
import type { FirebaseOptions } from 'firebase/app';

export const environment: {
  firebase: FirebaseOptions | null;
  appCheckSiteKey: string | null;
  useEmulators: boolean;
  simulation: (() => Promise<Circuit>) | null;
} = {
  simulation: () => import('../../contracts/circuit.example.json').then(({ default: circuit }) => ({ ...circuit, source: 'fixture', city: 'Tarija', theme: 'historico-cultural' })),
  firebase: {
    projectId: 'demo-sendas',
    apiKey: 'demo-sendas-local',
    appId: '1:1234567890:web:0000000000000000000000',
  },
  appCheckSiteKey: null,
  useEmulators: true,
};
