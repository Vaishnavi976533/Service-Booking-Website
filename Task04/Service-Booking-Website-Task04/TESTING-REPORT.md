# Task 04 – Testing Report

## Project Name
Service Booking Website

## 1. Objective
To test the Service Booking Website for mobile responsiveness, keyboard accessibility, booking functionality and API failure handling.

## 2. Testing Environment
- Operating System: Windows
- Browser: Google Chrome
- Code Editor: Visual Studio Code
- API: JSON Server
- Mobile Device Emulation: iPhone 16 Pro Max

## 3. Test Cases

| Test ID | Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| T11 | Mobile View | Website should fit mobile screen | Website displayed correctly | PASS |
| T12 | Keyboard Navigation | Tab and Enter keys should work | Keyboard navigation worked | PASS |
| T13 | Failed API Request | Error message should display | Error message displayed | PASS |
| T14 | Service Loading | All 24 services should display | All 24 services displayed | PASS |
| T15 | Booking Functionality | Booking should be successful | Success message displayed | PASS |

## 4. Error Handling
When the API server was stopped, the website displayed:

`Unable to load services. Please try again.`

After restarting the API, all 24 services loaded successfully.

## 5. Conclusion
The Service Booking Website was tested successfully. Mobile view, keyboard navigation, failed API request handling, service loading and booking functionality worked as expected.