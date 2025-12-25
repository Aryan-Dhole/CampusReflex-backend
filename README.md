# CampusReflex Backend

Backend API for **CampusReflex** — a modern replacement for legacy college portals.

## 🚀 Tech Stack
- Node.js
- Express
- MongoDB (Mongoose)
- dotenv
- cors

## 📁 Project Structure

backend/
├── models/
│   └── User.js
├── server.js
├── .env
├── package.json


## ⚙️ Setup & Run Locally

### 1. Install dependencies
```bash
npm install
````

### 2. Environment variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 3. Run server

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

## 🔌 API Endpoints

### GET /api/me

Example response:

```json
{
  "name": "Aryan Haridas Dhole",
  "rollNo": "615",
  "pid": "675732",
  "program": "FE ELEC",
  "semester": 1
}
```

## 🧠 Notes

* Currently student-only (auth will be added later)
* API-first design (no server-side rendering)
* Built to integrate with CampusReflex frontend

---

## 🛣️ Roadmap

* Attendance APIs
* Exam APIs
* Auth & roles (student / staff)
* Deployment (Render)

```
