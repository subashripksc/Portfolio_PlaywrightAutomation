Feature: Verify Microsoft Host Capacity Page

@smoke
Scenario: Verify Dashboard Headers page Functionality
Given I am logged in to the application
When the user navigate to dashboardURL Header Page
Then Verify dashboard header page functionality