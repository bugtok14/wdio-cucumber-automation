@api @create
Feature: Create Booking
  As a User
  I want to be able to create a new booking
  So that I can securely register it in the booking system

  Scenario: Successfully create a new booking
    Given I prepare a new booking payload
    When I send a "POST" request to create a booking
    Then the response status should be "200"
      And the response should contain a valid booking ID
