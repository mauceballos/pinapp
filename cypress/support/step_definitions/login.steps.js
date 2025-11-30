import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginAs } from "../login";
import { navigate, checkElementWithText } from "../driver";

Given("I am on the login page", () => {
  navigate("/");
});

When("I login with username {string} and password {string}", (username, password) => {
  loginAs(username, password);
});

Then("I should see the products page", () => {
  cy.url().should("include", "inventory.html");
  checkElementWithText(".title", 3000, "Products");
});

Then("I should see an error message saying the user is locked", () => {
  checkElementWithText("[data-test='error']", 3000,
    "Epic sadface: Sorry, this user has been locked out."
  );
});

Then("I should see the products page with url {string}", (urlPart) => {
  cy.url().should("include", urlPart);
});
