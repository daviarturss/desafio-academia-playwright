import { expect } from '@playwright/test';
import { When } from '../support/bdd.js';
import { BankingPage } from '../pages/BankingPage.js';
import { HomePage } from '../pages/HomePage.js';


When('acesso a página de depósito', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.acessarBanco();
});

When('vejo o formulário de adicionar saldo', async ({ page }) => {
  const bankingPage = new BankingPage(page);
  await expect(bankingPage.campoValorDeposito).toBeVisible();
});

When('preencho o valor do depósito com {int} reais', async ({ page }, valor) => {
  const bankingPage = new BankingPage(page);
  await bankingPage.preencher(String(100));
});

When('clico no botão {string}', async ({ page }, nomeBotao) => {
  const bankingPage = new BankingPage(page);
  await bankingPage.clicarDeposito();
});