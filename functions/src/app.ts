import crypto from 'node:crypto';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { z } from 'zod';
import { getPayConfig } from './config';
import {
  createProcessorPayment,
  fetchProcessorPaymentStatus,
  ProcessorApiError,
} from './paymentProcessorClient';
import {
  savePaymentRecord,
  syncPaymentStatus,
} from './paymentStore';

const PAYMENT_ID_REGEX = /^pay_[a-zA-Z0-9_-]{6,64}$/;
const PREVIEW_ORIGIN_REGEX = /^https:\/\/rosuepro-38811--[a-z0-9-]+\.web\.app$/;

const createDirectPaymentSchema = z.object({
  amount: z.coerce
    .number()
    .finite()
    .min(1, 'Amount must be at least 1.')
    .max(5_000_000, 'Amount exceeds the online payment limit.'),
  currency: z.enum(['JMD', 'USD']).default('JMD'),
  description: z.string().trim().max(200).optional(),
  invoiceRef: z
    .string()
    .trim()
    .max(64)
    .regex(/^[a-zA-Z0-9._\-/ ]*$/, 'Reference contains invalid characters.')
    .optional(),
  customerName: z.string().trim().min(2, 'Please enter your name.').max(120),
  customerEmail: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(254),
  customerPhone: z.string().trim().max(32).optional(),
  returnOrigin: z.string().trim().max(255).optional(),
  idempotencyKey: z.string().trim().min(8).max(128).optional(),
});

export function resolveSafeReturnOrigin(
  requested: string | undefined,
  headerOrigin: string | undefined,
  allowedOrigins: string[],
  fallbackOrigin: string
): string {
  for (const candidate of [requested, headerOrigin]) {
    if (!candidate) continue;
    try {
      const origin = new URL(candidate).origin;
      if (allowedOrigins.includes(origin)) return origin;
    } catch {
      // Ignore malformed candidate origin.
    }
  }
  return fallbackOrigin;
}

export function buildOrderId(invoiceRef?: string): string {
  const shortId = crypto.randomBytes(4).toString('hex').toUpperCase();
  if (!invoiceRef || !invoiceRef.trim()) {
    return `RP-${shortId}`;
  }
  const cleanRef = invoiceRef
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return cleanRef ? `${cleanRef}-${shortId}` : `RP-${shortId}`;
}

export function createApp(): express.Express {
  const app = express();
  const config = getPayConfig();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true,
      },
    })
  );

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (config.allowedOrigins.includes(origin) || PREVIEW_ORIGIN_REGEX.test(origin)) {
          return callback(null, true);
        }
        return callback(new ProcessorApiError(403, 'cors_denied', 'Origin not allowed.'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Idempotency-Key'],
      maxAge: 600,
    })
  );

  app.use(express.json({ limit: '32kb' }));

  const createLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: 'rate_limited',
      message: 'Too many payment attempts. Please wait a few minutes and try again.',
    },
  });

  const statusLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: 'rate_limited',
      message: 'Too many status requests. Please wait a moment and try again.',
    },
  });

  app.get('/api/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'rosuepro-pay',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/pay/create', createLimiter, async (req, res, next) => {
    try {
      const parsed = createDirectPaymentSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: 'validation_error',
          message: 'Please check the payment details and try again.',
          fields: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      const data = parsed.data;
      const returnOrigin = resolveSafeReturnOrigin(
        data.returnOrigin,
        req.header('origin'),
        config.allowedOrigins,
        config.defaultReturnOrigin
      );

      const amount = Math.round(data.amount * 100) / 100;
      const orderId = buildOrderId(data.invoiceRef);
      const idempotencyKey =
        req.header('idempotency-key')?.trim() ||
        data.idempotencyKey ||
        crypto.randomUUID();
      const customerRef = crypto
        .createHash('sha256')
        .update(data.customerEmail.toLowerCase())
        .digest('hex')
        .slice(0, 24);

      const metadata: Record<string, string> = {
        source: 'rosuepro_direct_pay',
      };
      if (data.invoiceRef && data.invoiceRef.trim()) {
        metadata.invoiceRef = data.invoiceRef.trim().slice(0, 64);
      }
      if (data.description && data.description.trim()) {
        metadata.description = data.description.trim().slice(0, 128);
      }

      const payment = await createProcessorPayment({
        orderId,
        amount,
        currency: data.currency,
        returnUrl: `${returnOrigin}/pay`,
        customerRef: `client_${customerRef}`,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone:
          data.customerPhone && data.customerPhone.length >= 5
            ? data.customerPhone
            : undefined,
        description: data.description || undefined,
        idempotencyKey,
        metadata,
      });

      try {
        await savePaymentRecord({
          paymentId: payment.id,
          orderId: payment.orderId,
          amount: payment.amount,
          currency: payment.currency,
          status: payment.status,
          environment: payment.environment,
          invoiceRef: data.invoiceRef?.trim() || undefined,
          description: data.description?.trim() || undefined,
          customerName: data.customerName,
          customerEmail: data.customerEmail,
          customerPhone: data.customerPhone?.trim() || undefined,
          checkoutUrl: payment.checkoutUrl,
          providerTransactionId: payment.providerTransactionId,
        });
      } catch (storeErr) {
        console.error(
          '[ROSUEPRO_PAY_STORE_ERROR]',
          payment.id,
          storeErr instanceof Error ? storeErr.message : 'unknown_error'
        );
      }

      res.status(201).json({
        paymentId: payment.id,
        orderId: payment.orderId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        environment: payment.environment,
        checkoutUrl: payment.checkoutUrl,
      });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/pay/status/:paymentId', statusLimiter, async (req, res, next) => {
    try {
      const paymentId = String(req.params.paymentId || '').trim();
      if (!PAYMENT_ID_REGEX.test(paymentId)) {
        res.status(400).json({
          error: 'invalid_payment_id',
          message: 'Invalid payment reference.',
        });
        return;
      }

      const payment = await fetchProcessorPaymentStatus(paymentId);
      let stored = null;
      try {
        stored = await syncPaymentStatus({
          paymentId: payment.id,
          orderId: payment.orderId,
          amount: payment.amount,
          currency: payment.currency,
          status: payment.status,
          environment: payment.environment,
          providerTransactionId: payment.providerTransactionId,
        });
      } catch (syncErr) {
        console.error(
          '[ROSUEPRO_PAY_SYNC_ERROR]',
          payment.id,
          syncErr instanceof Error ? syncErr.message : 'unknown_error'
        );
      }

      res.status(200).json({
        paymentId: payment.id,
        orderId: payment.orderId,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        environment: payment.environment,
        providerTransactionId: payment.providerTransactionId,
        ...(stored?.invoiceRef ? { invoiceRef: stored.invoiceRef } : {}),
        ...(stored?.description ? { description: stored.description } : {}),
      });
    } catch (err) {
      next(err);
    }
  });

  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found', message: 'Route not found.' });
  });

  app.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
      if (err instanceof ProcessorApiError) {
        const status = err.statusCode >= 400 && err.statusCode < 600 ? err.statusCode : 502;
        res.status(status).json({
          error: err.code,
          message:
            status === 404
              ? 'We could not find that payment.'
              : status === 400
                ? err.message
                : 'Unable to process payment right now. Please try again or contact RosuePro on WhatsApp.',
        });
        return;
      }

      console.error('[ROSUEPRO_PAY_ERROR]', err instanceof Error ? err.message : 'unknown_error');
      res.status(500).json({
        error: 'internal_error',
        message: 'Something went wrong. Please try again or contact RosuePro on WhatsApp.',
      });
    }
  );

  return app;
}
