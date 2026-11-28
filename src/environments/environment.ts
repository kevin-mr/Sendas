import type { FirebaseOptions } from 'firebase/app';

export const environment: {
  firebase: FirebaseOptions | null;
  appCheckSiteKey: string | null;
  useEmulators: boolean;
} = {
  firebase: null,
  appCheckSiteKey: null,
  useEmulators: false,
};
