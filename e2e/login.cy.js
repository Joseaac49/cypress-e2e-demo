import LoginPage from '../pages/loginPage';
import users from '../fixtures/users.json';

describe('Login Tests', () => {
  it('Should login successfully', () => {
    LoginPage.visit();
    LoginPage.fillUsername(users.validUser.username);
    LoginPage.fillPassword(users.validUser.password);
    LoginPage.clickLogin();

    cy.url().should('include', '/inventory');
  });
});
