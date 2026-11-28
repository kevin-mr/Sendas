import { expect, test, type Page } from '@playwright/test';

async function fill(page: Page, budget = '40') {
  await page.getByLabel('Tiempo disponible').fill('60');
  await page.getByLabel('Clima previsto').selectOption({ label: 'Lluvia' });
  await page.getByLabel('Cantidad de personas').fill('2');
  await page.getByLabel('Presupuesto total del grupo').fill(budget);
}

test('valida los campos, acepta Bs 0 y distingue la simulación hasta el souvenir', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/generar-circuito?simular=1');
  await page.getByRole('button', { name: 'Generar circuito' }).click();
  await expect(page.getByLabel('Tiempo disponible')).toBeFocused();
  await expect(page.locator('form [aria-invalid="true"]')).toHaveCount(4);
  await fill(page, '0');
  await page.getByRole('button', { name: 'Generar circuito' }).click();
  await expect(page.getByText('Itinerario simulado', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Guardar circuito' }).click();
  await expect(page.getByText('Circuito guardado en esta sesión.')).toBeVisible();
  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.reload();
  const saved = page.getByRole('region', { name: 'Circuitos guardados' });
  await expect(saved.getByRole('article')).toContainText('2 paradas');
  await saved.getByRole('link', { name: /Ver circuito:/ }).click();
  await expect(page.getByText('Circuito guardado en esta sesión.')).toBeVisible();
  await page.getByRole('button', { name: 'Iniciar circuito' }).click();
  for (let index = 1; index <= 2; index++) {
    await page.getByRole('link', { name: `Parada de ejemplo ${index}` }).click();
    await page.getByRole('button', { name: 'Marcar como completada' }).click();
    if (index === 1) await page.getByRole('link', { name: 'Volver al circuito' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Souvenir digital' })).toBeVisible();
});

test('conserva los datos ante inviabilidad y demora y permite abrir el preparado', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Generar con IA' }).click();
  await fill(page);
  await page.evaluate(() => {
    const angular = (window as unknown as { ng: { getComponent(node: Element): {
      generator: { generate: () => Promise<never> };
    } } }).ng;
    const component = angular.getComponent(document.querySelector('sendas-generator-page')!);
    let attempt = 0;
    component.generator.generate = async () => {
      if (attempt++ === 0) throw { code: 'functions/failed-precondition', details: { reason: 'NO_FEASIBLE_CIRCUIT' } };
      if (attempt === 2) throw { code: 'functions/deadline-exceeded' };
      return new Promise(() => {});
    };
  });
  await page.getByRole('button', { name: 'Generar circuito' }).click();
  await expect(page.getByRole('alert')).toContainText('No encontramos');
  await expect(page.getByLabel('Presupuesto total del grupo')).toHaveValue('40');
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await expect(page.getByRole('alert')).toContainText('tardó demasiado');
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await expect(page.getByText('Estamos preparando tu itinerario…')).toBeVisible();
  await page.getByRole('link', { name: 'Ver circuito preparado' }).click();
  await expect(page.getByRole('button', { name: 'Iniciar circuito' })).toBeVisible();
});
