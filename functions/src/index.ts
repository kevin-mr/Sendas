import { defineSecret, defineString } from 'firebase-functions/params';
import { info } from 'firebase-functions/logger';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { generateWithGemini, parseRequest } from './gemini';
import { closestCircuit } from './fallback';

const geminiKey = defineSecret('GEMINI_API_KEY');
const geminiModel = defineString('GEMINI_MODEL', { default: 'gemini-3.5-flash-lite' });

export const generateCircuit = onCall({
  region: 'us-central1', timeoutSeconds: 20, maxInstances: 1, concurrency: 4,
  enforceAppCheck: process.env.FUNCTIONS_EMULATOR !== 'true', secrets: [geminiKey],
}, async (request) => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'No se pudo verificar la sesión.');
  const input = parseRequest(request.data);
  const start = Date.now();
  try {
    const { result, recoveredCount } = await generateWithGemini(geminiKey.value(), geminiModel.value(), input);
    info('Generación finalizada', { durationMs: Date.now() - start, outcome: 'ok', recoveredCount });
    return result;
  } catch (error) {
    info('Generación finalizada', {
      durationMs: Date.now() - start,
      outcome: 'fallback',
      reason: error instanceof HttpsError ? error.code : 'unavailable',
    });
    return closestCircuit(input);
  }
});
