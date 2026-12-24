#language: pt
@desafio
Funcionalidade: Login na plataforma do banco e deposito de 100
 
  Contexto:
    Dado que acesso a plataforma

  Cenário: Login com sucesso
    Quando faço login com o meu usuário do arquivo .env
    Então vejo a página inicial da plataforma

  Esquema do Cenário: Login inválido: <situacao>
    Quando faço login com o e-mail "<email>" e a senha "<senha>"
    Então vejo a mensagem "<mensagem>"

    Exemplos:
      | situacao     | email                    | senha     | mensagem                    |
      | senha errada | academia.aluno@teste.com | Errada123 | Usuário ou senha inválidos. |
      | e-mail vazio |                          | Senha123  | E-mail é obrigatório.       |
      | senha vazia  | academia.aluno@teste.com |           | Senha é obrigatório.        |

   Contexto: 
    Dado que estou logado na plataforma

   Cenário: Acesso o Banco QA e faço depósito
    Quando acesso a página de depósito
    E vejo o formulário de adicionar saldo
    E preencho o valor do depósito com 100 reais
    E clico no botão "Adicionar saldo"
    Então vejo a mensagem "Saldo adicionado com sucesso." 