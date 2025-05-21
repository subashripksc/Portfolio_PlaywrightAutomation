Feature: Verify Licensing Page

@smoke
Scenario: Verify Licenses and vSphere Licensing page Functionality
Given I am logged in to the application
When the user navigate to Licensing Page
Then the user navigate to Licenses Page
Then the user navigate to vSphere Licensing Page