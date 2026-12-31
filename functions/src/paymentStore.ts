import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const COLLECTION = 'payments';

export type StoredPaymentStatus = 'pending' | 'succeeded' | 'failed';

export interface StoredPaymentInput {
  paymentId: string;
  orderId: string;
  amount: number;
  currency: string;
  status: StoredPaymentStatus;
  environment?: 'sandbox' | 'live';
  invoiceRef?: string;
  description?: string;
  packageId?: string;
  packageName?: string;
  packageCategory?: 'tutoring' | 'starter';
  bookingNote?: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  checkoutUrl?: string;
  providerTransactionId?: string;
}

export interface StoredPaymentRecord {
  paymentId: string;
  orderId: string;
  amount: number;
  currency: string;
  status: StoredPaymentStatus;
  environment?: 'sandbox' | 'live';
  invoiceRef?: string;
  description?: string;
  packageId?: string;
  packageName?: string;
  packageCategory?: 'tutoring' | 'starter';
  bookingNote?: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  checkoutUrl?: string;
  providerTransactionId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  paidAt?: unknown;
}

export async function savePaymentRecord(input: StoredPaymentInput): Promise<void> {
  const doc: Record<string, unknown> = {
    paymentId: input.paymentId,
    orderId: input.orderId,
    amount: input.amount,
    currency: input.currency,
    status: input.status,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (input.environment) doc.environment = input.environment;
  if (input.invoiceRef) doc.invoiceRef = input.invoiceRef;
  if (input.description) doc.description = input.description;
  if (input.packageId) doc.packageId = input.packageId;
  if (input.packageName) doc.packageName = input.packageName;
  if (input.packageCategory) doc.packageCategory = input.packageCategory;
  if (input.bookingNote) doc.bookingNote = input.bookingNote;
  if (input.customerPhone) doc.customerPhone = input.customerPhone;
  if (input.checkoutUrl) doc.checkoutUrl = input.checkoutUrl;
  if (input.providerTransactionId) {
    doc.providerTransactionId = input.providerTransactionId;
  }

  await getFirestore().collection(COLLECTION).doc(input.paymentId).set(doc, {
    merge: true,
  });
}

export async function getPaymentRecord(
  paymentId: string
): Promise<StoredPaymentRecord | null> {
  const snap = await getFirestore().collection(COLLECTION).doc(paymentId).get();
  if (!snap.exists) return null;
  return snap.data() as StoredPaymentRecord;
}

export async function syncPaymentStatus(params: {
  paymentId: string;
  orderId: string;
  amount: number;
  currency: string;
  status: StoredPaymentStatus;
  environment?: 'sandbox' | 'live';
  providerTransactionId?: string;
}): Promise<StoredPaymentRecord | null> {
  const ref = getFirestore().collection(COLLECTION).doc(params.paymentId);
  const existingSnap = await ref.get();
  const existing = existingSnap.exists
    ? (existingSnap.data() as StoredPaymentRecord)
    : null;

  const update: Record<string, unknown> = {
    paymentId: params.paymentId,
    orderId: params.orderId,
    amount: params.amount,
    currency: params.currency,
    status: params.status,
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (params.environment) update.environment = params.environment;
  if (params.providerTransactionId) {
    update.providerTransactionId = params.providerTransactionId;
  }
  if (!existingSnap.exists) {
    update.createdAt = FieldValue.serverTimestamp();
  }
  if (params.status === 'succeeded' && !existing?.paidAt) {
    update.paidAt = FieldValue.serverTimestamp();
  }

  await ref.set(update, { merge: true });
  return existing ? { ...existing, ...params } : null;
}
