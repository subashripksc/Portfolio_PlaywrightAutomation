Feature: Verify Distribution List Page
 
@smoke
Scenario: Verify Distribution list page Functionality
Given I am logged in to the application
When Navigate to Distribution List Page
Then Verify that the user can able to create new Filter
Then Verify that the user can able to select ACF Support type
Then Verify that the user can able to select Client type
Then Verify that the user can able to select Zone location
Then Verify that the user can able to select Managed Service
Then Verify that the user can able to select Support package
Then Verify that the user can able to select VDC TypeS