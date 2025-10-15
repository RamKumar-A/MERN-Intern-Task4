# MERN Stack – Task 4: Login Page Development

### Overview

This project implements a Login Page using the MERN stack (MongoDB, ExpressJS, ReactJS, NodeJS).
Users can log in using their email/username and password. Credentials are verified against securely stored records in MongoDB.

### Setup Instructions

#### 1. Clone Repository

git clone https://github.com/RamKumar-A/MERN-Intern-Task4
cd MERN-Intern-Task4

#### 2. Backend Setup

cd backend
npm install

#### Create a .env file in the backend folder:

PORT=8000
DB_CONN_STR=your_mongodb_connection_string

#### Start the backend server:

npm start

#### 3. Frontend Setup

cd frontend
npm install
npm start

React app should now be running at:

- http://localhost:3000

Backend runs on:

- http://localhost:8000

### Database Setup

MongoDB Collection: users

#### Example user document:

{
"username": "testuser",
"email": "test@example.com",
"password": "$2b$10$kZ7UeTYPtF2A3LrF3n4zEeWmSdrzU4EJrwYXso07MS06iFdlpuBDO"
}

#### Passwords are hashed using bcrypt before storage.

### Data Flow Description

- User enters credentials in the React login form.

- Frontend validates inputs (ensures fields are not empty).

- POST request is sent to the backend API (/auth/login).

- Backend verifies credentials by comparing the hashed password with the stored hash in MongoDB.

- Response is sent back to the frontend:

- Success → “Login successful”.

- Failure → “Invalid credentials” message displayed.

## API Details

<!-- [Postman API Documentation](https://documenter.getpostman.com/view/25676734/2sB3QMN9y1) -->

## Frontend Features

ReactJS frontend built with functional components.

### Form Validation:

- Ensures both email and password are entered.

- Highlights empty fields with error messages.

- Responsive UI using Tailwind CSS.

#### API Integration:

- Sends credentials to backend via fetch.

- Displays success/error messages based on backend response.

## Backend Features

- ExpressJS server setup with middleware:

- express.json() for parsing JSON.

- cors for cross-origin requests.

- Mongoose integration with MongoDB.

- bcrypt for password hashing and verification.

- /auth/login API endpoint for authentication.

- Returns JSON responses for success/failure states.

## Testing & Debugging

### Frontend Testing

- Verified form validation (empty fields, missing inputs).

- Checked successful/failed API responses.

- Confirmed proper message rendering.

### Backend Testing

- Tested /login endpoint using Postman.

- Checked proper response for valid and invalid credentials.

- Verified MongoDB queries and bcrypt password comparisons.

### End-to-End Testing

#### End-to-end flow confirmed:

- Form submission →

- Backend validation →

- Database authentication →

- Response handling and UI update.
