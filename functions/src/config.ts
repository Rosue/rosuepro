import { defineSecret } from 'firebase-functions/params';

/**
 * OAuth client secret issued by the RosuePro payment processor hub.
 * Stored in Google Cloud Secret Manager on project rosuepro-38811.
 */
export const PAYMENT_PROCESSOR_CLIENT_SECRET = defineSecret(
  'PAYMENT_PROCESSOR_CLIENT_SECRET'
);

export const DEFAULT_ALLOWED_ORIGINS = [
  'https://rosue.pro',
  'https://www.rosue.pro',
  'https://rosuepro-38811.web.app',
  'http://localhost:3000',
];

export interface PayConfig {
  processorUrl: string;
  clientId: string;
  allowedOrigins: string[];
  defaultReturnOrigin: string;
}

export function getPayConfig(): PayConfig {
  const processorUrl = (
    process.env.PAYMENT_PROCESSOR_URL || 'https://api-c7nymmcmya-uc.a.run.app'
  ).replace(/\/+$/, '');

  const clientId = (process.env.PAYMENT_PROCESSOR_CLIENT_ID || 'rosuepro').trim();

  const envOrigins = (process.env.PAYMENT_PROCESSOR_ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const allowedOrigins =
    envOrigins.length > 0 ? envOrigins : DEFAULT_ALLOWED_ORIGINS;

  const defaultReturnOrigin =
    allowedOrigins.find((o) => o.startsWith('https://')) || allowedOrigins[0];

  return {
    processorUrl,
    clientId,
    allowedOrigins,
    defaultReturnOrigin,
  };
}
