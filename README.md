# JobTrack – Job Application Tracker

A MERN stack application that helps users track their job applications, monitor application statuses, and manage their job search in one place.

## Features

- Add new job applications.
- View all saved applications.
- Edit application details.
- Delete applications.
- Search by company name or job title.
- Filter applications by status.
- Dashboard with application statistics.
- Form validation and error handling.
- REST API built with Express and MongoDB.
- Automated backend validation tests.

## Tech Stack

**Frontend**
- React
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Testing**
- Jest
- Supertest

## Project Structure

```text
JobTrack/
├── client/
│   └── src/
│       ├── app/
│       ├── features/
│       │   ├── applications/
│       │   └── dashboard/
│       ├── services/
│       └── index.css
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB running locally

### 1. Clone the repository

```bash
git clone https://github.com/TrishulChakra/JobTrack.git
cd JobTrack
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all applications |
| POST | `/` | Create an application |
| GET | `/:id` | Get an application by ID |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

### Application Statuses

- Applied
- Interview
- Offered
- Rejected

## Running Tests

From the `server` directory:

```bash
npm test
```

The automated tests cover required-field validation, partial updates, and invalid application statuses.

## Screenshots

### Dashboard
![JobTrack Dashboard](screenshots/dashboard.png)

### Applications List
![Applications List](screenshots/application.png)

### Add Application
![Add Application Form](screenshots/add-application.png)

## Demo Video

Watch the JobTrack application demonstration:

[▶ Watch JobTrack Demo on YouTube](https://youtu.be/RewfZJhevDo)

## CodeZero AI IDE Usage

## CodeZero AI IDE Usage

The following activities were performed using CodeZero AI IDE during development:

1. **Project Architecture:** Requested a proposed architecture for the JobTrack MERN application. CodeZero suggested separating frontend features and backend routes, controllers, services, models, middleware, validators, and tests.

2. **Frontend Structure:** Requested an analysis of the frontend client folder. CodeZero could not verify the repository tree in its accessible workspace, so it provided a suggested Vite + React structure instead. This suggestion was reviewed against the actual project.

3. **Backend Validation and Testing:** Requested a review of the backend application validation middleware and Jest/Supertest tests. CodeZero could not access the JobTrack repository files, so it did not complete the review or modify any code.

AI-generated suggestions were treated as guidance and checked during implementation. All implementation and testing results were verified independently.

## Future Improvements

- User authentication.
- Deployment to a cloud platform.
- Application reminders and notifications.
- Additional dashboard analytics.

## Author

Developed as a MERN stack practical assessment project.
