# Task 04 – Testing and Deployment

## Project Name
Service Booking Website

## 1. Project Description
This project is a Service Booking Website developed using HTML, CSS and JavaScript. It allows users to view available services and book a service through a booking form.

## 2. Tools and Technologies Used
- HTML
- CSS
- JavaScript
- JSON Server
- Visual Studio Code
- Google Chrome
- Chrome Developer Tools

## 3. Setup Instructions
1. Open the project folder in Visual Studio Code.
2. Open the terminal.
3. Run `npm install`.
4. Start the API using `npm run api`.
5. Open `index.html` using Live Server.
6. The API runs at `http://localhost:3000`.

## 4. Testing Performed

### Mobile View Testing
- Tested the website using Chrome Developer Tools.
- Selected iPhone 16 Pro Max.
- Checked the website layout on a mobile screen.

### Keyboard Testing
- Tested navigation using the Tab key.
- Checked focus on Book Now buttons and booking form fields.
- Tested the Enter key on the Book Now button.

### Failed Request Testing
- Stopped the JSON Server API.
- Refreshed the website.
- Verified that the error message was displayed.

## 5. Test Results
- Mobile View: PASS
- Keyboard Navigation: PASS
- Enter Key: PASS
- Failed API Request: PASS

## 6. Screenshots
Screenshots are available in the `screenshots` folder.

- T11-mobile-view.png
- T12-keyboard-navigation.png
- T13-failed-request.png

## 7. Assumptions
- The project runs locally.
- JSON Server is used as a mock API.
- Sample service data is used for testing.

## 8. Limitations
- No real payment gateway is integrated.
- No user authentication is implemented.
- The API is a local mock API.

## 9. Conclusion
The Service Booking Website was tested for mobile responsiveness, keyboard navigation and failed API requests. The website displayed the expected error message when the API was unavailable.