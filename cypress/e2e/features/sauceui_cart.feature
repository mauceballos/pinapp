Feature: Add products to cart

  Scenario: Add one product to the cart
    Given I am logged in as "standard_user" with password "secret_sauce"
    When I add the product "Sauce Labs Backpack" to the cart
    Then I should see the cart badge with number "1"

  Scenario: Add multiple products to the cart
    Given I am logged in as "standard_user" with password "secret_sauce"
    When I add the product "Sauce Labs Backpack" to the cart
    And I add the product "Sauce Labs Bike Light" to the cart
    Then I should see the cart badge with number "2"

  Scenario: Remove product from the cart
    Given I am logged in as "standard_user" with password "secret_sauce"
    And I add the product "Sauce Labs Backpack" to the cart
    When I go to the cart
    And I remove the product "Sauce Labs Backpack"
    Then I should see the cart empty
