// cypress/e2e/login.cy.js

describe('Fluxo de Login', () => {
  // Antes de cada teste, abre a página de login
  beforeEach(() => {
    cy.visit('/'); // baseUrl + '/'
  });

  it('1. Login com sucesso', () => {
    cy.get('#email').type('teste@exemplo.com');
    cy.get('#password').type('123456');

    cy.get('#login-button')
      .should('not.be.disabled')
      .click();

    // Redireciona para /home.html
    cy.url().should('include', '/home.html');

    // Mensagem de sucesso visível
    cy.contains('Login efetuado com sucesso!').should('be.visible');
  });

  it('2. Login com erro (credenciais inválidas)', () => {
    cy.get('#email').type('usuario@invalido.com');
    cy.get('#password').type('senhaerrada');

    cy.get('#login-button').click();

    // Continua na página de login (index)
    cy.url().should('eq', `${Cypress.config().baseUrl}/`);

    // Mensagem de erro
    cy.contains('Credenciais inválidas.').should('be.visible');
  });

  it('3. Botão "Entrar" desabilitado até preencher os campos', () => {
    // Inicialmente desabilitado
    cy.get('#login-button').should('be.disabled');

    // Preenche só o e-mail -> ainda desabilitado
    cy.get('#email').type('teste@exemplo.com');
    cy.get('#login-button').should('be.disabled');

    // Preenche a senha -> habilita
    cy.get('#password').type('123456');
    cy.get('#login-button').should('not.be.disabled');
  });

  it('4. Campos obrigatórios exibem mensagens ao tentar enviar vazio', () => {
    // Garante campos vazios
    cy.get('#email').clear();
    cy.get('#password').clear();

    // Força envio do formulário (mesmo com botão desabilitado)
    cy.get('form#login-form').submit();

    // Mensagens de obrigatoriedade
    cy.get('#email-error')
      .should('be.visible')
      .and('contain', 'E-mail é obrigatório.');

    cy.get('#password-error')
      .should('be.visible')
      .and('contain', 'Senha é obrigatória.');
  });
});
