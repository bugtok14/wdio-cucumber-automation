@ui
Feature: Authentication and Login
  As a User
  I want to be able to authenticate into the system
  So that I can securely access the shopping platform

  @smoke
  Scenario: Standard user can log in successfully
    Given I open the url "https://www.saucedemo.com"
    When I login with username "standard_user" and password "secret_sauce"
    Then I expect that element "main.screen.container.homepage" does exist

  @negative
  Scenario: Locked out user cannot log in and sees an error message
    Given I open the url "https://www.saucedemo.com"
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I expect that element "login.screen.container.text.error_message" does exist
      And I expect that element "login.screen.container.text.error_message" contains the text "Epic sadface: Sorry, this user has been locked out."
