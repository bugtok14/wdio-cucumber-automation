@api @negative
Feature: Delete Booking (Negative Case)
  As a User
  I want to ensure deleting a booking requires authentication
  So that I can securely protect records from unauthorized access

  Scenario: Attempt to delete a booking without an auth token
    Given I have an existing booking
    When I send a "DELETE" request for that booking ID without a token
    Then the response status should be "403"
      And the response body should contain "Forbidden"
