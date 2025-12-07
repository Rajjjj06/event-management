# Event Management Backend API

A RESTful API backend for the Event Management System built with Node.js, Express, and MongoDB.

## Project Structure

```
backend/
├── config/           # Configuration files
│   ├── config.js     # App configuration
│   └── database.js   # MongoDB connection
├── controllers/      # Route controllers
│   ├── authController.js
│   ├── eventController.js
│   ├── userController.js
│   └── savedEventController.js
├── middlewares/      # Express middlewares
│   ├── auth.js       # Authentication & authorization
│   └── errorHandler.js
├── models/           # Mongoose models
│   ├── User.js
│   ├── Event.js
│   └── SavedEvent.js
├── routes/           # API routes
│   ├── authRoutes.js
│   ├── eventRoutes.js
│   ├── userRoutes.js
│   └── savedEventRoutes.js
├── utils/            # Utility functions
│   ├── asyncHandler.js
│   ├── errorHandler.js
│   └── jwt.js
├── app.js            # Express app configuration
├── server.js         # Server entry point
└── package.json
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   - Copy `.env.example` to `.env`
   - Update the values in `.env` file:
     ```
     PORT=4500
     NODE_ENV=development
     MONGODB_URI=mongodb://localhost:27017/event-management
     JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
     JWT_EXPIRE=7d
     CORS_ORIGIN=http://localhost:5173
     ```

3. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Default connection: `mongodb://localhost:27017`

4. **Create Super Admin Account**
   ```bash
   npm run seed:superadmin
   ```
   This will create a superadmin account with:
   - Email: `admin@campus.com`
   - Password: `admin123`
   - Role: `superadmin`
   
   ⚠️ **Important**: Change the password after first login!

5. **Run the Server**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /api/auth/register` - Register a new user
  - Body: `{ name, email, password }`
  - Returns: `{ token, user }`

- `POST /api/auth/login` - Login user
  - Body: `{ email, password, role? }` (role is optional for demo)
  - Returns: `{ token, user }`

- `GET /api/auth/me` - Get current user (Protected)
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ user }`

### Event Routes (`/api/events`)

- `GET /api/events` - Get all events (Public)
  - Query params: `?search=...&category=...&mode=...&date=...`
  - Returns: `{ events }`

- `GET /api/events/:id` - Get single event (Public)
  - Returns: `{ event }`

- `POST /api/events` - Create event (Protected: Creator/Admin/SuperAdmin)
  - Body: `{ title, date, time, location, category, mode, description?, registrationLink?, image? }`
  - Returns: `{ event }`

- `PUT /api/events/:id` - Update event (Protected: Creator/Admin/SuperAdmin)
  - Body: Same as create
  - Returns: `{ event }`

- `DELETE /api/events/:id` - Delete event (Protected: Creator/Admin/SuperAdmin)
  - Returns: `204 No Content`

- `GET /api/events/admin/all` - Get all events for admin (Protected: Admin/SuperAdmin)
  - Returns: `{ events }`

### User Routes (`/api/users`)

- `GET /api/users` - Get all users (Protected: SuperAdmin only)
  - Returns: `{ users }`

- `POST /api/users` - Create a new user (Protected: SuperAdmin only)
  - Body: `{ email, name?, role?, password? }`
  - Returns: `{ user, tempPassword? }`

- `PUT /api/users/:id/role` - Update user role (Protected: SuperAdmin only)
  - Body: `{ role }` (user, creator, admin, superadmin)
  - Returns: `{ user }`

- `DELETE /api/users/:id` - Delete user (Protected: SuperAdmin only)
  - Returns: `204 No Content`

### Saved Events Routes (`/api/saved-events`)

- `GET /api/saved-events` - Get user's saved events (Protected)
  - Returns: `{ events }`

- `POST /api/saved-events/:eventId` - Save an event (Protected)
  - Returns: `{ savedEvent }`

- `DELETE /api/saved-events/:eventId` - Unsave an event (Protected)
  - Returns: `204 No Content`

## User Roles & Hierarchy

- **user**: Can view events and save events
- **creator**: Can create, update, and delete their own events
- **admin**: Can manage all events and creators (but cannot manage user roles)
- **superadmin**: Full control, can manage users and roles

### Role Management Flow

Based on the frontend implementation:
- **Only Superadmin** can access the role management page (`/admin/roles`)
- **Superadmin** can:
  - Create new users (via email, defaults to 'user' role)
  - Assign any role to any user (user, creator, admin, superadmin)
  - Delete users
- **Admin** cannot access role management - they can only manage events
- **Creators** are assigned by Superadmin, not by Admin

## Error Handling

The API uses a centralized error handling system:
- Operational errors return user-friendly messages
- Programming errors return generic messages in production
- All errors follow a consistent format:
  ```json
  {
    "status": "fail" | "error",
    "message": "Error message"
  }
  ```

## Authentication

- JWT tokens are used for authentication
- Include token in request headers: `Authorization: Bearer <token>`
- Tokens expire after 7 days (configurable)

## Validation

- Input validation using `express-validator`
- All required fields are validated
- Email format validation
- Password minimum length: 6 characters

## Database Models

### User
- name, email, password (hashed), role, timestamps

### Event
- title, date, time, location, category, mode, description, registrationLink, image, createdBy, timestamps

### SavedEvent
- user, event, timestamps (unique constraint on user+event)

