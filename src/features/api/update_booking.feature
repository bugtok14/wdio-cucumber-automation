@api @update
Feature: Update Booking
  As a User
  I want to be able to update an existing booking
  So that I can securely modify the booking details

  Scenario: Successfully update an existing booking
    Given I have an existing booking
    And I have a valid auth token
    When I send a "PUT" request to update the booking dates
    Then the response status should be "200"
      And the updated dates should be reflected in the response
