# ParcelTrail 📦

### Smart Parcel Management System

**Your Parcels, Always in Sight.**

ParcelTrail is a full-stack web application designed to simplify parcel management in residential communities. It enables security personnel to register incoming parcels and manage their delivery status, while residents can log in to view and track their parcels through a personalized dashboard.

**GitHub Repository:** [https://github.com/yashika2025/ParcelTrail](https://github.com/yashika2025/ParcelTrail)

## Live Demo

**Visit ParcelTrail:** https://parceltrail.vercel.app/

ParcelTrail is deployed using:
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
---

## 🚀 Features

### 👤 Resident Portal
- Secure resident registration and login.
- View parcels registered under their email address.
- Track parcel delivery status.
- View parcel registration, received and collection timestamps.
- Access a personalized resident dashboard.

### 🛡️ Security Portal
- Secure security personnel login.
- Register incoming parcels using the resident's registered email.
- View all registered parcels.
- Update parcel delivery status.
- Delete parcel records.
- View parcel registration and delivery timestamps.

### 📦 Parcel Status Tracking

ParcelTrail supports four delivery statuses:

1. Pending
2. Received
3. Ready for Collection
4. Collected

### 🔐 Security Features
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Protected API routes.
- Residents can access only their own parcel records.

---

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcrypt |
| API Communication | Axios |
| Styling | CSS |

---

## 🏗️ Project Structure

```text
ParcelTrail/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── createSecurityUser.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ResidentDashboard.jsx
│   │   │   └── SecurityDashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yashika2025/ParcelTrail.git
cd ParcelTrail
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the exact variable names expected by your backend configuration.

Start the backend server:

```bash
node server.js
```

The backend runs on port **5000**.

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

---

## 🔄 Application Workflow

1. Residents create an account using their name, email and password.
2. Security personnel log in using their security account.
3. Security personnel register incoming parcels using the resident's registered email.
4. The parcel is stored in MongoDB and associated with the resident.
5. Residents log in to view their registered parcels.
6. Security personnel update parcel statuses as delivery progresses.
7. Residents can view the latest status and relevant timestamps through their dashboard.

---

## 📅 Parcel Timestamp Tracking

ParcelTrail records important delivery events:

- **Registered At:** When the parcel is registered by security.
- **Received At:** When the parcel status changes to Received.
- **Collected At:** When the parcel status changes to Collected.

These timestamps help residents understand the progress of their deliveries.

---

## 🎯 Project Objective

The primary objective of ParcelTrail is to provide a simple, secure and organized parcel management solution for residential communities.

It aims to reduce manual parcel tracking efforts, improve communication between security personnel and residents, and provide clear visibility into parcel delivery progress.

---

## 👩‍💻 Developer

**Yashika Raj**

B.Tech – Computer Science and Engineering  
Cybersecurity and Digital Forensics

**GitHub:** [@yashika2025](https://github.com/yashika2025)

---

**ParcelTrail – Your Parcels, Always in Sight.** 📦
