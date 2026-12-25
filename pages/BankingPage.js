export class BankingPage {
  constructor(page) {
    this.page = page;
    this.titulo = page.getByRole('heading', { name: 'Fluxos bancários' });
    this.campoValorDeposito = page.getByTestId('deposit-amount');
    this.botaoDeposito = page.getByTestId('deposit-submit');
    this.mensagemStatus = page.getByRole('status');
  }

 async preencher(valor) {
    await this.campoValorDeposito.fill("100");
  }

    async clicarDeposito() {
    await this.botaoDeposito.click();
    }


}

