import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginAs } from "../login";
import {
  addProductToCartByName,
  checkElementWithText,
  clickElement,
  clickButtonByName,
  getElementIsNotExit,
} from "../driver";

Given("I am logged in as {string} with password {string}", (username, password) => {
  loginAs(username, password);
  cy.url().should("include", "inventory.html");
});

When("I add the product {string} to the cart", (productName) => {
  addProductToCartByName(productName);
});

Then("I should see the cart badge with number {string}", (number) => {
  checkElementWithText(".shopping_cart_badge", 20000, number);
});

When("I go to the cart", () => {
  clickElement(".shopping_cart_link");
});

When("I remove the product {string}", (productName) => {
  clickButtonByName(".cart_item", productName);
});

Then("I should see the cart empty", () => {
  getElementIsNotExit(".cart_item", 1000);
  getElementIsNotExit(".shopping_cart_badge", 1000);
});
