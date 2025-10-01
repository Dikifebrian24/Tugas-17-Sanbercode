Feature: Login Feature
  As a user
  I want to login into OrangeHRM
  So that I can access the system depending on my credentials

  Scenario: Login dengan username dan password yang benar
    Given I visit the login page
    When I submit the username "Admin"
    And I submit the password "admin123"
    And I click the login button
    Then I should see the dashboard

  Scenario: Login hanya dengan username
  Given I visit the login page
  When I submit the username "Admin"
  And I click the login button
  Then I should see required field messages

 Scenario: Login hanya dengan password
  Given I visit the login page
  When I submit the password "admin123"
  And I click the login button
  Then I should see required field messages

  Scenario: Login dengan username dan password yang salah
  Given I visit the login page
  When I submit the username "salahUser"
  And I submit the password "salahPass"
  And I click the login button
  Then I should see an error message

  Scenario: Login tanpa username dan password
  Given I visit the login page
  And I click the login button
  Then I should see required field messages
