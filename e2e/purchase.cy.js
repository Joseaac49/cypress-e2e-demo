import LoginPage from '../pages/loginPage';
import InventoryPage from '../pages/inventoryPage';
import CheckoutPage from '../pages/checkoutPage';
import users from '../fixtures/users.json';

describe('Purchase Tests', () => {
  beforeEach(() => {
    LoginPage.visit();
    LoginPage.fillUsername(users.validUser.username);
    LoginPage.fillPassword(users.validUser.password);
    LoginPage.clickLogin();
  });

  it('Should complete a purchase successfully', () => {
    InventoryPage.addFirstProductToCart();
    InventoryPage.goToCart();
    CheckoutPage.clickCheckout();
    CheckoutPage.fillCheckoutInfo('Jose', 'Aguilar', '1000');
    CheckoutPage.finishOrder();

    // Validaciones mejoradas
    cy.url().should('include', '/checkout-complete.html');
    cy.get('.complete-header')
      .should('be.visible')
      .and('contain', 'Thank you');
  });
});
