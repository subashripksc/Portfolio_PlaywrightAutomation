Feature: Verify Portfolio Administrator Page
 
@smoke
Scenario: Verify Add new Administrator and Edit Administrator page Functionality
Given I am logged in to the application
When Navigate to Portfolio Administrator Page 
Then Verify Add New Administrator page functionality
Then Verify Edit Administrator page functionality
