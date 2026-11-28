import { Injectable } from '@angular/core';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth';
import { connectFunctionsEmulator, getFunctions, type Functions } from 'firebase/functions';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private app?: FirebaseApp;
  private auth?: Auth;
  private functions?: Functions;

  getAuth(): Auth {
    if (!this.auth) {
      this.auth = getAuth(this.getApp());
      if (environment.useEmulators) {
        connectAuthEmulator(this.auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      }
    }
    return this.auth;
  }

  getFunctions(): Functions {
    if (!this.functions) {
      this.functions = getFunctions(this.getApp(), 'us-central1');
      if (environment.useEmulators) {
        connectFunctionsEmulator(this.functions, '127.0.0.1', 5001);
      }
    }
    return this.functions;
  }

  private getApp(): FirebaseApp {
    if (this.app) {
      return this.app;
    }
    if (!environment.firebase || (!environment.useEmulators && !environment.appCheckSiteKey)) {
      throw new Error('Falta configurar Firebase o la clave pública de App Check.');
    }
    const app = initializeApp(environment.firebase);
    if (!environment.useEmulators && environment.appCheckSiteKey) {
      initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(environment.appCheckSiteKey),
        isTokenAutoRefreshEnabled: true,
      });
    }
    this.app = app;
    return app;
  }
}
