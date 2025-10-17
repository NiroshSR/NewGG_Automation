// tests/login.test.js
import { test, expect } from '@playwright/test';
import { login } from './utility file/commonFunctions.js';
import { commonVars } from './utility file/commonVars.js';

test('Verify user can login successfully', async ({ page }) => {
  await login(page); // call from common file

});

