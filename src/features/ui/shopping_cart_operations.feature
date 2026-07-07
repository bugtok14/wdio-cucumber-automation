@ui
Feature: Shopping Cart Operations
  As a Customer
  I want to be able to add products to my shopping cart
  So that I can purchase them later

  @smoke
  Scenario: User can successfully add an item to the cart
    Given I open the url "https://www.saucedemo.com"
    When I login with username "standard_user" and password "secret_sauce"
      And I click on the element "main.screen.container.homepage.buttons.add_item_buttons"
    Then I expect that element "main.screen.container.homepage.text.cart_badge" does exist
      And I expect that element "main.screen.container.homepage.text.cart_badge" contains the text "1"
