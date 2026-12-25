# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA] <br>
Testes automatizados desafio Banking (https://projeto-front-automacao.vercel.app/).

#Pré-requisitos
-Node.js versão 20.12 ou superior
-Criar usuário no site antes de rodar os testes e preencher credenciais no .env que voce criou.

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes do desafio: 'npm test -- --grep "@desafio"
