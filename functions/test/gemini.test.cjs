const assert = require('node:assert/strict');
const { test } = require('node:test');
const { parseRequest, normalizeResult } = require('../lib/gemini');
const example = require('../../contracts/circuit.example.json');
const input = { availableMinutes: 60, weather: 'rain', partySize: 2, budgetTotalBob: 40 };

test('valida cuatro campos y admite presupuesto cero', () => {
  assert.equal(parseRequest({ ...input, budgetTotalBob: 0 }).budgetTotalBob, 0);
  for (const change of [{ partySize: 1.2 }, { weather: '' }, { budgetTotalBob: 0.001 }, { availableMinutes: null }, { extra: true }]) {
    assert.throws(() => parseRequest({ ...input, ...change }), { code: 'invalid-argument' });
  }
});

test('normaliza costos parciales y rechaza superar presupuesto o tiempo', () => {
  const raw = { ...example, status: 'ok', estimatedMinutes: 30, estimatedTotalBob: 30 };
  const result = normalizeResult(JSON.stringify(raw), input).circuit;
  assert.equal(result.estimatedTotalBob, null);
  assert.equal(result.source, 'gemini');
  assert.equal(new Set(result.stops.map((stop) => stop.mission.id)).size, 2);
  for (const candidate of [
    { ...raw, estimatedMinutes: 70 },
    { ...raw, estimatedTotalBob: 41 },
    { ...raw, stops: [{ ...raw.stops[0], estimatedGroupCostBob: 41 }, raw.stops[1]] },
    { status: 'no_feasible' },
  ]) assert.throws(() => normalizeResult(JSON.stringify(candidate), input), { code: 'failed-precondition' });
});
