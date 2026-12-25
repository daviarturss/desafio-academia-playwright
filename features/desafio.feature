#language: pt
@desafio
Funcionalidade: Login na plataforma e deposito de saldo
 
  Contexto:
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env
    
   Cenário: Acesso o Banco QA e faço depósito
    Quando acesso a página de depósito
    E vejo o formulário de adicionar saldo
    E preencho o valor do depósito com 100 reais
    E clico no botão de adicionar saldo
    Então vejo a mensagem de status "Saldo adicionado com sucesso."