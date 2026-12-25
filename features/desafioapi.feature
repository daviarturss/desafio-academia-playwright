#language: pt
@desafio
Funcionalidade: Depósito via API no Banco QA

  Cenário: Depósito com sucesso via API
    Dado que faço login pela API com o usuário do arquivo .env
    Quando faço um depósito de 100 reais pela API
    Então a resposta da API tem status 201 e a mensagem "Saldo adicionado com sucesso."