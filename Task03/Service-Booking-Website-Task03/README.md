
# Service Booking Website 

## Project Overview
This project is a responsive Service Booking Website integrated with a local Mock REST API.

Users can view available services, select a service, enter booking details, and submit bookings. The application displays loading, success, and error messages.

## Technologies Used
- HTML
- CSS
- JavaScript
- JSON
- Node.js
- npm
- JSON Server

## Project Features
- Fetches service details from the Mock API.
- Displays service name, ID, duration, price, and available slot.
- Provides a booking form.
- Allows users to select a service and available slot.
- Validates customer name and 10-digit phone number.
- Validates booking date and service selection.
- Sends booking details to the Mock Booking API.
- Stores booking records in db.json.
- Displays loading messages while API requests are processing.
- Displays success and error messages.
- Handles API errors when the server is unavailable.

## Mock API Endpoints

### GET Services
URL: http://localhost:3000/services

Method: GET

Purpose: Fetches all available service records.

### POST Bookings
URL: http://localhost:3000/bookings

Method: POST

Purpose: Submits and stores booking details.

## Input Data
- Original practice data: data/practice-data.csv
- JSON input: data/mock-input.json
- Working copy: data/practice-data-working.csv
- Mock API database: data/db.json

All supplied service records are synthetic practice data.

## Folder Structure
- index.html – Main webpage and booking form
- style.css – Website styling
- script.js – API integration and form validation
- data/practice-data.csv – Original practice input
- data/practice-data-working.csv – Working copy
- data/mock-input.json – JSON input records
- data/data-dictionary.csv – Field descriptions
- data/db.json – Mock API database
- validation/ – Validation test records
- screenshots/ – Test evidence
- package.json – Project dependencies and API script
- README.md – Project documentation

## How to Run

1. Open the project folder in Visual Studio Code.
2. Open the terminal.
3. Install dependencies:

   npm install

4. Start the Mock API:

   npm run api

5. Keep the API terminal running.
6. Open index.html using Live Server.
7. View the website in a browser.
8. Select a service and submit a booking.

## Validation Test Cases

| Test Case | Expected Result | Observed Result |
|---|---|---|
| T07 - Valid booking | Booking saved through API | Booking records appeared in /bookings |
| T08 - Empty name | Please enter your name. | Validation message displayed |
| T09 - Invalid phone | Valid 10-digit phone error | Validation message displayed |
| T10 - API unavailable | Unable to load services message | Error message displayed |

## Assumptions
- All service records are synthetic practice data.
- Service duration must be greater than zero.
- Service price must be zero or greater.
- Phone number must contain exactly 10 digits.
- Booking date must be today or a future date.
- JSON Server is used as a local Mock REST API.
- API runs on localhost port 3000.

## Limitations
- This is a local demonstration project.
- JSON Server is not a production backend.
- No real payment or actual service booking is performed.
- Phone number validation checks only the input format.
- No authentication or authorization is implemented.

## Evidence
Screenshots of API integration and validation tests are saved in the screenshots folder.

## Data Source
The project uses the supplied practice-data.csv and mock-input.json files.
