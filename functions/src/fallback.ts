import { randomUUID } from 'node:crypto';
import type { Circuit, GenerateCircuitRequest, GenerateCircuitResponse, Stop } from '../../contracts/circuit';

const prepared = require('./prepared.json') as Circuit;

export function closestCircuit(input: GenerateCircuitRequest): GenerateCircuitResponse {
  const id = randomUUID();
  const outdoor = input.weather === 'sunny' || input.weather === 'cloudy';
  const stops: Stop[] = [];
  let estimatedMinutes = 0;

  if (outdoor) {
    // Compare contiguous pairs on the prepared route using their documented walking estimates.
    const pairs = prepared.stops.slice(1).map((stop, index) => ({
      stops: [prepared.stops[index], stop],
      travel: stop.travelMinutesFromPrevious ?? Number.POSITIVE_INFINITY,
    }));
    const closest = pairs.sort((a, b) => a.travel - b.travel)[0];
    if (closest && closest.travel + 10 <= input.availableMinutes) {
      for (const [index, stop] of closest.stops.entries()) {
        stops.push({
          ...stop,
          category: 'Cultural',
          visitMinutes: 5,
          travelMinutesFromPrevious: index ? closest.travel : 0,
          transportFromPrevious: index ? 'A pie' : undefined,
          estimatedGroupCostBob: 0,
          accessNotes: 'Actividad desde el espacio público. El tiempo se estima desde la primera parada.',
          mission: { ...stop.mission, instruction: 'Desde el espacio público, identifica un detalle del lugar y descríbelo.' },
        });
      }
      estimatedMinutes = closest.travel + 10;
    }
  }

  if (!stops.length) {
    const stop = prepared.stops[0];
    estimatedMinutes = Math.min(input.availableMinutes, 5);
    stops.push({
      ...stop,
      category: 'Cultural',
      visitReason: 'Descubre un detalle de este lugar desde donde estés.',
      accessNotes: 'Actividad autoguiada que puedes hacer bajo techo y sin trasladarte al lugar.',
      visitMinutes: estimatedMinutes,
      travelMinutesFromPrevious: 0,
      estimatedGroupCostBob: 0,
      mission: {
        ...stop.mission,
        instruction: 'Lee el dato de la parada y comparte con tu grupo el detalle que más te llamó la atención.',
      },
    });
  }

  return { circuit: {
    id, source: 'fallback', city: 'Tarija', theme: 'exploracion-local',
    title: stops.length === 1 ? 'Actividad breve de Tarija' : 'Paseo corto por el centro de Tarija',
    stops, estimatedMinutes, estimatedTotalBob: 0, souvenir: prepared.souvenir,
  } };
}
