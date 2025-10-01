class LoginPage {
  static visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );
  }

  static inputUsername(username) {
    cy.get("input[name='username']").clear().type(username);
  }

  static inputPassword(password) {
    cy.get("input[name='password']").clear().type(password);
  }

  static clickLoginButton() {
    cy.get("button[type='submit']").click();
  }

  static errorMessage() {
    return cy.get(".oxd-alert-content-text");
  }

  static requiredFieldMessage() {
    return cy.get(".oxd-input-field-error-message");
  }

  static validateDashboard() {
    return cy
      .get("h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module")
      .should("contain.text", "Dashboard");
  }
  static invalidCredentials() {
    return cy.get(".oxd-alert-content-text");
  }
}

export default LoginPage;
