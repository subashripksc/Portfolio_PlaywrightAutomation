
Feature: User Okta authentication for the Admin site login functionality

  Background:
    Given the user navigates to the login page

  @login
  Scenario: Successful login with valid credentials
    When the user enters valid email and password
    Then the user should be redirected to the Entity Search module

    
