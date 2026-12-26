# User CRUD API

A small REST API for creating, reading, updating and deleting users. Built with Node.js, Express and MongoDB, and tested with Postman.

## Run it

You need Node.js 22+ and MongoDB.

```bash
git clone https://github.com/anuptiwari7033/curd_with_postman.git
cd curd_with_postman
cp .env.example .env
npm install
npm run dev               # http://localhost:5000
```

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/users` | Create a user |
| GET | `/users` | List users |
| GET | `/users/:id` | Read one user |
| PUT | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |

Example body for `POST /users`:

```json
{ "name": "Asha", "email": "asha@example.com", "age": 21 }
```

All three fields are required and the email must be unique. Errors return `400` (invalid data or id), `404` (not found) or `409` (email already used).
