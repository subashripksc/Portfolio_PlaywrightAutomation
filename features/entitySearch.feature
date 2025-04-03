Feature: Add a new client in the Entity Search module 

  @regression
  Scenario: User adds a new client successfully 
    Given the user navigates to the Entity Search module 
    When they click the plus icon 
    Then they should be navigated to the Add Client page 
    When they enter the client details 
    And submit the form 
    Then the new client should be added successfully
