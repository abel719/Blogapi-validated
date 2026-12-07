# Authenticated Blog API

A REST API built with Node.js, Express 5, MongoDB and Mongoose. It supports user signup/login, JWT authentication, article CRUD, and article ownership checks.

## Setup

1. Install Node.js (LTS recommended).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` and a long, random `JWT_SECRET` in `.env`.
5. Start locally:
   ```bash
   npm run dev
   ```

The server runs on `http://localhost:5000` by default.

## Endpoints

### Public authentication endpoints

- `POST /api/auth/signup`
  ```json
  { "name": "David", "email": "david@example.com", "password": "password123" }
  ```
- `POST /api/auth/login`
  ```json
  { "email": "david@example.com", "password": "password123" }
  ```

Both successful authentication endpoints return a JWT in `token`.

### Protected article endpoints

Send this header with every article request:

`Authorization: Bearer YOUR_JWT_TOKEN`

- `POST /api/articles` — create an article
  ```json
  { "title": "My first article", "content": "This is the content of my first article and it is long enough." }
  ```
- `GET /api/articles` — list articles (`?page=1&limit=10` supported)
- `GET /api/articles/:id` — get one article
- `PATCH /api/articles/:id` — update your own article
- `DELETE /api/articles/:id` — delete your own article

Every article stores `userId` as a MongoDB ObjectId reference to its owner. A user receives `403 Forbidden` when attempting to edit or delete another user's article.

## Deployment on Render

- Create a **Web Service** connected to the GitHub repository.
- Build command: `npm install`
- Start command: `npm start`
- Add environment variables in Render:
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `NODE_ENV=production` (recommended)
- Deploy and test `/` and the authentication/article endpoints.

Never commit `.env` or expose your JWT secret or MongoDB credentials.
