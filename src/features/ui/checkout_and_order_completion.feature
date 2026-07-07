@ui
Feature: Checkout and Order Completion (End-to-End)
  As a Customer
  I want to be able to checkout with the items in my cart
  So that I can complete my purchase successfully

  @e2e @smoke
  Scenario: Standard user can complete a purchase lifecycle successfully
    Given I open the url "https://www.saucedemo.com"
    When I login with username "standard_user" and password "secret_sauce"
      And I click on the element "main.screen.container.homepage.buttons.add_item_buttons"
      And I click on the element "main.screen.container.homepage.buttons.cart_icon"
      And I click on the element "main.screen.container.cart_page.buttons.checkout_button"
      And I set "John" to the inputfield "main.screen.container.checkout_page.textbox.firstname"
      And I set "Doe" to the inputfield "main.screen.container.checkout_page.textbox.lastname"
      And I set "12345" to the inputfield "main.screen.container.checkout_page.textbox.postalcode"
      And I click on the element "main.screen.container.checkout_page.buttons.continue_button"
      And I click on the element "main.screen.container.checkout_page.buttons.finish_button"
    Then I expect that element "main.screen.container.checkout_page.text.thank_you_message" does exist

  @negative
  Scenario: Checkout fails when required personal information is missing
    Given I open the url "https://www.saucedemo.com"
    When I login with username "standard_user" and password "secret_sauce"
      And I click on the element "main.screen.container.homepage.buttons.add_item_buttons"
      And I click on the element "main.screen.container.homepage.buttons.cart_icon"
      And I click on the element "main.screen.container.cart_page.buttons.checkout_button"
      And I click on the element "main.screen.container.checkout_page.buttons.continue_button"
    Then I expect that element "main.screen.container.checkout_page.text.error_message" does exist
      And I expect that element "main.screen.container.checkout_page.text.error_message" contains the text "Error: First Name is required"
