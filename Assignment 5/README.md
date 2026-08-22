# Assignment 5 - Sequelize

## Setup
1. Create the project files.
2. Run:
   npm install
3. Copy `.env.example` to `.env`.
4. Add your MySQL password in `.env`.
5. Run:
   npm run start:dev

## Required endpoints

### Users
- POST /users/signup
- PUT /users/:id
- GET /users/by-email?email=user1@gmail.com
- GET /users/:id

### Posts
- POST /posts
- DELETE /posts/:postId
- GET /posts/details
- GET /posts/comment-count

### Comments
- POST /comments
- PATCH /comments/:commentId
- POST /comments/find-or-create
- GET /comments/search?word=the
- GET /comments/newest/:postId
- GET /comments/details/:id
