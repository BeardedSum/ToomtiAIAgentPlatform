# Toomti AI Agent Platform - Setup Guide

This guide will help you get the Toomti AI Agent Platform up and running on your local machine or production server.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Docker Setup](#docker-setup)
4. [Environment Configuration](#environment-configuration)
5. [Database Setup](#database-setup)
6. [Running the Application](#running-the-application)
7. [Production Deployment](#production-deployment)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 20+ and npm 10+
- **PostgreSQL** 15+
- **Redis** 7+
- **Docker** and Docker Compose (optional, for containerized setup)
- **Git** for version control

## Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/BeardedSum/ToomtiAIAgentPlatform.git
cd ToomtiAIAgentPlatform
```

### 2. Install Dependencies

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd frontend
npm install
```

### 3. Set Up Environment Variables

#### Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and configure:

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/toomti"
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-super-secret-jwt-key"

# Anthropic AI
ANTHROPIC_API_KEY="sk-ant-api03-xxxxx"

# Flutterwave (Primary for Africa)
FLUTTERWAVE_SECRET_KEY="FLWSECK_TEST-xxxxx"

# Twilio (WhatsApp/SMS)
TWILIO_ACCOUNT_SID="ACxxxxx"
TWILIO_AUTH_TOKEN="your-auth-token"

# Email
SENDGRID_API_KEY="SG.xxxxx"

# AWS S3
AWS_ACCESS_KEY_ID="AKIAxxxxx"
AWS_SECRET_ACCESS_KEY="xxxxx"
```

#### Frontend Environment

```bash
cd frontend
cp .env.example .env.local
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL="http://localhost:5000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Docker Setup

The easiest way to get started is using Docker Compose:

### 1. Start All Services

```bash
docker-compose up -d
```

This will start:
- PostgreSQL (port 5432)
- Redis (port 6379)
- Backend API (port 5000)
- Frontend (port 3000)

### 2. Check Service Status

```bash
docker-compose ps
```

### 3. View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### 4. Stop All Services

```bash
docker-compose down
```

## Database Setup

### 1. Run Migrations

If using Docker:

```bash
docker-compose exec backend npx prisma migrate dev
```

If running locally:

```bash
cd backend
npx prisma migrate dev
```

### 2. Seed the Database (Optional)

```bash
# Docker
docker-compose exec backend npm run prisma:seed

# Local
cd backend
npm run prisma:seed
```

### 3. Open Prisma Studio (Database GUI)

```bash
# Docker
docker-compose exec backend npx prisma studio

# Local
cd backend
npx prisma studio
```

Access at: http://localhost:5555

## Running the Application

### Using Docker (Recommended)

```bash
docker-compose up
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/health

### Without Docker

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

#### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

#### Terminal 3 - Database (if not using Docker)

Start PostgreSQL and Redis services manually.

## Production Deployment

### Environment Setup

1. **Create production environment files**

```bash
# Backend
cp backend/.env.example backend/.env.production

# Frontend
cp frontend/.env.example frontend/.env.production
```

2. **Update with production values**
   - Use strong JWT secrets
   - Configure production database URLs
   - Add production API keys
   - Set up production file storage (S3)
   - Configure production email service

### Building for Production

#### Backend

```bash
cd backend
npm run build
npm start
```

#### Frontend

```bash
cd frontend
npm run build
npm start
```

### Using Docker for Production

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Start production services
docker-compose -f docker-compose.prod.yml up -d
```

### Deployment Platforms

#### AWS/DigitalOcean

1. **Backend**: Deploy to EC2/Droplet with Node.js
2. **Frontend**: Deploy to Vercel or EC2/Droplet
3. **Database**: Use RDS (AWS) or Managed PostgreSQL (DigitalOcean)
4. **Redis**: Use ElastiCache (AWS) or Managed Redis (DigitalOcean)

#### Vercel (Frontend Only)

```bash
cd frontend
vercel deploy --prod
```

#### Railway/Render (Full Stack)

1. Connect GitHub repository
2. Configure environment variables
3. Deploy with auto-scaling

### Database Migrations in Production

```bash
# Run migrations
npx prisma migrate deploy

# Generate Prisma Client
npx prisma generate
```

## Troubleshooting

### Database Connection Issues

**Problem**: Cannot connect to PostgreSQL

**Solution**:
```bash
# Check if PostgreSQL is running
docker-compose ps postgres

# Check connection string
echo $DATABASE_URL

# Test connection
docker-compose exec backend npx prisma db pull
```

### Redis Connection Issues

**Problem**: Cannot connect to Redis

**Solution**:
```bash
# Check if Redis is running
docker-compose ps redis

# Test Redis connection
docker-compose exec redis redis-cli ping
# Should return: PONG
```

### Port Already in Use

**Problem**: Port 3000 or 5000 already in use

**Solution**:
```bash
# Find process using port
lsof -i :3000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or change port in .env files
```

### Module Not Found

**Problem**: Module not found errors

**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# For Docker
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

### Prisma Client Not Generated

**Problem**: Prisma Client errors

**Solution**:
```bash
cd backend
npx prisma generate
```

### Frontend Build Errors

**Problem**: Next.js build fails

**Solution**:
```bash
cd frontend
rm -rf .next
npm run build
```

## API Documentation

Once the backend is running, access API documentation at:

- Swagger/OpenAPI: http://localhost:5000/api/docs (Coming soon)
- Health Check: http://localhost:5000/health

## Default Credentials

After seeding the database, you can use these default accounts:

**Admin User**:
- Email: admin@toomti.ai
- Password: Admin123!

**Test Client**:
- Email: client@toomti.ai
- Password: Client123!

**Test Builder**:
- Email: builder@toomti.ai
- Password: Builder123!

## Next Steps

1. **Explore the Marketplace**: Browse available AI agents
2. **Create an Agent**: Use the no-code builder to create your first agent
3. **Deploy an Agent**: Deploy an agent to WhatsApp, SMS, or web
4. **Integrate**: Connect your agent to Google Sheets, webhooks, etc.
5. **Monitor**: View analytics and performance metrics

## Support

- **Documentation**: https://docs.toomti.ai
- **Community**: https://community.toomti.ai
- **Issues**: https://github.com/BeardedSum/ToomtiAIAgentPlatform/issues
- **Email**: support@toomti.ai

## Security Notes

- **Never commit .env files** to version control
- **Use strong passwords** and JWT secrets in production
- **Enable HTTPS** in production (use Let's Encrypt)
- **Set up database backups** regularly
- **Monitor logs** for suspicious activity
- **Keep dependencies updated** regularly

## Performance Optimization

### Backend

- Enable Redis caching for frequently accessed data
- Use database connection pooling
- Implement rate limiting
- Use CDN for static assets

### Frontend

- Enable Next.js image optimization
- Use code splitting
- Implement lazy loading
- Enable compression

### Database

- Add indexes for frequently queried fields
- Use database read replicas for analytics
- Regular VACUUM and ANALYZE operations

---

**Happy Building! 🚀**

For more information, visit our [full documentation](https://docs.toomti.ai).
