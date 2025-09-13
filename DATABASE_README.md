# Database Configuration & Seeding

## Environment Variables

The MongoDB connection is configured using environment variables in the `.env` file:

```env
MONGODB_USERNAME=tuanthinh16
MONGODB_PASSWORD=U1pMOrNTmMM6HEGO
MONGODB_CLUSTER=DBLanding
MONGODB_DATABASE=scan
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-2025
```

## MongoDB Connection

The application automatically constructs the MongoDB Atlas connection string from these environment variables:

```
mongodb+srv://[USERNAME]:[PASSWORD]@[CLUSTER].mongodb.net/[DATABASE]?retryWrites=true&w=majority
```

## Seeding Sample Data

To populate the database with sample users, run the seed script:

```bash
# Install dependencies if not already installed
npm install

# Run the seed script
node scripts/seed.js
```

## Sample Users

The `sample-users.json` file contains sample user data with the following accounts:

| Username | Password | Role  | Email |
|----------|----------|-------|-------|
| admin    | admin123 | admin | admin@scansolution.com |
| staff    | staff123 | staff | staff@scansolution.com |
| user1    | user123  | user  | user1@scansolution.com |
| manager  | manager123 | staff | manager@scansolution.com |
| customer | customer123 | user  | customer@scansolution.com |

## Password Hashing

All passwords in the sample data are pre-hashed using bcrypt with the following plain text passwords:
- admin: admin123
- staff: staff123
- user1: user123
- manager: manager123
- customer: customer123

## User Roles

- **admin**: Full access to all features including user management
- **staff**: Access to admin panel but limited user management capabilities
- **user**: Regular user with no admin access

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Token verification

### User Management (Admin/Staff only)
- `GET /api/users` - List all users
- `POST /api/users` - Create new user (Admin only)
- `GET /api/users/[id]` - Get user by ID
- `PUT /api/users/[id]` - Update user (Admin only)
- `DELETE /api/users/[id]` - Delete user (Admin only)

## Security Notes

1. **Change JWT_SECRET**: Update the JWT_SECRET in production with a strong, random key
2. **Environment Variables**: Never commit the `.env` file to version control
3. **Password Security**: The sample passwords are for testing only. Users should change their passwords in production
4. **MongoDB Security**: Ensure your MongoDB Atlas cluster has proper IP whitelisting and authentication enabled
