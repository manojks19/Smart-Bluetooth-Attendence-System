# Smart Bluetooth Attendance System

A secure, web-based **Bluetooth-assisted attendance management system** built using the MERN stack.  
The system focuses on **preventing proxy attendance** through time-bound sessions, device binding, and audit logging, while remaining realistic within browser security constraints.

---

## 🚀 Problem Statement

Traditional attendance systems suffer from:
- Proxy attendance
- Manual manipulation
- Lack of auditability
- No security enforcement

Fully automatic Bluetooth attendance is **not feasible in web browsers** due to privacy and security restrictions.  
This project solves the problem by designing a **secure, Bluetooth-assisted, session-based attendance system** that works reliably on the web.

---

## 💡 Solution Overview

The system uses **Bluetooth as a proximity verification layer**, combined with:
- Time-bound attendance sessions
- Role-based access control
- Device fingerprinting
- Backend validation
- Audit logging

Instead of blind automation, the focus is on **security, correctness, and scalability**.

---

## 🧠 How the System Works

### 👩‍🏫 Teacher Flow
1. Teacher logs in
2. Starts an attendance session
3. System generates a unique **session code**
4. Session remains active for a limited time (e.g., 10 minutes)

### 🧑‍🎓 Student Flow (Web-based)
1. Student logs in
2. Initiates **Bluetooth scan** (Web Bluetooth API)
3. Confirms proximity to the classroom device
4. Enters the session code displayed by the teacher
5. Marks attendance

### 🧠 Backend Enforcement
- Validates active session window
- Ensures one device → one attendance
- Prevents proxy attendance
- Logs all critical actions
- Generates PDF attendance reports

---

## 🔐 Key Security Features

- **JWT Authentication**
- **Role-Based Access Control (Teacher / Student)**
- **Time-Bound Attendance Sessions**
- **Device Fingerprinting**
- **Anti-Proxy Detection**
- **Audit Logs for Critical Actions**
- **Backend-Only Validation (No trust on frontend)**

---

## 📊 Analytics & Reporting

- Session statistics
- Attendance percentage per student
- Proxy attempt tracking
- At-risk student identification
- Downloadable PDF attendance register

---

## 🧰 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- Web Bluetooth API (assisted scan)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Security & Utilities
- Role-Based Access Control (RBAC)
- Audit Logging
- PDF Generation (pdfkit)

---

## 🔵 Bluetooth Design Explanation (Important)

This project is **Bluetooth-assisted**, not fully automatic.

### Why not fully automatic on web?
Web browsers restrict:
- Background Bluetooth scanning
- Silent device access
- Continuous proximity tracking

These are **intentional security limitations**.

### What Bluetooth does here:
- Verifies **physical proximity**
- Ensures the student is near the classroom
- Acts as a validation layer, not an automation trigger

---

## 🔧 Hardware Integration (ESP32 – Future Scope)

The backend is **already designed** to support hardware-based Bluetooth attendance.

### How ESP32 fits in:
- ESP32 acts as a **fixed classroom BLE beacon**
- Continuously broadcasts a known classroom ID
- Students scan and confirm proximity via web app

### Cost (India):
- ESP32 BLE board: ₹300–₹500 per classroom

### What does NOT change:
- Backend logic
- Attendance rules
- Security checks
- Analytics
- Audit logs

Only the **Bluetooth scanning source** changes.

---

## 🧩 Why Session Code is Required

Bluetooth confirms **where** the student is.  
Session code confirms **which class and time window**.

Both together ensure:
- Correct attendance
- No accidental or malicious marking

---

## 🧪 Tested Scenarios

- Student attempts attendance outside session → ❌ blocked
- Same device used by different students → ❌ blocked
- Student tries teacher-only routes → ❌ blocked
- Proxy attendance attempt → ❌ logged + blocked
- Token removed → ❌ redirected to login

---

## 🛠 How to Run the Project

### Backend
```bash
cd backend
npm install
npm start
