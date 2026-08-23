# Portfolio Website (MERN Stack)

A full-stack MERN portfolio website project.

## Project Structure

```
my-portfolio/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Preloader.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── api/
│   │   │   └── axiosInstance.js
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── App.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
└── server/
    ├── models/
    │   ├── Project.js
    │   ├── Message.js
    │   └── Admin.js
    ├── routes/
    │   ├── projectRoutes.js
    │   ├── contactRoutes.js
    │   └── authRoutes.js
    ├── controllers/
    │   ├── projectController.js
    │   ├── contactController.js
    │   └── authController.js
    ├── middleware/
    │   └── auth.js
    ├── config/
    │   └── db.js
    ├── server.js
    ├── package.json
    └── .env.example
```

## Getting Started

### Installation

From the root directory:
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install

# Install server dependencies
cd ../server && npm install
```

### Running Locally

To run both client and server concurrently from the root directory:
```bash
npm run dev
```

Or run them individually:
```bash
# Client (Vite dev server)
npm run client

# Server (Express + Nodemon)
npm run server
```
