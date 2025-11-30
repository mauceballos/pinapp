# Cypress + Cucumber (BDD) – QA Automation Challenge

## What this repo shows

* Cypress + Cucumber with **Gherkin features in English**
* **Arrow functions** in all steps
* **Readable names** for commands and steps
* Runs on **Chrome and Firefox**
* **Mochawesome reports** with screenshots on failure
* One **intentionally failing test** so you can see the evidence in the report
* An **API test** that hits Mercado Libre’s departments endpoint

---

## What this project uses for testing

### 🖥️ UI Testing – SauceDemo

All UI test scenarios are executed against **[https://www.saucedemo.com](https://www.saucedemo.com)**, a public demo web application created specifically for QA automation practice.
It provides stable pages, multiple user profiles, and a complete shopping flow — making it ideal for validating login, cart interactions, and navigation using Cypress + Cucumber.

### 🌐 API Testing – PokeAPI

For API integration tests, this project uses **[https://pokeapi.co](https://pokeapi.co)**, an open and publicly accessible REST API.
The tests cover Pokémon search, types, regions, and schema validation.
PokeAPI requires no authentication and offers consistent data, which makes it perfect for demonstrating clean and reliable API testing with Cypress.

---

## How to run

```bash
# 1) Install dependencies
npm install

# 2) Run all tests in Chrome
npm run test:chrome

# 3) Run in Firefox
npm run test:firefox

# 4) Open Cypress GUI
npm run open

# 5) Generate a single HTML report
npm run report

# 6) Run all test and generate report
npm run test:report
```
