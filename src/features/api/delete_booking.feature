@api @delete
Feature: Delete Booking
  As a User
  I want to be able to delete an existing booking
  So that I can securely remove the record from the system

  Scenario: Successfully delete an existing booking
    Given I have an existing booking
      And I have a valid auth token
    When I send a "DELETE" request for that booking ID
    Then the response status should be "201"
