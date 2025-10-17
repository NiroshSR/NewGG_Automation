import { commonVars } from './commonVars.js';

/**
 * Navigate to the Register page from Home
 */
async function navigateToRegister(page) {
  await page.goto(commonVars.baseUrl);
  await page.waitForTimeout(2000);

  // Click Register button on home page
  await page.getByRole('button', { name: /Register|Registro/i }).click();
  await page.waitForTimeout(1500);
}

/**
 * Navigate to the Login page from Home
 */
async function navigateToLogin(page) {
  await page.goto(commonVars.baseUrl);
  await page.waitForTimeout(2000);

  // Click Login button on home page
  await page.getByRole('button', { name: /Login|Entrar/i }).click();
  await page.waitForTimeout(1500);
}

/**
 * Register a new user
 * Fields: Phone number, Password, Confirm Password
 * Phone number auto-generated each run (starts with 149, total 11 digits)
 */
export async function register(page) {
  const phone = commonVars.register.phone;
  const password = commonVars.register.password;

  // Go to Register page through home page
  await navigateToRegister(page);

  // Fill registration form
  await page.fill('input[placeholder="Número de Telefone"]', phone);
  await page.fill('input[placeholder="por favor, insira a senha"]', password);
  await page.fill('input[placeholder="confirmar a senha digitada"]', password);

  // Click Register button inside dialog
  await page.getByRole('dialog').getByRole('button', { name: /Register|Registro/i }).click();
  await page.waitForTimeout(2000);

  console.log(`✅ Registration attempted with phone: ${phone}`);
  return { phone, password };
}

/**
 * Login function for existing users
 * Opens home → clicks Login → performs login
 */
export async function login(page, phone = commonVars.user.phone, password = commonVars.user.password) {
  await navigateToLogin(page);

  await page.fill('input[placeholder="Número de Telefone"]', phone);
  await page.fill('input[placeholder="por favor, insira a senha"]', password);

  await page.getByRole('dialog').getByRole('button', { name: /Login|Entrar/i }).click();
  await page.waitForTimeout(2000);

  console.log(`✅ Login attempted with phone: ${phone}`);
}
