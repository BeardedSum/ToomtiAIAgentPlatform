# Toomti AI Agent Platform

> A multi-sector AI agent platform designed for Nigeria and Africa, empowering SMEs and enterprises to automate processes, customer engagement, and data tasks.

## 🌍 Overview

Toomti is an AI agent marketplace and builder platform that allows businesses across Africa to:
- **Browse & Deploy** AI agents tailored to local sectors (finance, agriculture, healthcare, education, automotive)
- **Build Custom Agents** using a no-code/low-code interface
- **Integrate** with real-world business tools (WhatsApp, SMS, Google Sheets, webhooks)
- **Scale** operations with AI-powered automation

## 🏗️ Architecture

```
toomti-platform/
├── backend/                 # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── api/            # REST API endpoints
│   │   ├── models/         # Database models (Prisma)
│   │   ├── services/       # Business logic
│   │   ├── integrations/   # Third-party integrations
│   │   ├── middleware/     # Auth, validation, error handling
│   │   └── utils/          # Helpers and utilities
│   ├── prisma/             # Database schema and migrations
│   └── tests/              # API tests
├── frontend/               # Next.js 14 + React + TypeScript
│   ├── app/                # App router pages
│   ├── components/         # Reusable UI components
│   ├── lib/                # Utilities and API clients
│   ├── hooks/              # Custom React hooks
│   └── public/             # Static assets
├── shared/                 # Shared types and constants
└── docs/                   # Documentation
```

## 🚀 Key Features

### For Businesses (Clients)
- **Agent Marketplace**: Browse and deploy pre-built AI agents by sector
- **Custom Deployment**: Configure agents for specific business needs
- **Analytics Dashboard**: Track agent performance, user interactions, ROI
- **Flexible Pricing**: Pay-per-use or subscription models

### For Agent Builders
- **No-Code Builder**: Visual interface to create AI agents
- **Training Tools**: Upload domain-specific data and knowledge
- **Integration Hub**: Connect to WhatsApp, SMS, webhooks, Google Sheets, databases
- **Revenue Sharing**: Monetize your agents on the marketplace
- **Version Control**: Manage agent updates and iterations

### Platform Capabilities
- **Multi-Sector Support**: Automotive, finance, agriculture, education, healthcare, retail
- **Local Market Focus**: Optimized for African languages, payment methods, and business contexts
- **Enterprise-Grade Security**: Data encryption, GDPR compliance, role-based access
- **Mobile-First Design**: Responsive UI for all devices
- **API-First**: RESTful API for custom integrations

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL 15+ (primary), Redis (caching/sessions)
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **AI**: Anthropic Claude API (3.5 Sonnet)
- **File Storage**: AWS S3 / Cloudinary
- **Queue**: Bull (Redis-based job queue)

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18+ with TypeScript
- **Styling**: Tailwind CSS 3+
- **Components**: shadcn/ui
- **State Management**: Zustand + React Query
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts / Chart.js

### Integrations
- **Payments**: Flutterwave, Stripe
- **Messaging**: Twilio (WhatsApp Business API, SMS)
- **Webhooks**: Custom webhook engine
- **Google Workspace**: Google Sheets API, Drive API
- **Email**: SendGrid / Resend

### DevOps
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Hosting**: AWS / DigitalOcean / Vercel
- **Monitoring**: Winston (logging), Prometheus (metrics)

## 📦 Installation

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- npm or yarn

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/BeardedSum/ToomtiAIAgentPlatform.git
cd ToomtiAIAgentPlatform
```

2. **Install dependencies**
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

3. **Set up environment variables**
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your credentials

# Frontend
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your API URLs
```

4. **Set up database**
```bash
cd backend
npx prisma migrate dev
npx prisma db seed
```

5. **Run development servers**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

6. **Access the platform**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Docs: http://localhost:5000/api/docs

## 🔑 Environment Variables

### Backend (.env)
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/toomti"
REDIS_URL="redis://localhost:6379"

# Authentication
JWT_SECRET="your-secret-key"
JWT_EXPIRY="7d"

# AI
ANTHROPIC_API_KEY="your-anthropic-key"

# Payments
FLUTTERWAVE_PUBLIC_KEY="your-flutterwave-public-key"
FLUTTERWAVE_SECRET_KEY="your-flutterwave-secret-key"
STRIPE_PUBLIC_KEY="your-stripe-public-key"
STRIPE_SECRET_KEY="your-stripe-secret-key"

# Integrations
TWILIO_ACCOUNT_SID="your-twilio-sid"
TWILIO_AUTH_TOKEN="your-twilio-token"
TWILIO_WHATSAPP_NUMBER="whatsapp:+1234567890"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Email
SENDGRID_API_KEY="your-sendgrid-key"

# Storage
AWS_ACCESS_KEY_ID="your-aws-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="toomti-uploads"
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL="http://localhost:5000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Agents
- `GET /api/agents` - List all agents (marketplace)
- `GET /api/agents/:id` - Get agent details
- `POST /api/agents` - Create new agent (builders only)
- `PUT /api/agents/:id` - Update agent
- `DELETE /api/agents/:id` - Delete agent
- `POST /api/agents/:id/deploy` - Deploy agent
- `POST /api/agents/:id/chat` - Chat with agent

### Deployments
- `GET /api/deployments` - List user deployments
- `GET /api/deployments/:id` - Get deployment details
- `POST /api/deployments/:id/configure` - Configure deployment
- `DELETE /api/deployments/:id` - Remove deployment

### Integrations
- `GET /api/integrations` - List available integrations
- `POST /api/integrations/whatsapp/connect` - Connect WhatsApp
- `POST /api/integrations/sheets/connect` - Connect Google Sheets
- `POST /api/integrations/webhook/create` - Create webhook

### Analytics
- `GET /api/analytics/overview` - Platform overview
- `GET /api/analytics/agents/:id` - Agent performance metrics
- `GET /api/analytics/revenue` - Revenue analytics

### Payments
- `POST /api/payments/subscribe` - Create subscription
- `POST /api/payments/charge` - One-time charge
- `GET /api/payments/history` - Payment history

## 🎯 Use Cases

### 1. Agriculture Sector
**Agent**: Crop Advisory Agent
- Provides farming tips based on weather, soil, and crop type
- Sends SMS alerts for planting, fertilizing, harvesting
- Connects to local market prices via webhooks

### 2. Financial Services
**Agent**: Loan Assistant
- Guides users through loan applications
- Calculates eligibility and interest rates
- Integrates with bank APIs for real-time processing

### 3. Healthcare
**Agent**: Patient Appointment Manager
- Books and manages appointments via WhatsApp
- Sends medication reminders
- Collects patient feedback

### 4. Education
**Agent**: Student Support Bot
- Answers course-related questions
- Tracks assignment submissions
- Integrates with Google Classroom

### 5. Automotive
**Agent**: Vehicle Maintenance Advisor
- Reminds customers of service schedules
- Books repair appointments
- Provides car care tips

## 🔒 Security Features

- **Authentication**: JWT-based with refresh tokens
- **Authorization**: Role-based access control (RBAC)
- **Data Encryption**: TLS 1.3 in transit, AES-256 at rest
- **Rate Limiting**: API rate limits to prevent abuse
- **Input Validation**: Zod schemas for all inputs
- **SQL Injection Protection**: Prisma ORM with parameterized queries
- **XSS Protection**: Content Security Policy headers
- **CSRF Protection**: CSRF tokens for state-changing operations
- **Audit Logging**: Comprehensive activity logs

## 🌐 Localization

- **Languages**: English, Yoruba, Igbo, Hausa, Swahili, French
- **Currencies**: NGN, KES, GHS, ZAR, USD
- **Payment Methods**: Flutterwave (bank transfers, mobile money, cards)
- **Time Zones**: Automatic detection and conversion

## 📈 Scaling Considerations

- **Horizontal Scaling**: Stateless API servers behind load balancer
- **Database**: Read replicas for analytics queries
- **Caching**: Redis for session management and frequent queries
- **CDN**: CloudFront/Cloudflare for static assets
- **Queue System**: Bull for background jobs (email, webhooks)
- **Monitoring**: Prometheus + Grafana for metrics

## 🧪 Testing

```bash
# Backend unit tests
cd backend
npm run test

# Backend integration tests
npm run test:integration

# Frontend tests
cd frontend
npm run test

# E2E tests
npm run test:e2e
```

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📞 Support

- **Email**: support@toomti.ai
- **Documentation**: https://docs.toomti.ai
- **Community**: https://community.toomti.ai

## 🗺️ Roadmap

- [x] Phase 1: Core platform (auth, marketplace, basic agents)
- [ ] Phase 2: Advanced integrations (ERP, CRM systems)
- [ ] Phase 3: Multi-language support (African languages)
- [ ] Phase 4: Voice-enabled agents (phone calls)
- [ ] Phase 5: Mobile apps (iOS/Android)
- [ ] Phase 6: Enterprise features (SSO, advanced analytics)

---

Built with ❤️ for Africa
