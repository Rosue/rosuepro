import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildOrderId, resolveSafeReturnOrigin } from '../src/app';
import { PAID_PACKAGES, resolvePackageCharge } from '../src/packageCatalog';

describe('buildOrderId', () => {
  it('generates RP- prefixed order ID when no invoiceRef is supplied', () => {
    const id = buildOrderId();
    assert.match(id, /^RP-[A-F0-9]{8}$/);
  });

  it('sanitizes invoiceRef and appends random suffix', () => {
    const id = buildOrderId('INV 1042/A');
    assert.match(id, /^INV-1042-A-[A-F0-9]{8}$/);
  });

  it('falls back to RP- prefix if invoiceRef only contains special characters', () => {
    const id = buildOrderId('   ///   ');
    assert.match(id, /^RP-[A-F0-9]{8}$/);
  });
});

describe('resolveSafeReturnOrigin', () => {
  const allowed = [
    'https://rosue.pro',
    'https://www.rosue.pro',
    'http://localhost:3000',
  ];

  it('uses requested origin when it is allowlisted', () => {
    const result = resolveSafeReturnOrigin(
      'https://www.rosue.pro/pay',
      undefined,
      allowed,
      'https://rosue.pro'
    );
    assert.equal(result, 'https://www.rosue.pro');
  });

  it('falls back to header origin if requested origin is disallowed', () => {
    const result = resolveSafeReturnOrigin(
      'https://evil.example',
      'https://rosue.pro',
      allowed,
      'https://rosuepro-38811.web.app'
    );
    assert.equal(result, 'https://rosue.pro');
  });

  it('falls back to default origin if both candidates are disallowed or malformed', () => {
    const result = resolveSafeReturnOrigin(
      'javascript:alert(1)',
      'https://evil.example',
      allowed,
      'https://rosue.pro'
    );
    assert.equal(result, 'https://rosue.pro');
  });
});

describe('resolvePackageCharge', () => {
  it('exposes starter packages with JMD and USD prices and no tutoring packages', () => {
    assert.equal(PAID_PACKAGES.length, 4);
    for (const pkg of PAID_PACKAGES) {
      assert.equal(pkg.category, 'starter');
      assert.ok(pkg.prices.JMD > 0);
      assert.ok(pkg.prices.USD > 0);
    }
  });

  it('resolves authoritative JMD and USD prices and combines booking note', () => {
    const jmd = resolvePackageCharge({
      packageId: 'website-audit',
      currency: 'JMD',
      bookingNote: 'https://example.com slow mobile checkout',
    });
    assert.equal(jmd.ok, true);
    if (jmd.ok) {
      assert.equal(jmd.value.amount, 8000);
      assert.equal(jmd.value.invoiceRef, 'AUDIT');
      assert.match(
        jmd.value.description,
        /Website Speed & Repair Audit — https:\/\/example\.com slow mobile checkout/
      );
    }

    const usd = resolvePackageCharge({
      packageId: 'landing-page-deposit',
      currency: 'USD',
      clientAmount: 150,
    });
    assert.equal(usd.ok, true);
    if (usd.ok) {
      assert.equal(usd.value.amount, 150);
      assert.equal(usd.value.invoiceRef, 'LPBOT-DEP');
    }
  });

  it('rejects unknown or removed package IDs', () => {
    for (const badId of ['non-existent-pack', 'java-single']) {
      const result = resolvePackageCharge({
        packageId: badId,
        currency: 'JMD',
      });
      assert.equal(result.ok, false);
      if (!result.ok) {
        assert.equal(result.code, 'invalid_package');
      }
    }
  });

  it('rejects tampered client amounts that do not match the catalog price', () => {
    const result = resolvePackageCharge({
      packageId: 'gbp-setup',
      currency: 'JMD',
      clientAmount: 100,
    });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.code, 'price_mismatch');
    }
  });
});
