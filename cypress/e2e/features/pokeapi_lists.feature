Feature: PokeAPI Types and Regions API

  Scenario: Verify Pokémon types exist
    When I send a request to the Pokémon types endpoint
    Then I should see a non-empty list of Pokémon types

  Scenario: Verify Pokémon regions exist
    When I send a request to the Pokémon regions endpoint
    Then I should see a non-empty list of Pokémon regions
