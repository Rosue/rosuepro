import { getPayConfig, PAYMENT_PROCESSOR_CLIENT_SECRET } from './config';

export interface ProcessorPayment {
  id: string;
  orderId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed';
  checkoutUrl?: string;
  environment?: 'sandbox' | 'live';
  providerTransactionId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProcessorPaymentInput {
  orderId: string;
  amount: number;
  currency: 'JMD' | 'USD';
  returnUrl: string;
  customerRef: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  description?: string;
  idempotencyKey: string;
  metadata?: Record<string, string>;
}

export class ProcessorApiError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = 'ProcessorApiError';
  }
}

interface CachedToken {
  accessToken: string;
  expiresAtMs: number;
}

let cachedToken: CachedToken | null = null;

function readClientSecret(): string {
  const fromEnv = process.env.PAYMENT_PROCESSOR_CLIENT_SECRET;
  if (fromEnv && fromEnv.trim()) return fromEnv.trim();
  return PAYMENT_PROCESSOR_CLIENT_SECRET.value().trim();
}

export function resetTokenCache(): void {
  cachedToken = null;
}

async function getAccessToken(): Promise<string> {
  const now = Date.now();
  // Refresh 60s before expiry to avoid edge-of-window 401s.
  if (cachedToken && cachedToken.expiresAtMs - 60_000 > now) {
    return cachedToken.accessToken;
  }

  const { processorUrl, clientId } = getPayConfig();
  const clientSecret = readClientSecret();
  if (!clientSecret) {
    throw new ProcessorApiError(
      500,
      'missing_credentials',
      'Payment processor credentials are not configured.'
    );
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`, 'utf8').toString(
    'base64'
  );

  const res = await fetch(`${processorUrl}/oauth/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ grant_type: 'client_credentials' }),
  });

  if (!res.ok) {
    throw new ProcessorApiError(
      502,
      'oauth_failed',
      'Unable to authenticate with the payment processor.'
    );
  }

  const data = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!data.access_token) {
    throw new ProcessorApiError(
      502,
      'oauth_invalid_response',
      'Payment processor returned an invalid token response.'
    );
  }

  const ttlSeconds =
    typeof data.expires_in === 'number' && data.expires_in > 0
      ? data.expires_in
      : 900;

  cachedToken = {
    accessToken: data.access_token,
    expiresAtMs: now + ttlSeconds * 1000,
  };

  return cachedToken.accessToken;
}

async function processorFetch<T>(
  path: string,
  init: RequestInit,
  retryOn401 = true
): Promise<T> {
  const { processorUrl } = getPayConfig();
  const token = await getAccessToken();

  const res = await fetch(`${processorUrl}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  if (res.status === 401 && retryOn401) {
    resetTokenCache();
    return processorFetch<T>(path, init, false);
  }

  const text = await res.text();
  let json: Record<string, unknown> = {};
  if (text) {
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      json = {};
    }
  }

  if (!res.ok) {
    const code =
      typeof json.error === 'string' ? json.error : 'processor_error';
    const message =
      typeof json.message === 'string'
        ? json.message
        : 'Payment processor request failed.';
    throw new ProcessorApiError(res.status, code, message);
  }

  return json as T;
}

export async function createProcessorPayment(
  input: CreateProcessorPaymentInput
): Promise<ProcessorPayment> {
  const result = await processorFetch<{ payment?: ProcessorPayment }>(
    '/v1/payments',
    {
      method: 'POST',
      headers: {
        'Idempotency-Key': input.idempotencyKey,
      },
      body: JSON.stringify({
        orderId: input.orderId,
        amount: input.amount,
        currency: input.currency,
        feeStructure: 'merchant_absorb',
        returnUrl: input.returnUrl,
        customerRef: input.customerRef,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        ...(input.customerPhone ? { customerPhone: input.customerPhone } : {}),
        ...(input.description ? { description: input.description } : {}),
        ...(input.metadata ? { metadata: input.metadata } : {}),
      }),
    }
  );

  if (!result.payment || !result.payment.id || !result.payment.checkoutUrl) {
    throw new ProcessorApiError(
      502,
      'invalid_payment_response',
      'Payment processor did not return a checkout URL.'
    );
  }

  return result.payment;
}

export async function fetchProcessorPaymentStatus(
  paymentId: string
): Promise<ProcessorPayment> {
  const result = await processorFetch<{ payment?: ProcessorPayment }>(
    `/v1/payments/${encodeURIComponent(paymentId)}`,
    { method: 'GET' }
  );

  if (!result.payment || !result.payment.id) {
    throw new ProcessorApiError(404, 'payment_not_found', 'Payment not found.');
  }

  return result.payment;
}
