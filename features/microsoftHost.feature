Feature: Verify Microsoft Host Capacity Page

@smoke
Scenario: Verify Microsoft host capacity page Functionality
Given I am logged in to the application
When the user navigate to Microsoft Host Capacity Page
Then the user can able to select Zones dropdown
Then the user can able to select VCenter dropdown
Then the user can able to select Cluster dropdown