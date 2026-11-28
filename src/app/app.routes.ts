import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { CircuitSessionService } from './circuits/circuit-session.service';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Sendas · Tarija',
    loadComponent: () => import('./circuits/home-page').then(({ HomePage }) => HomePage),
  },
  {
    path: 'circuitos/:circuitId/completado',
    title: 'Circuito completado · Sendas',
    canActivate: [(route) => {
      const store = inject(CircuitSessionService);
      const router = inject(Router);
      const id = route.paramMap.get('circuitId');
      if (store.session()?.circuit.id === id) {
        return store.finished() || router.createUrlTree(['/circuitos', id]);
      }
      return router.createUrlTree(['/']);
    }],
    loadComponent: () => import('./circuits/completed-page').then(({ CompletedPage }) => CompletedPage),
  },
  {
    path: 'circuitos/:circuitId',
    title: 'Circuito · Sendas',
    loadComponent: () => import('./circuits/circuit-page').then(({ CircuitPage }) => CircuitPage),
    children: [
      {
        path: 'paradas/:stopId',
        title: 'Detalle de parada · Sendas',
        loadComponent: () => import('./circuits/stop-page').then(({ StopPage }) => StopPage),
      },
    ],
  },
  {
    path: 'generar-circuito', title: 'Generar circuito con IA · Sendas',
    loadComponent: () => import('./circuits/generator-page').then(({ GeneratorPage }) => GeneratorPage),
  },
  { path: '**', redirectTo: '' },
];
