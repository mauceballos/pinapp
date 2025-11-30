Feature: PokeAPI Type Schema Validation

  Scenario: Validate each Pokémon type has required fields
    When I send a request to the Pokémon types endpoint
    Then each Pokémon type should contain name and url
