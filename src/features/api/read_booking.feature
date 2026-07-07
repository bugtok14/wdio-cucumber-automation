@api @read
Feature: Read Booking
  As a User
  I want to be able to retrieve a booking
  So that I can view its details from the system

  Scenario: Successfully retrieve an existing booking
    Given I have an existing booking
    When I send a "GET" request for that booking ID
    Then the response status should be "200"
      And the booking details should match the created data
