# Service Booking Website – Task 02

## Project Overview
This project is a responsive Service Booking Website with a booking form. It allows users to select a service, enter booking details, and receive validation messages.

## Technologies Used
- HTML
- CSS
- JavaScript
- CSV

## Project Features
- Displays service details from `practice-data.csv`.
- Shows service name, ID, duration, price, and available slot.
- Provides a booking form.
- Allows users to select a service and available slot.
- Validates customer name and 10-digit phone number.
- Validates booking date and service selection.
- Displays actionable error messages.
- Displays a booking success message for valid input.

## Input Data
The project uses the provided `data/practice-data.csv` file.

The supplied practice data is used for demonstration and testing only.

## Folder Structure
- `index.html` – Main webpage and booking form
- `style.css` – Website styling
- `script.js` – Service loading and form validation
- `data/` – CSV and JSON input files
- `validation/` – Validation template
- `screenshots/` – Test evidence
- `README.md` – Project documentation

## How to Run
1. Open the project folder in Visual Studio Code.
2. Open the project using Live Server.
3. View the website in a browser.
4. Select a service and fill in the booking form.
5. Click Submit Booking to test the form.

## Validation Test Cases

| Test Case | Expected Result | Observed Result |
|---|---|---|
| Valid booking | Booking success message | Booking successful! Service: Sample B |
| Empty name | Please enter your name. | Same error message displayed |
| Invalid phone (5 digits) | Valid 10-digit phone error | Same error message displayed |
| Valid phone and booking details | Booking success message | Booking successful! Service: Sample C |

## Assumptions
- All service records are practice data.
- Service duration must be greater than zero.
- Service price must be zero or greater.
- Phone number must contain exactly 10 digits.
- Booking date must be today or a future date.
- This project is a demonstration only.

## Limitations
- No backend database is connected.
- Booking details are not permanently stored.
- No real booking or payment is performed.
- Phone number validation is only a basic format check.

## Evidence
Screenshots of the validation tests are saved in the `screenshots/` folder.

## Data Source
The project uses the supplied `practice-data.csv` file.
