import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { retrieveInformation } from "../driver";

let response;

Given("I search the PokeAPI for {string}", (pokemonName) => {
retrieveInformation(
  "GET",
  `pokemonListResponse`,
  `${Cypress.config("apiUrl")}/pokemon/${pokemonName}`)
cy.get("@pokemonListResponse").then((resp) => {
  response = resp;
   });
});

When("I send a request to the Pokémon {} endpoint", (typeEndpoint) => {
  retrieveInformation(
    "GET", 
    `${typeEndpoint}Response`, 
    `${Cypress.config("apiUrl")}/${typeEndpoint.replace(/s$/, '')}`);
});

Then("I should see a non-empty list of Pokémon types", () => {
  cy.get("@typesResponse").then((resp) => {
    expect(resp.status).to.eq(200);
    expect(resp.body.results).to.be.an("array").and.not.be.empty;
  });
});

Then("I should see a non-empty list of Pokémon regions", () => {
  cy.get("@regionsResponse").then((resp) => {
    expect(resp.status).to.eq(200);
    expect(resp.body.results).to.be.an("array").and.not.be.empty;
  });
});

Then("the status code should be 200", () => {
  expect(response.status).to.eq(200);
});

Then("at least one result should be returned", () => {
  expect(response.body).to.have.property("name");
});

Then("each Pokémon type should contain name and url", () => {
  cy.get("@typesResponse").then((resp) => {
    expect(resp.status).to.eq(200);

    resp.body.results.forEach((type) => {
      expect(type).to.have.property("name");
      expect(type).to.have.property("url");
    });
  });
});
