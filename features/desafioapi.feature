#language: pt
@desafioapi
Funcionalidade: Funcionalidade: API da plataforma Testa aí QA - Depósito


  Cenário: Cadastrar um usuário pela API
    Quando cadastro um novo usuário pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Usuário cadastrado com sucesso. Agora faça login."

  Cenário: Não cadastrar o mesmo e-mail duas vezes
    Dado que cadastrei um novo usuário pela API
    Quando cadastro o mesmo usuário novamente pela API
    Então a API responde com o status 409
    E a resposta traz a mensagem "Já existe um usuário cadastrado com este e-mail."

  Cenário: Login pela API devolve um token
    Dado que cadastrei um novo usuário pela API
    Quando faço login pela API
    Então a API responde com o status 200
    E a resposta traz um token de acesso

  Cenário: Depositar saldo pela API
    Quando deposito 100 reais na conta do usuário pela API
    Então a API responde com o status 200
    E a resposta traz a mensagem "Saldo adicionado com sucesso."