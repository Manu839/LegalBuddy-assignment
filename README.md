# 📄 Centralized Document Repository Management System

## 1. Project Overview

This project is a **Centralized Document Repository Management System** built for a **multi-tenant environment**.  
All documents are stored in a **single central location** and accessed by different users and modules using **Role-Based Access Control (RBAC)**.

The goal of this project is to demonstrate:
- Secure document access
- Multi-tenant data isolation
- Clean RBAC implementation
- Future-ready document version management

### Tech Stack

**Frontend**
- React.js (Vite)
- Tailwind CSS
- JWT Authentication

**Backend**
- Node.js
- Express.js
- JWT
- RBAC Middleware

**Database**
- MongoDB
- Mongoose

---

## 2. Problem Statement

Design a system where:
- Documents are stored centrally
- Multiple modules can reuse documents
- Access is controlled using RBAC
- The system supports multiple tenants
- The design is flexible enough to support document versioning
- The solution is demonstrated with a small, clean codebase

---

## 3. My Approach

### Central Storage
Documents are stored once and treated as **templates**, not runtime data.

### Multi-Tenant Isolation
Each document and user belongs to a tenant.
All API queries are filtered using `tenantId`.

### RBAC (Role-Based Access Control)
Roles supported:
- ADMIN
- EDITOR
- VIEWER

Permissions are enforced in backend middleware and reflected in frontend UI.

### Configuration vs Execution
- Document configuration is stored
- Inputs are provided at runtime
- Stored documents are never modified during execution

### Version-Ready Design
Documents are immutable.
Future versions can be created as new records without changing existing logic.

---

## 4. Core Concepts

### Multi-Tenancy
Each record contains `tenantId`.
Cross-tenant access is not possible.

### RBAC

| Role | Permissions |
|-----|-------------|
| ADMIN | Create, edit, delete documents |
| EDITOR | Create and edit documents |
| VIEWER | View and execute documents |

### Central Repository
- Single source of truth
- No duplication
- Consistent access control

### Versioning (Design Ready)
- New versions stored as new records
- Old versions preserved
- Easy rollback and audit

---

## 5. High-Level Architecture

User  
 ↓ (JWT)  
Frontend (React)  
 ↓  
Backend (Node + Express)  
 ↓  
MongoDB (Central Repository)

---

## 6. Data Models

### User Model
```js
{
  _id,
  tenantId,
  email,
  password,
  role
}
```

### Document (Formula) Model
```js
{
  _id,
  tenantId,
  name,
  operation,
  targetType,
  targetVariableId,
  version,
  parentDocumentId,
  isLatest,
  createdAt
}
```

### Variable Model
```js
{
  _id,
  tenantId,
  name,
  value
}
```

---

## 7. Screenshots

### Login Screen
![Login](./screenshots/login.png)

### Admin Access
![Admin Dashboard](./screenshots/admin1.png)
![Admin Dashboard](./screenshots/admin2.png)

### Editor Access
![Editor Dashboard](./screenshots/editor1.png)
![Editor Dashboard](./screenshots/editor2.png)

### Viewer Access
![Viewer Dashboard](./screenshots/viewer.png)

---

## 8. Why This Design Works Well

Traditional systems duplicate documents and hardcode permissions.

This system:
- Uses centralized storage
- Enforces RBAC securely
- Supports multi-tenancy
- Is scalable and maintainable
- Is ready for document versioning

---

## 9. Future Enhancements

- Document approval workflows
- Version comparison
- Audit logs
- External storage (AWS S3 / GCP)
- Advanced permission rules

---

## 10. Conclusion

This project demonstrates a clean and scalable approach to building a centralized document repository system with:
- Strong RBAC
- Multi-tenant isolation
- Central storage
- Version-ready design

---

## 🔧 11. How to Run This Project Locally

### Prerequisites
- **Node.js** (v18 or above)
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

---

### Step 1: Clone the Repository
```bash
git clone <your-github-repo-url>
cd <repo-name>
```

### Step 2: Backend Setup
```bash
cd backend
npm install
```

### Create a .env file inside the backend directory:
```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/document_repo
JWT_SECRET=your_jwt_secret_key
```

### Start the backend server:
```bash
npm run dev
```

### Backend will run at: http://localhost:5000

### Step 3: Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Frontend will run at: http://localhost:5173

### 👥 11️⃣ Demo Users (MongoDB Seed Data)
- Demo Tenant
- Tenant Name: TechBuddy
- Demo Accounts
- Role	Email	Password
- ADMIN	admin@techbuddy.com 123456
- EDITOR	editor@techbuddy.com 123456
- VIEWER	viewer@techbuddy.com 123456

### 🌱 12️⃣ Environment Variables Summary
- Variable	Description
- PORT	Backend server port
- MONGO_URI	MongoDB connection string
- JWT_SECRET	JWT signing secret

## Author
Developed as part of a technical evaluation assignment.
