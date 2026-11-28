import type { Circuit } from '../../contracts/circuit';
import type { FirebaseOptions } from 'firebase/app';

export const environment: {
  firebase: FirebaseOptions | null;
  appCheckSiteKey: string | null;
  useEmulators: boolean;
  simulation: (() => Promise<Circuit>) | null;
} = {
  simulation: null,
  firebase: null,
  appCheckSiteKey: null,
  useEmulators: false,
};
