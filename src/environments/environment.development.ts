import type { FirebaseOptions } from 'firebase/app';

export const environment: {
  firebase: FirebaseOptions | null;
  appCheckSiteKey: string | null;
  useEmulators: boolean;
} = {
  firebase: {
    projectId: 'demo-sendas',
    apiKey: 'demo-sendas-local',
    appId: '1:1234567890:web:0000000000000000000000',
  },
  appCheckSiteKey: null,
  useEmulators: true,
};
