import rawPackages from './paidPackages.json';

export type SupportedCurrency = 'JMD' | 'USD';
export type PackageCategory = 'tutoring' | 'starter';

export interface PaidPackage {
  id: string;
  category: PackageCategory;
  name: string;
  shortName: string;
  badge?: string;
  refPrefix: string;
  unit: string;
  summary: string;
  includes: string[];
  notePlaceholder: string;
  nextStepHint: string;
  prices: Record<SupportedCurrency, number>;
}

export const PAID_PACKAGES: readonly PaidPackage[] = rawPackages as PaidPackage[];

export function getPaidPackageById(id: string | undefined): PaidPackage | null {
  if (!id) return null;
  const trimmed = id.trim();
  return PAID_PACKAGES.find((pkg) => pkg.id === trimmed) ?? null;
}

export interface ResolvedPackageCharge {
  pkg: PaidPackage;
  amount: number;
  invoiceRef: string;
  description: string;
}

export type ResolvePackageResult =
  | { ok: true; value: ResolvedPackageCharge }
  | { ok: false; code: 'invalid_package' | 'price_mismatch'; message: string };

export function resolvePackageCharge(params: {
  packageId: string;
  currency: SupportedCurrency;
  clientAmount?: number;
  invoiceRef?: string;
  bookingNote?: string;
  description?: string;
}): ResolvePackageResult {
  const pkg = getPaidPackageById(params.packageId);
  if (!pkg) {
    return {
      ok: false,
      code: 'invalid_package',
      message: 'Selected package was not found. Please refresh and choose a valid package.',
    };
  }

  const authoritativeAmount = pkg.prices[params.currency];
  if (
    typeof params.clientAmount === 'number' &&
    Number.isFinite(params.clientAmount) &&
    Math.round(params.clientAmount * 100) !== Math.round(authoritativeAmount * 100)
  ) {
    return {
      ok: false,
      code: 'price_mismatch',
      message: 'Package price does not match our current rate. Please refresh and try again.',
    };
  }

  const note = (params.bookingNote || params.description || '').trim();
  const baseDesc = pkg.name;
  const combinedDesc =
    note && !note.toLowerCase().startsWith(baseDesc.toLowerCase())
      ? `${baseDesc} — ${note}`
      : note || baseDesc;

  return {
    ok: true,
    value: {
      pkg,
      amount: authoritativeAmount,
      invoiceRef: params.invoiceRef?.trim() || pkg.refPrefix,
      description: combinedDesc.slice(0, 200),
    },
  };
}
