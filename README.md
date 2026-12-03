# Music Hub - Gig Guide API

REST API for the Music Hub gig guide: venues, performers and concerts.
Node.js, Express and MongoDB, with JWT login on every data route.

## Run it

1. Copy `.env.example` to `.env` and put in a long random `JWT_SECRET`.
2. `npm install`
3. `npm run seed` loads the sample venues, performers and concerts
   (`npm run seed -- --users` also empties the users collection).
4. `npm start` and the API is on `http://localhost:8080/music-api`.

## Routes

| Method | Path | What it does |
|---|---|---|
| POST | /users/signup | create a user |
| POST | /users/login | get a JWT |
| GET | /venues, /performers, /concerts | list all |
| GET | /venues/:id, /performers/:id, /concerts/:id | get one |
| PUT | /venues/:id, /concerts/:id | update one |
| DELETE | /performers/:id, /concerts/:id | delete one |

The API design is in `design/gig-guide.raml` and the Postman tests are in `postman/`.
