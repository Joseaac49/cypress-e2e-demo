import LoginPage from '../pages/loginPage';
import users from '../fixtures/users.json';

describe('Logout Tests', () => {
  beforeEach(() => {
    LoginPage.visit();
    LoginPage.fillUsername(users.validUser.username);
    LoginPage.fillPassword(users.validUser.password);
    LoginPage.clickLogin();
  });

  it('Should logout successfully', () => {
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').click();
    cy.url().should('include', 'saucedemo');
  });
});
