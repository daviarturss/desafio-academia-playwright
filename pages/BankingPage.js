export class BankingPage {
  constructor(page) {
    this.page = page;
    this.titulo = page.getByRole('heading', { name: 'Fluxos bancários' });
    this.campoValorDeposito = page.getByTestId('deposit-amount');
    this.botaoDeposito = page.getByTestId('deposit-submit');
  }

 async preencher(ValorDeposito) {
    await this.campoValorDeposito.fill(100);
  }


}

