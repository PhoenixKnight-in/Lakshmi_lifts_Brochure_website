import { test, expect } from '@playwright/test';

const SEND = 'http://localhost:4174';

async function fillContact(page) {
  await page.getByLabel('Name').fill('Test Person');
  await page.getByLabel('Phone').fill('98765 43210');
  await page.getByLabel('What you need').selectOption('passenger');
  await page.getByLabel(/Contact me about this enquiry/).check();
}

test.describe('contact form', () => {
  test('empty submit shows an error summary tied to the fields', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    const summary = page.getByRole('alert');
    await expect(summary).toContainText('Check 4 answers');
    await expect(summary).toBeFocused();
    await expect(page.getByLabel('Name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByLabel('Name')).toHaveAttribute('aria-describedby', /f-name-error/);
    // Fixing a field clears its message
    await page.getByLabel('Name').fill('Test Person');
    await expect(page.locator('#f-name-error')).toHaveCount(0);
  });

  test('rejects a malformed phone number', async ({ page }) => {
    await page.goto('/contact');
    await page.getByLabel('Phone').fill('12345');
    await page.getByLabel('Phone').blur();
    await expect(page.locator('#f-phone-error')).toContainText('10-digit');
  });

  test('without a form key it hands off to WhatsApp and email, never fakes success', async ({
    page,
  }) => {
    await page.goto('/contact');
    await fillContact(page);
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByRole('heading', { name: /WhatsApp or by email/ })).toBeFocused();
    const wa = page.getByRole('link', { name: 'Send on WhatsApp' });
    await expect(wa).toHaveAttribute('href', /wa\.me\/.*Test%20Person/);
    await expect(page.getByRole('link', { name: 'Send by email' })).toHaveAttribute(
      'href',
      /^mailto:.*Passenger%20lift/,
    );
    await expect(page.getByText('Request sent')).toHaveCount(0);
  });

  test('sends through Web3Forms and confirms', async ({ page }) => {
    let payload;
    await page.route('https://api.web3forms.com/submit', async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ json: { success: true, message: 'Email sent' } });
    });
    await page.goto(`${SEND}/contact`);
    await fillContact(page);
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByRole('heading', { name: 'Request sent' })).toBeFocused();
    expect(payload.access_key).toBe('e2e-test-key');
    expect(payload.Phone).toBe('+919876543210');
    expect(payload.Requirement).toBe('Passenger lift');
  });

  test('a server error keeps the answers and offers a retry', async ({ page }) => {
    let calls = 0;
    await page.route('https://api.web3forms.com/submit', async (route) => {
      calls += 1;
      if (calls === 1)
        await route.fulfill({ status: 500, json: { success: false, message: 'Server error.' } });
      else await route.fulfill({ json: { success: true } });
    });
    await page.goto(`${SEND}/contact`);
    await fillContact(page);
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(
      page.getByRole('heading', { name: 'Your request did not go through' }),
    ).toBeVisible();
    await expect(page.getByLabel('Name')).toHaveValue('Test Person');
    await page.getByRole('button', { name: 'Try again' }).click();
    await expect(page.getByRole('heading', { name: 'Request sent' })).toBeVisible();
  });
});

test.describe('quote form', () => {
  test('prefills from the query and walks three steps', async ({ page }) => {
    await page.route('https://api.web3forms.com/submit', (route) =>
      route.fulfill({ json: { success: true } }),
    );
    await page.goto(`${SEND}/quote?type=goods&design=collapsible-gate`);
    await expect(page.getByLabel('Goods lift')).toBeChecked();

    // Step 1 needs a building type
    await page.getByRole('button', { name: /Next: your site/ }).click();
    await expect(page.getByRole('alert')).toContainText('Choose the type of building');
    await page.getByLabel('Type of building').selectOption('Factory or warehouse');
    await page.getByLabel('Floors the lift serves').fill('3');
    await page.getByRole('button', { name: /Next: your site/ }).click();

    // Step 2: heading focused, design chip carried over
    await expect(page.getByRole('heading', { name: /Your site/ })).toBeFocused();
    await expect(page.getByText('Collapsible gate')).toBeVisible();
    await page.getByLabel('Town').selectOption('Tiruppur');
    await page.getByLabel('In one to three months').check();
    await page.getByRole('button', { name: /Next: your details/ }).click();

    // Step 3: review shows earlier answers; change goes back
    await expect(page.getByText('Factory or warehouse, 3 floors')).toBeVisible();
    await page.getByRole('button', { name: 'Change town' }).click();
    await expect(page.getByLabel('Town')).toHaveValue('Tiruppur');
    await page.getByRole('button', { name: /Next: your details/ }).click();

    await page.getByLabel('Name').fill('Plant Manager');
    await page.getByLabel('Phone', { exact: true }).fill('+91 98765 43210');
    await page.getByLabel(/Contact me about this request/).check();
    await page.getByRole('button', { name: 'Send quote request' }).click();
    await expect(page.getByRole('heading', { name: 'Request sent' })).toBeVisible();
  });

  test('email becomes required when the reply is by email', async ({ page }) => {
    await page.goto('/quote?type=home');
    await page.getByLabel('Type of building').selectOption('Independent house or villa');
    await page.getByRole('button', { name: /Next/ }).click();
    await page.getByLabel('Town').selectOption('Coimbatore');
    await page.getByLabel('Just exploring').check();
    await page.getByRole('button', { name: /Next/ }).click();
    await page.getByLabel('Email', { exact: true }).click();
    await page.getByRole('radio', { name: 'Email' }).check();
    await page.getByRole('button', { name: 'Send quote request' }).click();
    await expect(page.getByRole('alert')).toContainText('Enter an email address');
  });
});
