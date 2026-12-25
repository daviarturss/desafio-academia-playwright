import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { BankingApi } from '../api/BankingApi.js';

Given('que faço login pela API com o usuário do arquivo .env', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  const response = await usuariosApi.login(
    process.env.USUARIO_EMAIL,
    process.env.USUARIO_SENHA
  );
  const body = await response.json();
  ctx.token = body.accessToken;
});

When('faço um depósito de {int} reais pela API', async ({ request, ctx }, valor) => {
  const bankingApi = new BankingApi(request);
  ctx.response = await bankingApi.depositar(ctx.token, valor);
});

Then('a resposta da API tem status {int} e a mensagem {string}', async ({ ctx }, statusEsperado, mensagemEsperada) => {
  expect(ctx.response.status()).toBe(statusEsperado);
  const body = await ctx.response.json();
  expect(body.message).toBe(mensagemEsperada);
});