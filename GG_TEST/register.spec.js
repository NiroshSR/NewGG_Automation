// tests/register.spec.js
import { test, expect } from '@playwright/test';
import { register } from './utility file/commonFunctions';

test('Verify user can register successfully', async ({ page }) => {
  await register(page);

  
});
