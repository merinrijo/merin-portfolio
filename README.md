# Merin Rijo — Personal Portfolio (MERN Stack)

A modern, clean, single-page developer portfolio built with the MERN stack
(MongoDB, Express, React, Node.js). It showcases skills, projects, education,
achievements, and a working contact form backed by a real API.

**Live demo:** YOUR_LIVE_DEMO_URL

## Features

- Responsive single-page layout: Hero, About, Skills, Projects, Education, Achievements, Contact
- Smooth-scrolling navbar with a mobile hamburger menu
- Light/dark theme toggle, persisted in `localStorage`
- Project data driven by a plain JS file (`client/src/data/projects.js`) — no repeated JSX
- Contact form with client-side validation, wired to a real Express + MongoDB API
- Subtle, professional animations (fade-in, hover, scroll reveal) that respect
  `prefers-reduced-motion`
- Semantic HTML, labeled form fields, visible focus states, and alt text throughout
- Basic SEO metadata (title, description, keywords, Open Graph tags)

## Technologies

**Frontend:** React, Vite, React Router (ready if you add more pages), Axios, plain CSS with
custom properties and media queries.

**Backend:** Node.js, Express, MongoDB, Mongoose, dotenv, cors.

## Folder Structure

```text
portfolio/
├── client/                    # React + Vite frontend
│   ├── public/
│   │   ├── favicon.svg
│   │   └── resume.pdf         # add your resume here
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   └── Icons.jsx
│   │   ├── data/               # edit these files to update site content
│   │   │   ├── personalInfo.js
│   │   │   ├── skills.js
│   │   │   ├── projects.js
│   │   │   ├── education.js
│   │   │   └── achievements.js
│   │   ├── hooks/
│   │   │   ├── useTheme.js
│   │   │   └── useReveal.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Express + MongoDB backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── contactController.js
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation

Clone the repository, then install dependencies for both the client and the server
(run each command from the directory noted).

```bash
git clone YOUR_REPOSITORY_URL
cd portfolio
```

### 1. Backend setup

```bash
cd server
npm install
```

Create a `.env` file in `server/` (copy `.env.example`):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

### 2. Frontend setup

```bash
cd client
npm install
```

Create a `.env` file in `client/` (copy `.env.example`):

```env
VITE_API_URL=http://localhost:5000
```

## MongoDB Setup

You need a MongoDB connection string in `server/.env` as `MONGO_URI`. Two easy options:

1. **MongoDB Atlas (recommended, free tier available)**
   - Create a cluster at https://www.mongodb.com/cloud/atlas
   - Create a database user and allow network access from your IP (or `0.0.0.0/0` for testing)
   - Copy the connection string, e.g.
     `mongodb+srv://<user>:<password>@cluster0.mongodb.net/portfolio`
2. **Local MongoDB**
   - Install MongoDB Community Server and run it locally
   - Use `mongodb://localhost:27017/portfolio`

## Running the Project

Run the backend and frontend in two separate terminals.

**Terminal 1 — backend** (from `server/`):

```bash
npm run dev
```

Starts the API on `http://localhost:5000` (or the `PORT` you set) using `nodemon`.

**Terminal 2 — frontend** (from `client/`):

```bash
npm run dev
```

Starts the Vite dev server on `http://localhost:5173`.

Open `http://localhost:5173` in your browser. Submitting the contact form sends a
request to the Express API, which validates and stores the message in MongoDB.

## API Reference

| Method | Endpoint       | Description                                  |
|--------|----------------|-----------------------------------------------|
| GET    | `/`            | Health check — confirms the API is running    |
| POST   | `/api/contact` | Submit a contact form message                 |
| GET    | `/api/contact` | List all submitted messages (for your own use)|

**POST `/api/contact`** expects a JSON body:

```json
{
  "name": "Jane Recruiter",
  "email": "jane@example.com",
  "subject": "Interview opportunity",
  "message": "We'd like to schedule a call."
}
```

Successful responses return `201` with a confirmation message. Validation errors return
`400` with a descriptive message; unexpected errors return `500`.

## Customizing Your Content

You almost never need to touch component JSX to update the site's content:

- **Personal details, social links, resume path:** `client/src/data/personalInfo.js`
- **Skills:** `client/src/data/skills.js`
- **Projects:** `client/src/data/projects.js`
- **Education:** `client/src/data/education.js`
- **Achievements:** `client/src/data/achievements.js`
- **Resume file:** add `resume.pdf` to `client/public/` (matches the default `resumeUrl`)

Replace every `YOUR_...` placeholder (GitHub URL, LinkedIn URL, email, phone, live demo
links) with your real information.

## Building for Production

```bash
cd client
npm run build
```

This outputs a production build to `client/dist`, which you can deploy to any static
host (Vercel, Netlify, GitHub Pages, etc.). Deploy `server/` separately to a Node
host (Render, Railway, Fly.io, etc.) and point `VITE_API_URL` at its live URL.

## Screenshots

_Add screenshots of your live site here once deployed._

- Home / Hero — `screenshots/hero.png`
- Projects — `screenshots/projects.png`
- Contact — `screenshots/contact.png`

## Future Improvements

- Add a blog or writing section
- Add project filtering by technology
- Add an admin-protected view of contact submissions
- Add automated tests (Jest/React Testing Library on the frontend, Supertest on the backend)
- Add rate limiting to the contact API to prevent spam

## License

Free to use as a starting point for your own portfolio.
