import { defineSecret, defineString } from 'firebase-functions/params';
import { info } from 'firebase-functions/logger';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { generateWithGemini, parseRequest } from './gemini';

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
    const status = typeof error === 'object' && error !== null && 'status' in error ? error.status : null;
    const timeout = error instanceof Error && ['AbortError', 'TimeoutError'].includes(error.name);
    const publicError = error instanceof HttpsError ? error :
      timeout ? new HttpsError('deadline-exceeded', 'La generación tardó demasiado.') :
      status === 429 ? new HttpsError('resource-exhausted', 'La generación está ocupada.') :
      new HttpsError('unavailable', 'No pudimos generar el circuito.');
    info('Generación finalizada', { durationMs: Date.now() - start, outcome: publicError.code });
    throw publicError;
  }
});
