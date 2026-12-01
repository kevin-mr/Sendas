const assert = require('node:assert/strict');
const { test } = require('node:test');
const Ajv = require('ajv');
const { closestCircuit } = require('../lib/fallback');
const validate = new Ajv({ strict: true }).compile(require('../../contracts/circuit.schema.json'));
const input = { availableMinutes: 60, weather: 'sunny', partySize: 2, budgetTotalBob: 0 };

test('elige el tramo más corto del catálogo y cuenta visitas y traslados', () => {
  const { circuit } = closestCircuit(input);
  assert.ok(validate(circuit), JSON.stringify(validate.errors));
  assert.equal(circuit.source, 'fallback');
  assert.equal(circuit.stops.length, 2);
  assert.equal(circuit.stops[1].travelMinutesFromPrevious, 2);
  assert.equal(circuit.estimatedMinutes, 12);
  assert.equal(circuit.estimatedTotalBob, 0);
});

test('si no cabe un traslado o llueve ofrece una actividad sin desplazamiento', () => {
  for (const params of [{ ...input, availableMinutes: 1 }, { ...input, weather: 'rain' }]) {
    const { circuit } = closestCircuit(params);
    assert.ok(validate(circuit), JSON.stringify(validate.errors));
    assert.equal(circuit.stops.length, 1);
    assert.equal(circuit.stops[0].travelMinutesFromPrevious, 0);
    assert.ok(circuit.estimatedMinutes <= params.availableMinutes);
  }
});
