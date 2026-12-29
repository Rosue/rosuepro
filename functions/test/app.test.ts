import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildOrderId, resolveSafeReturnOrigin } from '../src/app';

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
