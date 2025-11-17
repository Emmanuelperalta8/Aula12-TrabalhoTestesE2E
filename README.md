# Auth E2E – Fluxo de Login com Testes Cypress

Projeto desenvolvido para o trabalho de **Testes E2E**, implementando:

- Frontend simples (Login + Home)
- Backend real (API REST em Node.js + SQLite)
- Testes de ponta a ponta com **Cypress**, validando integração entre **frontend, backend e banco de dados**.

---

## 1. Tecnologias utilizadas

- **Node.js** + **Express** – API de autenticação (`/login`)
- **SQLite** – Banco de dados local  
- **HTML + JS puro** – Telas de Login e Home
- **Cypress** – Testes E2E (end-to-end)

---

## 2. Estrutura do projeto

```text
auth-e2e-backend/
  public/
    index.html      # Página de Login
    home.html       # Página Home
  cypress/
    e2e/
      login.cy.js   # Suite de testes E2E do fluxo de login
  auth.db           # Banco SQLite (gerado pelo init-db.js)
  init-db.js        # Script para criar a tabela users e usuário de teste
  server.js         # Servidor Express + endpoint /login
  cypress.config.js # Configuração do Cypress
  package.json
3. Pré-requisitos
Node.js instalado (versão 18+ recomendada)

NPM funcional

4. Instalação das dependências
Na pasta do projeto (auth-e2e-backend):

bash
Copiar código
npm install
Isso instala o Express, SQLite, Cypress e demais dependências.

5. Banco de dados
O banco utilizado é um SQLite local (auth.db).

Para criar o banco e a tabela users, além de inserir um usuário de teste, execute:

bash
Copiar código
node init-db.js
Usuário de teste criado:

E-mail: teste@exemplo.com

Senha: 123456

6. Executando o backend
Para iniciar o servidor:

bash
Copiar código
npm run dev
# ou
npm start
O backend ficará disponível em:

text
Copiar código
http://localhost:3000
Rotas principais:

GET /api/health – verificação simples da API

POST /login – endpoint de autenticação

Comportamento do /login
Entrada (JSON):

json
Copiar código
{
  "email": "teste@exemplo.com",
  "password": "123456"
}
Respostas:

200 – {"message": "Login efetuado com sucesso!"}

400 – {"message": "E-mail e senha são obrigatórios."}

401 – {"message": "Credenciais inválidas."}

7. Frontend
As páginas são servidas diretamente pelo Express, a partir da pasta public.

7.1. Tela de Login – /
Campos:

E-mail (obrigatório)

Senha (obrigatória)

Regras:

O botão “Entrar”:

Fica desabilitado enquanto algum campo estiver vazio;

É habilitado somente quando ambos os campos estiverem preenchidos.

Ao clicar em “Entrar”:

Em caso de sucesso:

Exibe a mensagem: “Login efetuado com sucesso!”;

Redireciona para /home.html.

Em caso de erro (usuário inexistente ou senha incorreta):

Permanece na tela de login;

Exibe mensagem de erro: “Credenciais inválidas.”

Se tentar enviar sem preencher os campos:

Exibe mensagens de obrigatoriedade:

E-mail é obrigatório.

Senha é obrigatória.

7.2. Tela Home – /home.html
Exibe:

Título Home

Mensagem: “Login efetuado com sucesso!”

Texto “Bem-vindo à página Home.”

8. Testes E2E com Cypress
8.1. Abrir o Cypress (modo interativo)
Com o servidor rodando (npm run dev), em outro terminal:

bash
Copiar código
npm run cypress:open
Selecione E2E Testing

Escolha o navegador

Execute o teste login.cy.js

8.2. Rodar em modo headless (linha de comando)
bash
Copiar código
npm run cypress:run
9. Cenários de teste implementados
Arquivo: cypress/e2e/login.cy.js

Login com sucesso

Preenche e-mail e senha válidos;

Clica em “Entrar”;

Verifica:

Redirecionamento para /home.html;

Mensagem “Login efetuado com sucesso!” visível.

Login com erro

Preenche credenciais inválidas;

Clica em “Entrar”;

Verifica:

Permanece na página de login (/);

Mensagem “Credenciais inválidas.”.

Botão desabilitado

Garante que o botão “Entrar”:

Está desabilitado com campos vazios;

Continua desabilitado com apenas um campo preenchido;

Fica habilitado somente quando e-mail e senha são preenchidos.

Campos obrigatórios

Envia o formulário com campos vazios;

Valida exibição das mensagens:

“E-mail é obrigatório.”

“Senha é obrigatória.”

10. Observações
O foco do projeto é demonstrar fluxo completo de autenticação + testes E2E, e não segurança real (a senha não está criptografada, por exemplo).

A arquitetura foi mantida simples propositalmente para evidenciar o objetivo do trabalho:
integrar frontend, backend e banco de dados sob testes Cypress.