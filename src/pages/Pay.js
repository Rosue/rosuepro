import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import TopNavbar from '../components/TopNavbar';
import { WhatsAppButton } from '../components/ContactActions';
import { CONTACT_EMAIL, CONTACT_MAILTO_HREF } from '../constants/contactPage';
import {
  SUPPORTED_CURRENCIES,
  formatPackagePrice,
  getPackageById,
  starterPackages,
  tutoringPackages,
} from '../data/paidPackages';

const INITIAL_FORM = {
  amount: '',
  currency: 'JMD',
  invoiceRef: '',
  description: '',
  bookingNote: '',
  customerName: '',
  customerEmail: '',
  customerPhone: '',
};

function generateIdempotencyKey() {
  if (typeof window !== 'undefined' && window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `rp_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

function formatMoney(value, currency) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) {
    return `${currency} 0.00`;
  }
  try {
    return new Intl.NumberFormat('en-JM', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  } catch {
    return `${currency} ${num.toFixed(2)}`;
  }
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export default function Pay() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mode, setMode] = useState('custom');
  const [selectedPackageId, setSelectedPackageId] = useState('');
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [returnPaymentId, setReturnPaymentId] = useState('');
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState('');
  const [paymentStatus, setPaymentStatus] = useState(null);

  const selectedPackage = mode === 'package' ? getPackageById(selectedPackageId) : null;

  const loadPaymentStatus = useCallback(async (paymentId) => {
    setStatusLoading(true);
    setStatusError('');
    try {
      const res = await fetch(`/api/pay/status/${encodeURIComponent(paymentId)}`, {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || 'Could not verify payment status.');
      }
      setPaymentStatus(data);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Could not verify payment status.');
    } finally {
      setStatusLoading(false);
    }
  }, []);

  // Populate query-param prefill and return-status state after hydration to avoid SSR mismatches.
  useEffect(() => {
    const paymentId = (searchParams.get('paymentId') || '').trim();
    if (paymentId) {
      setReturnPaymentId(paymentId);
      loadPaymentStatus(paymentId);
      return;
    }

    setReturnPaymentId('');
    setPaymentStatus(null);

    const packageParam = (searchParams.get('package') || '').trim();
    const matchedPkg = getPackageById(packageParam);
    const currencyParam = (searchParams.get('currency') || '').trim().toUpperCase();
    const resolvedCurrency = SUPPORTED_CURRENCIES.includes(currencyParam) ? currencyParam : null;
    const nameParam = (searchParams.get('name') || '').trim();
    const emailParam = (searchParams.get('email') || '').trim();
    const phoneParam = (searchParams.get('phone') || '').trim();
    const noteParam = (searchParams.get('note') || '').trim();

    if (matchedPkg) {
      setMode('package');
      setSelectedPackageId(matchedPkg.id);
      setForm((prev) => ({
        ...prev,
        currency: resolvedCurrency || prev.currency,
        bookingNote: noteParam || prev.bookingNote,
        customerName: nameParam || prev.customerName,
        customerEmail: emailParam || prev.customerEmail,
        customerPhone: phoneParam || prev.customerPhone,
      }));
      return;
    }

    const amountParam = (searchParams.get('amount') || '').trim();
    const refParam = (searchParams.get('ref') || searchParams.get('invoice') || '').trim();
    const descParam = (searchParams.get('desc') || searchParams.get('description') || '').trim();

    if (amountParam || resolvedCurrency || refParam || descParam || nameParam || emailParam || phoneParam) {
      setMode('custom');
      setSelectedPackageId('');
      setForm((prev) => ({
        ...prev,
        amount: amountParam || prev.amount,
        currency: resolvedCurrency || prev.currency,
        invoiceRef: refParam || prev.invoiceRef,
        description: descParam || prev.description,
        customerName: nameParam || prev.customerName,
        customerEmail: emailParam || prev.customerEmail,
        customerPhone: phoneParam || prev.customerPhone,
      }));
    }
  }, [searchParams, loadPaymentStatus]);

  function handleModeSwitch(nextMode) {
    setMode(nextMode);
    setFieldErrors({});
    setSubmitError('');
    if (nextMode === 'package' && !selectedPackageId) {
      setSelectedPackageId(tutoringPackages[0].id);
    }
  }

  function handleSelectPackage(pkgId) {
    setSelectedPackageId(pkgId);
    setMode('package');
    setFieldErrors((prev) => ({ ...prev, packageId: '', amount: '' }));
    setSubmitError('');
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  }

  function validateForm() {
    const errors = {};

    if (mode === 'package') {
      if (!selectedPackage) {
        errors.packageId = 'Please choose a package to continue.';
      }
    } else {
      const parsedAmount = Number(form.amount);
      if (!form.amount.trim() || !Number.isFinite(parsedAmount) || parsedAmount < 1) {
        errors.amount = 'Enter an amount of at least 1.00.';
      } else if (parsedAmount > 5_000_000) {
        errors.amount = 'Amount exceeds the online payment limit.';
      }

      if (form.invoiceRef && !/^[a-zA-Z0-9._\-/ ]{0,64}$/.test(form.invoiceRef.trim())) {
        errors.invoiceRef = 'Use letters, numbers, spaces, hyphens, slashes, or dots only.';
      }
    }

    if (form.customerName.trim().length < 2) {
      errors.customerName = 'Please enter your full name.';
    }

    const email = form.customerEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.customerEmail = 'Please enter a valid email address.';
    }

    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const idempotencyKey = generateIdempotencyKey();
      const returnOrigin = typeof window !== 'undefined' ? window.location.origin : undefined;

      const payload =
        mode === 'package' && selectedPackage
          ? {
              packageId: selectedPackage.id,
              amount: selectedPackage.prices[form.currency],
              currency: form.currency,
              invoiceRef: selectedPackage.refPrefix,
              bookingNote: form.bookingNote.trim() || undefined,
              description: selectedPackage.name,
              customerName: form.customerName.trim(),
              customerEmail: form.customerEmail.trim(),
              customerPhone: form.customerPhone.trim() || undefined,
              returnOrigin,
              idempotencyKey,
            }
          : {
              amount: Number(form.amount),
              currency: form.currency,
              invoiceRef: form.invoiceRef.trim() || undefined,
              description: form.description.trim() || undefined,
              customerName: form.customerName.trim(),
              customerEmail: form.customerEmail.trim(),
              customerPhone: form.customerPhone.trim() || undefined,
              returnOrigin,
              idempotencyKey,
            };

      const res = await fetch('/api/pay/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields && typeof data.fields === 'object') {
          const nextFieldErrors = {};
          Object.entries(data.fields).forEach(([key, messages]) => {
            if (Array.isArray(messages) && messages[0]) {
              nextFieldErrors[key] = messages[0];
            }
          });
          if (Object.keys(nextFieldErrors).length > 0) {
            setFieldErrors(nextFieldErrors);
          }
        }
        throw new Error(
          data.message || 'Unable to start checkout right now. Please try again or message us on WhatsApp.'
        );
      }

      if (!data.checkoutUrl) {
        throw new Error('Payment checkout link was not returned. Please try again.');
      }

      window.location.assign(data.checkoutUrl);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to start checkout right now. Please try again or message us on WhatsApp.'
      );
      setSubmitting(false);
    }
  }

  function handleStartNewPayment() {
    setReturnPaymentId('');
    setPaymentStatus(null);
    setStatusError('');
    setMode('custom');
    setSelectedPackageId('');
    setForm(INITIAL_FORM);
    setFieldErrors({});
    setSubmitError('');
    setSearchParams({});
  }

  const activeAmount =
    mode === 'package' && selectedPackage
      ? selectedPackage.prices[form.currency]
      : Number(form.amount);
  const hasValidAmount = Number.isFinite(activeAmount) && activeAmount > 0;
  const formattedTotal = formatMoney(hasValidAmount ? activeAmount : 0, form.currency);

  const statusMeta = {
    succeeded: {
      label: 'Payment received',
      heading: 'Thank you — your payment is confirmed',
      text: 'We have recorded your payment and will send your confirmation or next steps shortly.',
    },
    pending: {
      label: 'Payment pending',
      heading: 'We are still confirming your payment',
      text: 'If you just finished checkout, give it a moment and refresh status below.',
    },
    failed: {
      label: 'Payment not completed',
      heading: 'Your payment did not go through',
      text: 'No worries — you can try again or reach out on WhatsApp if you need help.',
    },
  };

  const activeStatus = paymentStatus ? statusMeta[paymentStatus.status] || statusMeta.pending : null;
  const confirmedPackage = paymentStatus?.packageId ? getPackageById(paymentStatus.packageId) : null;
  const confirmedWhatsAppMessage = paymentStatus
    ? confirmedPackage
      ? `Hi RosuePro, I just paid for ${confirmedPackage.name} (${paymentStatus.orderId}, ${formatMoney(paymentStatus.amount, paymentStatus.currency)}).${paymentStatus.bookingNote ? `\nNotes: ${paymentStatus.bookingNote}` : ''}`
      : `Hi RosuePro, I just completed a payment (${paymentStatus.orderId}, ${formatMoney(paymentStatus.amount, paymentStatus.currency)}).`
    : '';

  return (
    <div className="pay-page">
      <TopNavbar />
      <main id="main-content">
        <section className="pay-wrap pay-hero">
          <p className="pay-eyebrow">Direct Payment &amp; Instant Booking</p>
          <h1>Pay RosuePro securely online</h1>
          <p className="pay-sub">
            Book a Java tutoring session, grab a fixed-price starter package, or pay an invoice
            directly using our secure WiPay checkout. Your card details are entered only on WiPay’s
            encrypted payment page.
          </p>
        </section>

        {returnPaymentId ? (
          <section className="pay-wrap" aria-live="polite">
            <div className="pay-card pay-card--primary pay-status-card">
              {statusLoading ? (
                <>
                  <h2>Checking payment status…</h2>
                  <p className="pay-card-lead">
                    Verifying reference <strong>{returnPaymentId}</strong> directly with the payment processor.
                  </p>
                </>
              ) : statusError ? (
                <>
                  <span className="pay-status-badge pay-status-badge--failed">Verification error</span>
                  <h2>We couldn’t verify this payment automatically</h2>
                  <p className="pay-card-lead">{statusError}</p>
                  <p className="pay-card-lead">
                    Reference: <strong>{returnPaymentId}</strong>
                  </p>
                  <div className="pay-status-actions">
                    <button
                      type="button"
                      className="pay-submit-btn"
                      onClick={() => loadPaymentStatus(returnPaymentId)}
                    >
                      Check status again
                    </button>
                    <WhatsAppButton
                      className="contact-page-btn contact-page-btn--wa"
                      message={`Hi RosuePro, please confirm my payment reference: ${returnPaymentId}`}
                    >
                      Confirm on WhatsApp
                    </WhatsAppButton>
                    <button
                      type="button"
                      className="contact-page-btn contact-page-btn--out"
                      onClick={handleStartNewPayment}
                    >
                      Make another payment
                    </button>
                  </div>
                </>
              ) : paymentStatus && activeStatus ? (
                <>
                  {paymentStatus.environment === 'sandbox' && (
                    <span className="pay-env-banner">Sandbox test mode</span>
                  )}
                  <div>
                    <span className={`pay-status-badge pay-status-badge--${paymentStatus.status}`}>
                      {activeStatus.label}
                    </span>
                  </div>
                  <h2>{activeStatus.heading}</h2>
                  <p className="pay-card-lead">{activeStatus.text}</p>

                  {paymentStatus.status === 'succeeded' && confirmedPackage && (
                    <div className="pay-next-step-box">
                      <strong>Next step for {confirmedPackage.shortName}</strong>
                      <p>{confirmedPackage.nextStepHint}</p>
                    </div>
                  )}

                  <div className="pay-summary-total">
                    <span className="pay-summary-label">Amount</span>
                    <div className="pay-summary-amount">
                      {formatMoney(paymentStatus.amount, paymentStatus.currency)}
                    </div>
                  </div>

                  <ul className="pay-summary-list">
                    <li>
                      <span>Payment ID</span>
                      <strong>{paymentStatus.paymentId}</strong>
                    </li>
                    <li>
                      <span>Order / Reference</span>
                      <strong>{paymentStatus.orderId}</strong>
                    </li>
                    {(paymentStatus.packageName || confirmedPackage?.name) && (
                      <li>
                        <span>Package</span>
                        <strong>{paymentStatus.packageName || confirmedPackage.name}</strong>
                      </li>
                    )}
                    {paymentStatus.invoiceRef && (
                      <li>
                        <span>Invoice</span>
                        <strong>{paymentStatus.invoiceRef}</strong>
                      </li>
                    )}
                    {paymentStatus.description && (
                      <li>
                        <span>For</span>
                        <strong>{paymentStatus.description}</strong>
                      </li>
                    )}
                    {paymentStatus.providerTransactionId && (
                      <li>
                        <span>WiPay Transaction ID</span>
                        <strong>{paymentStatus.providerTransactionId}</strong>
                      </li>
                    )}
                    <li>
                      <span>Status</span>
                      <strong style={{ textTransform: 'capitalize' }}>{paymentStatus.status}</strong>
                    </li>
                  </ul>

                  <div className="pay-status-actions">
                    {paymentStatus.status === 'pending' && (
                      <button
                        type="button"
                        className="contact-page-btn contact-page-btn--out"
                        onClick={() => loadPaymentStatus(returnPaymentId)}
                      >
                        Refresh status
                      </button>
                    )}
                    <button
                      type="button"
                      className="contact-page-btn contact-page-btn--out"
                      onClick={handleStartNewPayment}
                    >
                      {paymentStatus.status === 'failed' ? 'Try again' : 'Make another payment'}
                    </button>
                    <WhatsAppButton
                      className="contact-page-btn contact-page-btn--wa"
                      message={confirmedWhatsAppMessage}
                    >
                      {confirmedPackage?.category === 'tutoring'
                        ? 'Confirm session time on WhatsApp'
                        : 'Send project details on WhatsApp'}
                    </WhatsAppButton>
                  </div>
                </>
              ) : null}
            </div>
          </section>
        ) : (
          <section className="pay-wrap pay-grid">
            <div className="pay-card pay-card--primary">
              <div className="pay-mode-tabs" role="tablist" aria-label="Payment type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'custom'}
                  className={`pay-mode-tab${mode === 'custom' ? ' pay-mode-tab--active' : ''}`}
                  onClick={() => handleModeSwitch('custom')}
                >
                  Custom invoice / deposit
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'package'}
                  className={`pay-mode-tab${mode === 'package' ? ' pay-mode-tab--active' : ''}`}
                  onClick={() => handleModeSwitch('package')}
                >
                  Book a fixed-price package
                </button>
              </div>

              <h2>{mode === 'package' ? 'Choose a package' : 'Payment details'}</h2>
              <p className="pay-card-lead">
                {mode === 'package'
                  ? 'Select a Java tutoring or starter package below — pricing is verified automatically on our server.'
                  : 'Enter the agreed amount and your contact info, then continue to secure checkout.'}
              </p>

              {submitError && (
                <div className="pay-alert" role="alert">
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {mode === 'package' ? (
                  <>
                    <div className="pay-field">
                      <label htmlFor="pay-currency">Currency</label>
                      <select
                        id="pay-currency"
                        name="currency"
                        className="pay-select"
                        value={form.currency}
                        onChange={handleChange}
                      >
                        {SUPPORTED_CURRENCIES.map((code) => (
                          <option key={code} value={code}>
                            {code === 'JMD' ? 'JMD (Jamaican Dollar)' : 'USD (US Dollar)'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="pay-package-group">
                      <p className="pay-package-group__title">Java Tutoring &amp; Debugging</p>
                      <div className="pay-package-grid">
                        {tutoringPackages.map((pkg) => {
                          const isSelected = selectedPackageId === pkg.id;
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              className={`pay-package-option${isSelected ? ' pay-package-option--selected' : ''}`}
                              aria-pressed={isSelected}
                              onClick={() => handleSelectPackage(pkg.id)}
                            >
                              <span className="pay-package-option__top">
                                <span className="pay-package-option__name">{pkg.shortName}</span>
                                {pkg.badge && (
                                  <span className="pay-package-option__badge">{pkg.badge}</span>
                                )}
                              </span>
                              <span className="pay-package-option__price">
                                {formatPackagePrice(pkg.prices[form.currency], form.currency)}
                              </span>
                              <span className="pay-package-option__unit">{pkg.unit}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pay-package-group">
                      <p className="pay-package-group__title">Starter Business Packages</p>
                      <div className="pay-package-grid">
                        {starterPackages.map((pkg) => {
                          const isSelected = selectedPackageId === pkg.id;
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              className={`pay-package-option${isSelected ? ' pay-package-option--selected' : ''}`}
                              aria-pressed={isSelected}
                              onClick={() => handleSelectPackage(pkg.id)}
                            >
                              <span className="pay-package-option__top">
                                <span className="pay-package-option__name">{pkg.shortName}</span>
                                {pkg.badge && (
                                  <span className="pay-package-option__badge">{pkg.badge}</span>
                                )}
                              </span>
                              <span className="pay-package-option__price">
                                {formatPackagePrice(pkg.prices[form.currency], form.currency)}
                              </span>
                              <span className="pay-package-option__unit">{pkg.unit}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {fieldErrors.packageId && (
                      <p className="pay-field-error" style={{ marginBottom: 14 }}>
                        {fieldErrors.packageId}
                      </p>
                    )}

                    <div className="pay-field">
                      <label htmlFor="pay-booking-note">
                        {selectedPackage?.category === 'tutoring'
                          ? 'Preferred time & Java topic'
                          : 'Business name, website URL, or notes'}{' '}
                        <span className="pay-optional">(optional)</span>
                      </label>
                      <textarea
                        id="pay-booking-note"
                        name="bookingNote"
                        maxLength={200}
                        placeholder={
                          selectedPackage?.notePlaceholder ||
                          'Add any helpful details for your booking'
                        }
                        className="pay-textarea"
                        value={form.bookingNote}
                        onChange={handleChange}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="pay-row">
                      <div className="pay-field">
                        <label htmlFor="pay-currency">Currency</label>
                        <select
                          id="pay-currency"
                          name="currency"
                          className="pay-select"
                          value={form.currency}
                          onChange={handleChange}
                        >
                          {SUPPORTED_CURRENCIES.map((code) => (
                            <option key={code} value={code}>
                              {code}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="pay-field">
                        <label htmlFor="pay-amount">Amount</label>
                        <input
                          id="pay-amount"
                          name="amount"
                          type="number"
                          inputMode="decimal"
                          min="1"
                          step="0.01"
                          placeholder="0.00"
                          className="pay-input pay-amount-input"
                          value={form.amount}
                          onChange={handleChange}
                          aria-invalid={fieldErrors.amount ? 'true' : undefined}
                          aria-describedby={fieldErrors.amount ? 'pay-amount-error' : undefined}
                          required
                        />
                        {fieldErrors.amount && (
                          <p id="pay-amount-error" className="pay-field-error">
                            {fieldErrors.amount}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pay-field">
                      <label htmlFor="pay-ref">
                        Invoice or project reference <span className="pay-optional">(optional)</span>
                      </label>
                      <input
                        id="pay-ref"
                        name="invoiceRef"
                        type="text"
                        maxLength={64}
                        placeholder="e.g. INV-1042"
                        className="pay-input"
                        value={form.invoiceRef}
                        onChange={handleChange}
                        aria-invalid={fieldErrors.invoiceRef ? 'true' : undefined}
                      />
                      {fieldErrors.invoiceRef && (
                        <p className="pay-field-error">{fieldErrors.invoiceRef}</p>
                      )}
                    </div>

                    <div className="pay-field">
                      <label htmlFor="pay-desc">
                        What is this payment for? <span className="pay-optional">(optional)</span>
                      </label>
                      <textarea
                        id="pay-desc"
                        name="description"
                        maxLength={200}
                        placeholder="e.g. Landing page deposit, chatbot setup, or Java tutoring"
                        className="pay-textarea"
                        value={form.description}
                        onChange={handleChange}
                      />
                    </div>
                  </>
                )}

                <div className="pay-row pay-row--two">
                  <div className="pay-field">
                    <label htmlFor="pay-name">Your name</label>
                    <input
                      id="pay-name"
                      name="customerName"
                      type="text"
                      autoComplete="name"
                      maxLength={120}
                      placeholder="Full name"
                      className="pay-input"
                      value={form.customerName}
                      onChange={handleChange}
                      aria-invalid={fieldErrors.customerName ? 'true' : undefined}
                      required
                    />
                    {fieldErrors.customerName && (
                      <p className="pay-field-error">{fieldErrors.customerName}</p>
                    )}
                  </div>

                  <div className="pay-field">
                    <label htmlFor="pay-phone">
                      Phone / WhatsApp <span className="pay-optional">(optional)</span>
                    </label>
                    <input
                      id="pay-phone"
                      name="customerPhone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={32}
                      placeholder="+1 876..."
                      className="pay-input"
                      value={form.customerPhone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="pay-field">
                  <label htmlFor="pay-email">Email for receipt</label>
                  <input
                    id="pay-email"
                    name="customerEmail"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="you@example.com"
                    className="pay-input"
                    value={form.customerEmail}
                    onChange={handleChange}
                    aria-invalid={fieldErrors.customerEmail ? 'true' : undefined}
                    required
                  />
                  {fieldErrors.customerEmail && (
                    <p className="pay-field-error">{fieldErrors.customerEmail}</p>
                  )}
                </div>

                <button type="submit" className="pay-submit-btn" disabled={submitting}>
                  <LockIcon />
                  {submitting
                    ? 'Redirecting to secure checkout…'
                    : hasValidAmount
                      ? `Continue to pay ${formattedTotal}`
                      : 'Continue to secure checkout'}
                </button>

                <p className="pay-security-note">
                  <LockIcon />
                  <span>
                    Processed securely through RosuePro’s payment hub and WiPay. We never see or
                    store your card number.
                  </span>
                </p>
              </form>
            </div>

            <aside className="pay-side" aria-label="Payment summary and help">
              <div className="pay-card">
                <h2>Summary</h2>
                <div className="pay-summary-total">
                  <span className="pay-summary-label">Total due</span>
                  <div className="pay-summary-amount">{formattedTotal}</div>
                </div>
                <ul className="pay-summary-list">
                  <li>
                    <span>Paying</span>
                    <strong>RosuePro</strong>
                  </li>
                  <li>
                    <span>Processor</span>
                    <strong>WiPay (Hosted)</strong>
                  </li>
                  {selectedPackage ? (
                    <>
                      <li>
                        <span>Package</span>
                        <strong>{selectedPackage.name}</strong>
                      </li>
                      <li>
                        <span>Reference</span>
                        <strong>{selectedPackage.refPrefix}</strong>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <span>Reference</span>
                        <strong>{form.invoiceRef.trim() || 'Auto-generated'}</strong>
                      </li>
                      {form.description.trim() && (
                        <li>
                          <span>For</span>
                          <strong>{form.description.trim()}</strong>
                        </li>
                      )}
                    </>
                  )}
                </ul>
                {selectedPackage && (
                  <div className="pay-summary-includes">
                    <span className="pay-summary-label">What’s included</span>
                    <ul>
                      {selectedPackage.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pay-card">
                <h2>How it works</h2>
                <ol className="pay-steps">
                  <li>
                    {mode === 'package'
                      ? 'Choose your package, currency, and contact info.'
                      : 'Enter your amount, reference, and email address.'}
                  </li>
                  <li>Complete payment on WiPay’s encrypted checkout page.</li>
                  <li>Return here for instant confirmation and your next steps.</li>
                </ol>
              </div>

              <div className="pay-card">
                <h2>Need help?</h2>
                <p className="pay-card-lead" style={{ marginBottom: 0 }}>
                  Not sure which package or amount to enter? Message us before paying.
                </p>
                <div className="pay-help-actions">
                  <WhatsAppButton
                    className="contact-page-btn contact-page-btn--wa"
                    message="Hi RosuePro, I have a question about making a payment."
                    block
                  >
                    Ask on WhatsApp
                  </WhatsAppButton>
                  <a className="contact-page-btn contact-page-btn--out" href={CONTACT_MAILTO_HREF}>
                    Email {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </aside>
          </section>
        )}
      </main>
    </div>
  );
}
