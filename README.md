# ParcelTrail – Smart Parcel Management System

**A MERN Stack Application for Smart and Efficient Parcel Management**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://parceltrail.vercel.app/)
[![Frontend](https://img.shields.io/badge/Frontend-React-blue?logo=react)](https://parceltrail.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-Node.js-green?logo=nodedotjs)](https://parceltrail-backend.onrender.com/)

## 1. Project Overview

ParcelTrail is a web-based parcel management system designed to simplify the process of handling incoming parcels in residential communities, apartments, and societies.

In traditional residential communities, managing incoming parcels and keeping residents informed about their parcel status can be difficult when records are maintained manually.

ParcelTrail provides a centralized platform where security personnel can register incoming parcels, manage parcel records, and update delivery statuses, while residents can log in to view and track their own parcels.

The application uses role-based authentication to provide separate functionality for security personnel and residents.

**Live Application:** https://parceltrail.vercel.app/

**GitHub Repository:** https://github.com/yashika2025/ParcelTrail

## 2. Problem Statement

Manual parcel management in residential communities can lead to:

- Difficulty maintaining accurate parcel records.
- Time-consuming parcel tracking.
- Lack of centralized information.
- Difficulty identifying parcel collection status.
- Limited visibility for residents regarding their incoming parcels.

ParcelTrail addresses these challenges through a centralized digital parcel management platform.

## 3. Features and Functionality

### Authentication and Authorization
- Resident and security personnel registration.
- Secure login and logout functionality.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Protected routes for authenticated users.

### Security Dashboard
- Register incoming parcels.
- View all registered parcels.
- View parcel information.
- Update parcel delivery status.
- Delete parcel records.
- Manage parcel records through a centralized dashboard.

### Resident Dashboard
- View parcels associated with the logged-in resident.
- Track parcel delivery status.
- Access parcel information through a personalized dashboard.

### Parcel Management
- Store parcel details in MongoDB.
- Maintain parcel creation and update timestamps.
- Support different parcel delivery statuses:
  - Pending
  - Received
  - Ready for Collection
  - Collected

### Validation and Error Handling
- Input validation during registration and login.
- Authentication middleware for protected APIs.
- Role-based API authorization.
- Error handling for invalid requests and database operations.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Express.js | Backend web framework |
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Mongoose | MongoDB object data modelling |
| JWT | Authentication and authorization |
| bcrypt | Password hashing |
| Axios | Frontend API communication |
| React Router | Client-side navigation |
| CSS | Styling and responsive UI |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 5. Application Architecture

ParcelTrail follows a client-server architecture using the MERN stack.

### Architecture Diagram

```mermaid
flowchart TD
    A[Users]

    A --> B[React Frontend]

    B --> C{User Role}

    C --> D[Security Dashboard]
    C --> E[Resident Dashboard]

    D --> F[Axios API Requests]
    E --> F

    F --> G[Express REST API]

    G --> H[JWT Authentication Middleware]

    H --> I[Role-Based Authorization]

    I --> J[Parcel Routes]
    I --> K[Authentication Routes]

    J --> L[Mongoose Models]
    K --> L

    L --> M[(MongoDB Atlas)]

    N[Render Backend] --- G
    O[Vercel Frontend] --- B
```

### Architecture Layers

**1. Presentation Layer – React.js**

Provides the user interface for residents and security personnel, including authentication pages and role-specific dashboards.

**2. API Communication Layer – Axios**

Handles communication between the React frontend and Express backend APIs. JWT tokens are attached to authenticated requests through an Axios interceptor.

**3. Backend Layer – Node.js and Express.js**

Processes API requests, validates input, handles authentication, enforces role-based permissions, and manages parcel operations.

**4. Database Layer – MongoDB Atlas**

Stores user accounts and parcel information using MongoDB collections and Mongoose models.

### Authentication Workflow

1. A user registers or logs in through the React frontend.
2. The backend validates the submitted credentials.
3. Passwords are securely hashed using bcrypt during registration.
4. After successful login, the backend generates a JWT.
5. The frontend stores the authentication token.
6. Axios attaches the token to subsequent protected API requests.
7. Authentication middleware verifies the token.
8. Role-based authorization controls access to resident and security functionality.

## 6. Project Structure

```text
ParcelTrail/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── Authentication middleware
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Parcel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── parcelRoutes.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── SecurityDashboard.jsx
│   │   │   └── ResidentDashboard.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .env.production
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 7. Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/yashika2025/ParcelTrail.git
cd ParcelTrail
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the backend:

```bash
npm start
```

The backend will run at:

```text
http://localhost:5000
```

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## 8. API Overview

The backend exposes REST APIs for authentication and parcel management.

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Parcel APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/parcels` | Create a parcel |
| GET | `/api/parcels` | Retrieve accessible parcel records |
| GET | `/api/parcels/:id` | Retrieve a specific parcel |
| PUT/PATCH | `/api/parcels/:id` | Update parcel information |
| DELETE | `/api/parcels/:id` | Delete a parcel |

Protected endpoints require a valid JWT in the Authorization header:

```http
Authorization: Bearer <your_token>
```

Access to parcel records is controlled by authentication and user roles.

## 9. Deployment

ParcelTrail is deployed using separate hosting services for its frontend and backend.

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://parceltrail.vercel.app/ |
| Backend | Render | https://parceltrail-backend.onrender.com/ |
| Database | MongoDB Atlas | Cloud-hosted database |

The production frontend communicates with the deployed backend using the `VITE_API_URL` environment variable.

Production environment variable:

```env
VITE_API_URL=https://parceltrail-backend.onrender.com/api
```

Sensitive configuration values, including database credentials and JWT secrets, are maintained as environment variables and are not committed to the public repository.

## Demo Access

Evaluators can explore ParcelTrail using the following role-based access options.

### Security Account

A pre-configured security account is available for accessing the Security Dashboard.

- **Email:** [security@parceltrail.com]
- **Password:** [Security@123]
- **Access:** Register incoming parcels, view parcel records, update parcel statuses, and manage parcel information.

### Resident Account

Residents can create their own accounts through the **Register** page on the application.

After successful registration and login, they can access the Resident Dashboard to view and track their associated parcels.

**Live Application:** https://parceltrail.vercel.app/

## 10. Testing and Debugging

The following major application workflows are part of the testing and validation process:

- User registration and login.
- Password hashing and JWT generation.
- Authentication of protected API requests.
- Role-based access restrictions.
- Parcel creation and retrieval.
- Parcel updates and status changes.
- Parcel deletion.
- Database connectivity and API error handling.
- Frontend and backend integration.

API responses and database operations can be verified using API testing tools and the application's dashboards.

**Known limitations:**

- No automated courier tracking integration.
- No OTP-based verification.
- No automated parcel notifications.
- Parcel status updates depend on security personnel.

## 11. AI Development Experience – Code0

**AI Development Tool:** Code0 VS Code Extension

Code0 was used as an AI-assisted development tool during the development of ParcelTrail.

The tool supported development activities such as understanding the existing codebase, working with application components, backend API development, debugging, and code improvement.

AI-assisted suggestions were reviewed and independently verified before being incorporated into the application.

### Code0 Development Activities

Document the following five activities based on your actual use of Code0:

| No. | Development Activity | How Code0 Helped | Independent Verification and Outcome |
|---|---|---|---|
| 1 | Project Understanding | [Describe how Code0 helped you understand the project structure and existing implementation.] | [Describe what you checked yourself.] |
| 2 | React Component Development | [Describe the component or frontend functionality you worked on using Code0.] | [Explain how you tested the component.] |
| 3 | Backend API Development | [Describe the API or backend functionality assisted by Code0.] | [Explain how you verified the API response.] |
| 4 | Database Integration | [Describe the MongoDB or Mongoose-related assistance.] | [Explain how you verified database operations.] |
| 5 | Debugging and Refactoring | [Describe an actual bug or code improvement assisted by Code0.] | [Explain how you confirmed the issue was resolved.] |

*Note: The activities above are documentation categories. Replace the bracketed descriptions with actual Code0 prompts, assistance received, independent checks, and outcomes.*

## 12. Screenshots and Demonstration

The following screenshots can be included to demonstrate the application's functionality:

- Landing Page
- <img width="1915" height="975" alt="image" src="https://github.com/user-attachments/assets/44b13c1e-55a1-483e-8fd1-a434ba48dc67" />

- User Registration Page
- <img width="1128" height="882" alt="image" src="https://github.com/user-attachments/assets/d5e36274-42e8-41c2-ad2b-4cd340589387" />

- Login Page
- <img width="1136" height="870" alt="image" src="https://github.com/user-attachments/assets/3e2c10e1-9bac-491e-b12a-18c50ce53cdf" />

- Security Dashboard
- <img width="1147" height="876" alt="image" src="https://github.com/user-attachments/assets/d0d02582-ce4d-4af2-a2fd-edd6874476aa" />

- Parcel Registration Form
- <img width="1186" height="478" alt="image" src="https://github.com/user-attachments/assets/ee0eefab-18e6-4127-a68e-c91132e448c2" />

- Resident Dashboard
- <img width="1128" height="861" alt="image" src="https://github.com/user-attachments/assets/d9bae3a5-46e2-4b2d-bb04-522b8543cd99" />

- Parcel Status Management
- <img width="1225" height="883" alt="image" src="https://github.com/user-attachments/assets/c97b12c4-803a-4776-b898-69fc1f3044a3" />


**Live Application:** https://parceltrail.vercel.app/

**GitHub Repository:** https://github.com/yashika2025/ParcelTrail

## 13. Future Enhancements

- Email notifications for parcel status updates.
- QR-based parcel identification.
- Automated courier service integration.
- Advanced parcel activity history.
- Improved reporting and analytics.

## 14. Conclusion

ParcelTrail demonstrates the development of a full-stack parcel management application using the MERN stack.

It combines React-based user interfaces, RESTful APIs, JWT authentication, role-based authorization, and MongoDB data management to provide a centralized parcel tracking solution for residential communities.

The project demonstrates practical application development, backend and frontend integration, database operations, authentication, debugging, and deployment.

---

**Developed as a MERN Stack Full-Stack Development Project**

**GitHub:** https://github.com/yashika2025/ParcelTrail

**Live Demo:** https://parceltrail.vercel.app/
