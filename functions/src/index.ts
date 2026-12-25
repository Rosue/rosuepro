import { initializeApp } from 'firebase-admin/app';
import { onRequest } from 'firebase-functions/v2/https';
import { createApp } from './app';
import { PAYMENT_PROCESSOR_CLIENT_SECRET } from './config';

initializeApp();

const app = createApp();

export const api = onRequest(
  {
    region: process.env.FUNCTION_REGION || 'us-central1',
    secrets: [PAYMENT_PROCESSOR_CLIENT_SECRET],
    timeoutSeconds: 30,
    memory: '256MiB',
    minInstances: 0,
    maxInstances: 10,
    cors: false,
  },
  app
);
