# Microservice Auth Example

This is a simple Node.js microservice demonstrating user authentication using Express and MongoDB.

## Features
- User registration
- User login
- JWT-based authentication
- Modular route and model structure

## Project Structure
```
app.js
package.json
models/
  User.js
routes/
  authRoutes.js
```

## Setup
1. **Install dependencies:**
   ```powershell
   npm install
   ```
2. **Configure MongoDB:**
   - Update your MongoDB connection string in `app.js`.
3. **Run the app:**
   ```powershell
   node app.js
   ```

## API Endpoints
- `POST /register` — Register a new user
- `POST /login` — Login and receive JWT token
- `GET /profile` — Get user profile (protected route)

## Dependencies
- express
- mongoose
- jsonwebtoken
- bcryptjs

## License
MIT
