# Marketing Backend

A robust Node.js backend for managing marketing campaigns, user authentication, and campaign analytics. Built with Express, MySQL, and modern security best practices.

## Features
- **User Authentication**: Secure signup and login with JWT and password hashing (bcrypt).
- **Campaign Management**: CRUD operations for marketing campaigns.
- **Campaign Analytics**: API endpoints for total campaigns, impressions, clicks, and conversions.
- **RESTful API**: Well-structured endpoints for easy integration.
- **Input Validation**: All input validated using `express-validator`.
- **Security**: Uses Helmet, CORS, and environment-based configuration.

## Project Structure
```
marketing-backend/
├── .env                # Environment variables
├── package.json        # Project dependencies and scripts
├── schema.sql          # MySQL schema for users and campaign_metrics
├── src/
│   ├── db.js           # MySQL connection pool and table creation
│   ├── server.js       # Express app entry point
│   ├── routes/
│   │   ├── auth.js     # Auth endpoints (signup, login)
│   │   ├── campaigns.js# Campaign CRUD and stats endpoints
│   │   └── users.js    # User listing endpoint
│   ├── middleware/     # Custom middleware (e.g., authentication)
│   ├── validators/     # Input validation logic
│   └── utils/          # Error handling utilities
```

## Setup Instructions
1. **Clone the repository**
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Configure environment variables**
   - Copy `.env.example` to `.env` and update values (DB credentials, JWT secret, etc.)
4. **Setup the database**
   - Create a MySQL database and run `schema.sql` to create required tables.
5. **Start the server**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:4000` by default.

## API Endpoints

### Auth
- `POST /api/auth/signup` — Register a new user
- `POST /api/auth/login` — Login and receive JWT

### Users
- `GET /api/users` — Get all users (id, username, email)

### Campaigns
- `GET /api/campaigns` — List all campaigns for the authenticated user
- `POST /api/campaigns` — Create a new campaign

### Campaign Analytics
- `GET /api/campaigns/stats/total-campaigns` — Total number of campaigns
- `GET /api/campaigns/stats/total-impressions` — Total impressions
- `GET /api/campaigns/stats/total-clicks` — Total clicks
- `GET /api/campaigns/stats/total-conversions` — Total conversions

> **Note:** All `/api/campaigns` endpoints require a valid JWT in the `Authorization` header.

## Example `.env` file
```
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```


