import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Router from './core/Router';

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

test('renders direct payment form and shows validation errors when submitted empty', async () => {
  renderAt('/pay');
  expect(screen.getByRole('heading', { name: /Pay RosuePro securely online/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Continue to secure checkout/i }));

  expect(await screen.findByText(/Enter an amount of at least 1.00/i)).toBeInTheDocument();
  expect(screen.getByText(/Please enter your full name/i)).toBeInTheDocument();
  expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
});

test('prefills payment fields from URL query parameters', async () => {
  renderAt('/pay?amount=25000&currency=USD&ref=INV-1042&desc=Landing+page&name=Jane+Doe&email=jane@example.com');

  await waitFor(() => {
    expect(screen.getByLabelText(/Amount/i)).toHaveValue(25000);
  });
  expect(screen.getByLabelText(/Currency/i)).toHaveValue('USD');
  expect(screen.getByLabelText(/Invoice or project reference/i)).toHaveValue('INV-1042');
  expect(screen.getByLabelText(/Your name/i)).toHaveValue('Jane Doe');
  expect(screen.getByLabelText(/Email for receipt/i)).toHaveValue('jane@example.com');
});

test('verifies returned payment status from backend API', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      paymentId: 'pay_abc123456789',
      orderId: 'INV-1042-ABCD1234',
      amount: 15000,
      currency: 'JMD',
      status: 'succeeded',
      environment: 'sandbox',
      providerTransactionId: 'WP-999',
    }),
  });

  renderAt('/pay?paymentId=pay_abc123456789&status=pending');

  expect(await screen.findByText(/Thank you — your payment is confirmed/i)).toBeInTheDocument();
  expect(screen.getByText('WP-999')).toBeInTheDocument();
  expect(screen.getByText('INV-1042-ABCD1234')).toBeInTheDocument();
});
