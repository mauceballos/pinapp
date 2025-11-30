Feature: Login to SauceDemo

  Scenario: Successful login with standard user
    Given I am on the login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page

  Scenario: Login with locked user shows a kind message
    Given I am on the login page
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message saying the user is locked

  Scenario: Intentional fail to show evidence
    Given I am on the login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page with url "/inventory"
