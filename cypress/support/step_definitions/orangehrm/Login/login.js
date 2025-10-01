import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../../../page_objects/LoginPage";

Given("I visit the login page", () => {
  cy.visit(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );
});

When("I submit the username {string}", (username) => {
  LoginPage.inputUsername(username);
});

When("I submit the password {string}", (password) => {
  LoginPage.inputPassword(password);
});

When("I click the login button", () => {
  LoginPage.clickLoginButton();
});

Then("I should see the dashboard", () => {
  LoginPage.validateDashboard().should("contain.text", "Dashboard");
  cy.url().should("include", "/dashboard");
});

// untuk username/password salah
Then("I should see an error message", () => {
  LoginPage.invalidCredentials().should("be.visible");
});

// untuk field kosong
Then("I should see required field messages", () => {
  LoginPage.requiredFieldMessage().should("be.visible");
});
