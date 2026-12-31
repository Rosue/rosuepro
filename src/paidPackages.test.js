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

test('frontend and backend paidPackages.json catalogs remain identical', () => {
  expect(frontendPackages).toEqual(backendPackages);
  expect(frontendPackages.length).toBeGreaterThanOrEqual(7);
});

test('tutoring page renders self-serve WiPay packages and switches between JMD and USD', () => {
  renderAt('/tutoring');

  expect(screen.getByRole('heading', { name: /Java tutoring & guided debugging/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '1-on-1 Java Tutoring Session' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '3-Session Java Tutoring Bundle' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Express "Fix My Bug" Java Session' })).toBeInTheDocument();

  const singleJmdLink = screen.getByRole('link', { name: /Book & pay J\$3,500 with WiPay/i });
  expect(singleJmdLink).toHaveAttribute('href', '/pay?package=java-single&currency=JMD');

  fireEvent.click(screen.getByRole('button', { name: /USD \(Worldwide\)/i }));

  const singleUsdLink = screen.getByRole('link', { name: /Book & pay US\$25 with WiPay/i });
  expect(singleUsdLink).toHaveAttribute('href', '/pay?package=java-single&currency=USD');
  expect(screen.getByRole('link', { name: /Book & pay US\$65 with WiPay/i })).toHaveAttribute(
    'href',
    '/pay?package=java-bundle-3&currency=USD'
  );
});

test('home page renders fixed-price starter packages with JMD and USD WiPay links', () => {
  renderAt('/');

  expect(screen.getByRole('heading', { name: /Fixed-price starter packages/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Website Speed & Repair Audit' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Promo Video Starter Pack' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Google Business Profile Setup' })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Landing Page + WhatsApp Bot (50% Deposit)' })
  ).toBeInTheDocument();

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

test('pay page loads package checkout from query params and posts packageId to /api/pay/create', async () => {
  const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: false,
    json: async () => ({ message: 'Checkout intercepted in test' }),
  });

  renderAt('/pay?package=java-bundle-3&currency=USD');

  await waitFor(() => {
    expect(screen.getByRole('tab', { name: /Book a fixed-price package/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  expect(screen.getByRole('button', { name: /Continue to pay .*65\.00/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/Your name/i), { target: { value: 'Andre Brown' } });
  fireEvent.change(screen.getByLabelText(/Email for receipt/i), {
    target: { value: 'andre@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/Preferred time & Java topic/i), {
    target: { value: 'Saturday 10am JavaFX lab' },
  });

  fireEvent.click(screen.getByRole('button', { name: /Continue to pay .*65\.00/i }));

  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  const [url, init] = fetchMock.mock.calls[0];
  expect(url).toBe('/api/pay/create');
  const body = JSON.parse(init.body);
  expect(body.packageId).toBe('java-bundle-3');
  expect(body.amount).toBe(65);
  expect(body.currency).toBe('USD');
  expect(body.invoiceRef).toBe('JAVA-3');
  expect(body.bookingNote).toBe('Saturday 10am JavaFX lab');
});

test('pay page shows package-specific next step after confirmed package payment', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      paymentId: 'pay_tutoring1234',
      orderId: 'JAVA-1-AABBCCDD',
      amount: 3500,
      currency: 'JMD',
      status: 'succeeded',
      packageId: 'java-single',
      packageName: '1-on-1 Java Tutoring Session',
      packageCategory: 'tutoring',
      providerTransactionId: 'WP-777',
    }),
  });

  renderAt('/pay?paymentId=pay_tutoring1234&status=pending');

  expect(await screen.findByText(/Next step for Single Java Session/i)).toBeInTheDocument();
  expect(screen.getByText('1-on-1 Java Tutoring Session')).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /Confirm session time on WhatsApp/i })
  ).toBeInTheDocument();
});
