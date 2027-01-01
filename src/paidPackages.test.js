import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Router from './core/Router';
import frontendPackages from './data/paidPackages.json';
import backendPackages from '../functions/src/paidPackages.json';

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Router />
    </MemoryRouter>
  );
}

afterEach(() => {
  jest.restoreAllMocks();
});

test('frontend and backend paidPackages.json catalogs remain identical and contain only starter packages', () => {
  expect(frontendPackages).toEqual(backendPackages);
  expect(frontendPackages).toHaveLength(4);
  expect(frontendPackages.every((pkg) => pkg.category === 'starter')).toBe(true);
});

test('/tutoring route is removed and renders NotFound', () => {
  renderAt('/tutoring');
  expect(screen.getByRole('heading', { name: /Page not found|404/i })).toBeInTheDocument();
});

test('home page renders fixed-price starter packages with JMD and USD WiPay links and no tutoring link', () => {
  renderAt('/');

  expect(screen.getByRole('heading', { name: /Fixed-price starter packages/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Website Speed & Repair Audit' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Promo Video Starter Pack' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Google Business Profile Setup' })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Landing Page + WhatsApp Bot (50% Deposit)' })
  ).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /Java tutoring/i })).not.toBeInTheDocument();

  expect(screen.getByRole('link', { name: /Pay J\$8,000 with WiPay/i })).toHaveAttribute(
    'href',
    '/pay?package=website-audit&currency=JMD'
  );

  fireEvent.click(screen.getByRole('button', { name: 'USD' }));

  expect(screen.getByRole('link', { name: /Pay US\$55 with WiPay/i })).toHaveAttribute(
    'href',
    '/pay?package=website-audit&currency=USD'
  );
  expect(screen.getByRole('link', { name: /Pay US\$150 with WiPay/i })).toHaveAttribute(
    'href',
    '/pay?package=landing-page-deposit&currency=USD'
  );
});

test('pay page loads starter package checkout from query params and posts packageId to /api/pay/create', async () => {
  const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: false,
    json: async () => ({ message: 'Checkout intercepted in test' }),
  });

  renderAt('/pay?package=landing-page-deposit&currency=USD');

  await waitFor(() => {
    expect(screen.getByRole('tab', { name: /Book a fixed-price package/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  expect(screen.getByRole('button', { name: /Continue to pay .*150\.00/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/Your name/i), { target: { value: 'Andre Brown' } });
  fireEvent.change(screen.getByLabelText(/Email for receipt/i), {
    target: { value: 'andre@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/Business name, website URL, or notes/i), {
    target: { value: 'Kingston Auto Spa' },
  });

  fireEvent.click(screen.getByRole('button', { name: /Continue to pay .*150\.00/i }));

  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  const [url, init] = fetchMock.mock.calls[0];
  expect(url).toBe('/api/pay/create');
  const body = JSON.parse(init.body);
  expect(body.packageId).toBe('landing-page-deposit');
  expect(body.amount).toBe(150);
  expect(body.currency).toBe('USD');
  expect(body.invoiceRef).toBe('LPBOT-DEP');
  expect(body.bookingNote).toBe('Kingston Auto Spa');
});

test('pay page shows package-specific next step after confirmed starter package payment', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      paymentId: 'pay_audit12345',
      orderId: 'AUDIT-AABBCCDD',
      amount: 8000,
      currency: 'JMD',
      status: 'succeeded',
      packageId: 'website-audit',
      packageName: 'Website Speed & Repair Audit',
      packageCategory: 'starter',
      providerTransactionId: 'WP-777',
    }),
  });

  renderAt('/pay?paymentId=pay_audit12345&status=pending');

  expect(await screen.findByText(/Next step for Website Audit/i)).toBeInTheDocument();
  expect(screen.getByText('Website Speed & Repair Audit')).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /Send project details on WhatsApp/i })
  ).toBeInTheDocument();
});
