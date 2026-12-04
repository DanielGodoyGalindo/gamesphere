# GameSphere

Project to learn how to create an app for tracking your games, using Next.js + Prisma + PostgereSQL + React
## Development notes
* Run Next.js (bash)
``` 
npm run dev
```

* Run PostgreSQL (powershell)

Start
```
C:\PostgreSQL\pgsql\bin\pg_ctl.exe -D C:\PostgreSQL\data -l C:\PostgreSQL\postgres.log start
```

Execute
```
C:\PostgreSQL\pgsql\bin\psql.exe -U postgres -d gamesphere
```


* Prisma
1) Create model
2) Create migration and DB table for model (with name exampleModel)
3) Regenerate Prisma Client
4) Check in Prisma Studio
```
1) Add model in prisma\schema.prisma
2) (bash) npx prisma migrate dev --name create_exampleModel
3) (bash) npx prisma generate
4) (bash) npx prisma studio
```

* Authentication / access testing
```
testuser1 --> auth
testuser2 --> properties and access
```

* Testing / Postman
```
GET http://localhost:3000/api/auth/csrf --> csrfToken
POST http://localhost:3000/api/auth/callback/credentials --> body x-www-form-urlenconded --> email, password, csrfToken
GET http://localhost:3000/api/auth/session --> user auth info
```

## TO-DO

### Database

- [x] PostgreSQL configured
- [x] `gamesphere` database created
- [x] Prisma configured
- [x] `User` model
- [x] Initial migration
- [x] Prisma Client generated

### Endpoints — Users

- [x] POST    `/api/users`
- [x] GET     `/api/users`
- [x] GET     `/api/users/:id`
- [x] PATCH   `/api/users/:id`
- [x] DELETE  `/api/users/:id`

### Endpoints — Games

- [x] POST    `/api/games`
- [x] GET     `/api/games`
- [x] GET     `/api/games/:id`
- [x] PATCH   `/api/games/:id`
- [x] DELETE  `/api/games/:id`

### Endpoints — Library

- [x] POST    `/api/library`
- [x] GET     `/api/users/:id/library`
- [x] GET     `/api/library/:id`
- [x] PATCH   `/api/library/:id`
- [x] DELETE  `/api/library/:id`

### Endpoints — Reviews

- [x] POST    `/api/reviews`
- [x] GET     `/api/games/:id/reviews`
- [x] GET     `/api/reviews/:id`
- [x] PATCH   `/api/reviews/:id`
- [x] DELETE  `/api/reviews/:id`

### Validation

- [x] Validate request data
- [x] Validate `username`
- [x] Validate `email`
- [x] Validate IDs
- [x] Validate required fields
- [x] Handle unique constraint errors
- [x] Add Zod
  - [x] User Schema
  - [x] Game Schema
  - [x] Library Schema
  - [x] Review Schema

### Authentication

- [x] Configure Auth.js
  - [x] Update Review endpoints
  - [x] Update User endpoints
  - [x] Update Library endpoints
- [x] User registration
- [x] User login
- [x] User logout
- [x] Protect API endpoints
- [x] Associate actions with authenticated users

### External Games API

- [x] Choose an external video game API (RAWG)
- [x] Search games
- [x] Get game details
- [x] Get game cover
- [x] POST endpoint only available for ADMIN users
- [ ] Get game platforms
- [ ] Get game genres
- [x] Get release dates

### Frontend — V1

- [ ] Home page
- [ ] Game catalog
- [ ] Game search
- [ ] Game filters
- [ ] Game details page
- [ ] Register / Login pages
- [ ] User profile
- [ ] Personal game library
- [ ] Add game to library
- [ ] Change game status
- [ ] Update game progress
- [ ] Create review
- [ ] Edit review
- [ ] Delete review

### V2 — Social

- [ ] Follow users
- [ ] Unfollow users
- [ ] Activity feed
- [ ] Likes
- [ ] Comments
- [ ] User activity

### V3 — Real-time

- [ ] Notifications
- [ ] Chat
- [ ] WebSockets
- [ ] Online / offline status

### V4 — Advanced Features

- [ ] Game recommendations
- [ ] User statistics
- [ ] Leaderboards
- [ ] AI features

### V5 — Integrations

- [ ] Steam integration
- [ ] Discord integration

### Testing

- [ ] Unit tests
- [ ] API tests
- [ ] End-to-end tests
- [ ] Configure Vitest
- [ ] Configure Playwright

### Deployment

- [ ] Production environment variables
- [ ] Frontend deployment
- [ ] PostgreSQL deployment
- [ ] API deployment
- [ ] CI/CD