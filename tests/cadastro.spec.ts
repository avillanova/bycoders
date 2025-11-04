import { test, expect } from '@playwright/test';

test('Validar mensagem para Email inválido', async ({ page }) => {
  await page.goto('/login/cadastro');
  await expect(page).toHaveTitle(/Cadastro/);
  await page.locator('#Email').fill('Teste')
  await page.locator('#btn-submit-recaptcha-formCadastro').click();

  const emailError = page.locator('#Email-error');

  await expect(emailError).toBeVisible();
  await expect(emailError).toContainText('Por favor, informe um e-mail válido.')
  await expect(emailError).toHaveCSS("color", "rgb(255, 0, 0)")
});

