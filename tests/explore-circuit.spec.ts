import { expect, test } from '@playwright/test';
import type { Circuit } from '../contracts/circuit';
import example from '../contracts/circuit.example.json';
import prepared from '../public/data/tarija-historico-cultural.json';

const preparedPath = '/circuitos/tarija-historico-cultural';

test('abre el preparado, consulta las cinco paradas e inicia con avance cero', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.route((url) => url.hostname !== '127.0.0.1', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('link', { name: 'Ver circuito' }).click();
  await expect(page.getByRole('heading', { name: prepared.title })).toBeVisible();

  const itinerary = page.getByRole('region', { name: 'Paradas del circuito' });
  const rows = itinerary.getByRole('listitem');
  await expect(rows).toHaveCount(5);
  await expect(itinerary.getByText(/A pie ·/)).toHaveCount(4);
  await expect(itinerary.getByRole('heading', { level: 3 })).toHaveText(prepared.stops.map((stop) => stop.name));
  await expect(page.getByRole('progressbar')).toHaveCount(0);

  for (const stop of prepared.stops) {
    const row = itinerary.getByRole('link', { name: stop.name });
    await row.click();
    const detail = page.getByRole('article', { name: stop.name, exact: true });
    await expect(detail.getByRole('heading', { level: 1, name: stop.name })).toBeFocused();
    await expect(detail.getByText(stop.location)).toBeVisible();
    await expect(detail.getByText(stop.visitReason)).toBeVisible();
    await expect(detail.getByText(stop.culturalFact)).toBeVisible();
    await expect(detail.getByRole('heading', { name: 'Misión', exact: true })).toHaveCount(1);
    await expect(detail.getByText(stop.mission.instruction)).toBeVisible();
    if (stop.estimatedGroupCostBob === 0) {
      await expect(detail.getByText('Bs 0', { exact: true })).toBeVisible();
    }
    if (!('openingHours' in stop) && !('accessNotes' in stop) && !('estimatedGroupCostBob' in stop)) {
      await expect(detail.getByRole('heading', { name: 'Datos prácticos' })).toHaveCount(0);
    }
    await detail.getByRole('link', { name: 'Volver al circuito' }).click();
    await expect(row).toBeFocused();
  }

  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await page.getByRole('link', { name: 'Ver circuito' }).click();
  await expect(page.getByRole('progressbar')).toHaveCount(0);
  await page.getByRole('button', { name: 'Iniciar circuito' }).click();
  await expect(page.getByRole('progressbar', { name: '0 de 5 misiones completadas' })).toBeVisible();
  await expect(rows.filter({ hasText: 'Pendiente' })).toHaveCount(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('sigue la composición de Inicio, Circuito y Detalle en móvil y escritorio', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const ai = page.getByRole('region', { name: 'Itinerario personalizado con IA' });
  const featured = page.getByRole('region', { name: 'Ruta destacada' });
  await expect(featured.getByRole('link', { name: 'Ver circuito' })).toBeVisible();
  expect((await featured.boundingBox())!.y).toBeGreaterThan((await ai.boundingBox())!.y);

  await page.setViewportSize({ width: 1440, height: 980 });
  expect((await featured.boundingBox())!.x).toBeGreaterThan((await ai.boundingBox())!.x);
  await featured.getByRole('link', { name: 'Ver circuito' }).click();
  const start = page.getByRole('button', { name: 'Iniciar circuito' });
  const cover = page.getByRole('img', { name: /Fachada de la Casa Dorada/ });
  await expect(cover).toBeVisible();
  expect((await start.boundingBox())!.y).toBeLessThan((await cover.boundingBox())!.y);

  await page.getByRole('link', { name: 'Casa Dorada', exact: true }).click();
  const mission = page.getByRole('complementary', { name: 'Misión y recorrido' });
  await expect(mission).toBeVisible();
  expect((await mission.boundingBox())!.x).toBeGreaterThan((await cover.boundingBox())!.x);

  await page.setViewportSize({ width: 390, height: 844 });
  expect((await mission.boundingBox())!.y).toBeGreaterThan((await cover.boundingBox())!.y);
  await page.getByRole('link', { name: 'Volver al circuito' }).click();
  await expect(start).toBeInViewport();
  expect((await start.boundingBox())!.y).toBeGreaterThan(750);
});

test('permite reintentar si falla la carga del activo o el contenido es inválido', async ({ page }) => {
  let attempts = 0;
  await page.route('**/data/tarija-historico-cultural.json', async (route) => {
    attempts += 1;
    if (attempts === 1) {
      await route.abort();
    } else if (attempts === 2) {
      await route.fulfill({ json: { ...prepared, stops: [] } });
    } else {
      await route.continue();
    }
  });
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('No pudimos cargar el circuito preparado.');
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ver circuito' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await expect(page.getByRole('link', { name: 'Ver circuito' })).toBeVisible();
  expect(attempts).toBe(3);
});

test('recupera enlaces a una parada ausente o a un itinerario perdido', async ({ page }) => {
  await page.goto(`${preparedPath}/paradas/casa-dorada`);
  await expect(page.getByRole('heading', { level: 1, name: 'Casa Dorada' })).toBeVisible();

  await page.goto(`${preparedPath}/paradas/no-existe`);
  await expect(page).toHaveURL(new RegExp(`${preparedPath}$`));
  await expect(page.getByText('Esta parada ya no está disponible.')).toBeVisible();

  await page.goto('/circuitos/resultado-perdido');
  await expect(page.getByText('Este itinerario ya no está disponible.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ver circuito' })).toBeVisible();
});

test('reutiliza la vista para un generado y conserva una sesión con avance', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Ver circuito' })).toBeVisible();

  // Supply the future WF-03 result through the catalog boundary without calling Gemini.
  const generated: Circuit = {
    ...example,
    id: 'generated-test',
    source: 'gemini',
    estimatedMinutes: 30,
    estimatedTotalBob: null,
    title: 'Resultado generado de prueba',
    stops: [...example.stops, prepared.stops[0]],
  };
  await page.evaluate((circuit) => {
    const { ng } = window as typeof window & {
      ng: { getComponent(element: Element): { catalog: { setGeneratedCircuit(value: Circuit): boolean } } };
    };
    const home = ng.getComponent(document.querySelector('sendas-home-page')!);
    if (!home.catalog.setGeneratedCircuit(circuit)) {
      throw new Error('El catálogo rechazó el resultado de prueba.');
    }
    const state = { navigationId: 0 };
    history.pushState(state, '', `/circuitos/${circuit.id}`);
    window.dispatchEvent(new PopStateEvent('popstate', { state }));
  }, generated);
  await expect(page.getByRole('heading', { level: 1, name: generated.title })).toBeVisible();
  await expect(page.getByText('No podemos confirmar el costo total.')).toBeVisible();
  const secondStop = generated.stops[1];
  const row = page.getByRole('link', { name: secondStop.name });
  await row.click();
  await expect(page.getByText(secondStop.mission.instruction)).toBeVisible();
  await page.getByRole('link', { name: 'Volver al circuito' }).click();
  await expect(page.getByRole('progressbar')).toHaveCount(0);
  await page.getByRole('button', { name: 'Iniciar circuito' }).click();
  await expect(page.getByRole('progressbar', { name: '0 de 3 misiones completadas' })).toBeVisible();

  await page.evaluate(() => {
    const { ng } = window as typeof window & {
      ng: {
        getComponent(element: Element): {
          sessionStore: { completeMission(missionId: string): boolean };
        };
      };
    };
    const component = ng.getComponent(document.querySelector('sendas-circuit-page')!);
    if (component.sessionStore.completeMission('invalid-mission')) throw new Error('Misión ajena aceptada.');
  });
  await expect(page.getByRole('progressbar', { name: '0 de 3 misiones completadas' })).toBeVisible();

  await row.click();
  await expect(page.getByText(secondStop.mission.instruction)).toBeVisible();
  await page.getByRole('button', { name: 'Marcar como completada' }).click();
  await page.getByRole('link', { name: 'Volver al circuito' }).click();
  await expect(page.getByRole('progressbar', { name: '1 de 3 misiones completadas' })).toBeVisible();
  await expect(row).toBeFocused();
  for (const stop of [generated.stops[0], generated.stops[2]]) {
    await page.getByRole('link', { name: stop.name, exact: true }).click();
    await page.getByRole('button', { name: 'Marcar como completada' }).click();
    if (stop === generated.stops[0]) await page.getByRole('link', { name: 'Volver al circuito' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Circuito completado' })).toBeVisible();
  await expect(page.getByRole('progressbar', { name: '3 de 3 misiones completadas' })).toBeVisible();
  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await page.getByRole('link', { name: 'Ver circuito' }).click();
  await page.getByRole('button', { name: 'Iniciar circuito' }).click();
  await expect(page.getByRole('progressbar', { name: '0 de 5 misiones completadas' })).toBeVisible();
});

test('completa las cinco misiones del preparado y desbloquea el souvenir una vez', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route((url) => url.hostname !== '127.0.0.1', (route) => route.abort());
  await page.goto(`${preparedPath}/completado`);
  await page.getByRole('link', { name: 'Ver circuito' }).click();
  await page.getByRole('button', { name: 'Iniciar circuito' }).click();
  for (const [index, stop] of prepared.stops.entries()) {
    const row = page.getByRole('link', { name: stop.name, exact: true });
    await row.click();
    await page.getByRole('button', { name: 'Marcar como completada' }).click();
    await expect(page.getByRole('status').filter({ hasText: stop.mission.sticker.title })).toHaveCount(1);
    if (index < 4) {
      await expect(page.getByRole('heading', { name: 'Souvenir digital' })).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Marcar como completada' })).toHaveCount(0);
      await page.getByRole('link', { name: 'Volver al circuito' }).click();
      if (index === 0) {
        await row.click();
        await expect(page.getByRole('status').filter({ hasText: stop.mission.sticker.title })).toHaveCount(1);
        await expect(page.getByRole('progressbar', { name: '1 de 5 misiones completadas' })).toBeVisible();
        await page.getByRole('link', { name: 'Volver al circuito' }).click();
      }
    }
  }
  await expect(page).toHaveURL(/\/completado$/);
  await expect(page.getByRole('heading', { name: 'Souvenir digital' })).toHaveCount(1);
  await expect(page.getByRole('progressbar', { name: '5 de 5 misiones completadas' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Resumen de stickers' }).getByRole('listitem')).toHaveCount(5);
  await page.reload();
  await expect(page.getByRole('heading', { name: /Explora Tarija/ })).toBeVisible();
});
