import {test, expect} from '@playwright/test';


test('Login with POST API CALL', async ({ request }) => {
  const res = await request.post('https://api.qaautomationlabs.com/v1/auth/login', {
    data: {
      "email": "qa@demo.io",
      "password": "Password123"
    },
  });

  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.data).toBeDefined();
});


test('Getting Current user Details using GET API CALL', async ({ request }) => {
  const login = await request.post('https://api.qaautomationlabs.com/v1/auth/login', { data: { email: 'qa@demo.io', password: 'Password123' } });
  const { accessToken } = (await login.json()).data;

  const res = await request.get('https://api.qaautomationlabs.com/v1/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  expect(res.status()).toBe(200);
  const body = await res.json();
  console.log(body);
  expect(body.data).toBeDefined();
});


test('Replace User using PUT API CALL', async ({ request }) => {
  const res = await request.put('https://api.qaautomationlabs.com/v1/users/1', {
    data: {
      "firstName": "Ada",
      "lastName": "Lovelace",
      "email": "ada@qalabs.dev",
      "role": "engineer"
    },
  });

  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.data).toBeDefined();
});



test('Delete User Using DELET API CALL', async ({ request }) => {
  const res = await request.delete('https://api.qaautomationlabs.com/v1/users/1');
    expect(res.status()).toBe(204);
    
});

test('Update User using PATCH API CALL', async ({ request }) => {
  const res = await request.patch('https://api.qaautomationlabs.com/v1/users/1', {
    data: {
      "status": "active"
    },
  });

  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.data).toBeDefined();
});

/* Problem statement: API returning 500 error that needs to handle or mocked responce*/

test('shows retry message when payment gateway returns Error', async ({ page }) => {
  await page.route('**/api/payments/charge', route =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      headers: { 'Retry-After': '2' },
      body: JSON.stringify({ error: 'Service Unavailable' }),
    })
  );

  await page.goto('/checkout');
  await page.getByRole('button', { name: 'Pay now' }).click();

  await expect(page.getByText(/temporarily unavailable/i)).toBeVisible();
});

