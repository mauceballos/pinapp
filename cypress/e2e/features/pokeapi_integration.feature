Feature: PokeAPI Integration - Pokemon Search

  Scenario: Search should return results
    Given I search the PokeAPI for "pikachu"
    Then the status code should be 200
    And at least one result should be returned
