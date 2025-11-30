const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild").createEsbuildPlugin;
const mochawesome = require("cypress-mochawesome-reporter/plugin");
require('dotenv').config();


module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.UI_URL,
    apiUrl: process.env.API_URL,
    specPattern: "cypress/e2e/features/**/*.feature",
    stepDefinitions: "cypress/e2e/step_definitions/**/*.js",
    supportFile: "cypress/support/e2e.js",
    reporter: "cypress-mochawesome-reporter",
    screenshotsFolder: "cypress/reports/screenshots",
    videosFolder: "cypress/reports/videos",
    defaultCommandTimeout: 10000,
    viewportWidth: 1280,
    viewportHeight: 800,
    chromeWebSecurity: false,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: true,
    reporterOptions: {
      reportDir: "cypress/reports",   
      overwrite: false,               
      html: false,                    
      json: true,                     
      charts: true,
      reportPageTitle: "Automation Report",
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false
    },
    async setupNodeEvents(on, config) {
      mochawesome(on);
      await addCucumberPreprocessorPlugin(on, {
        ...config,
        cucumber: {
          stepDefinitions: [
            "cypress/e2e/step_definitions/*.js"
          ]
        }
      });
      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));
      return config;
    },
  },
});
