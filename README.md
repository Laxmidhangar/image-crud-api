# 🖼️ Image CRUD API

A simple full-stack Image CRUD application where images can be added, viewed, updated, and deleted using REST APIs.

The project uses **Node.js, Express.js, MongoDB, Mongoose, HTML, CSS, and JavaScript**.

## 🚀 Features

- 📥 Add a new image
- 👀 View all images
- ✏️ Update image title and URL
- 🗑️ Delete images
- 🔄 REST API integration
- 💾 MongoDB database
- 🎨 Simple responsive UI
- ⚡ Dynamic frontend using Fetch API

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Tools
- VS Code
- MongoDB Compass
- Postman
- Git & GitHub

## 📁 Project Structure

```text
Image-API/
│
├── backend/
│   ├── data/
│   │   └── images.json
│   │
│   ├── models/
│   │   └── Image.js
│   │
│   ├── routes/
│   │   └── imageRoutes.js
│   │
│   ├── .env
│   ├── insertData.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js