export class BankingApi {
  constructor(request) {
    this.request = request;
  }

  async depositar(token, valor) {
    return await this.request.post('/api/banking/deposits', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        amount: "100"
      }
    });
  }
}