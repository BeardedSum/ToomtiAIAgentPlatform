# Toomti AI Agent Platform - API Guide

Complete API reference for the Toomti AI Agent Platform.

## Base URL

```
Development: http://localhost:5000/api/v1
Production: https://api.toomti.ai/api/v1
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```http
Authorization: Bearer <your_access_token>
```

### Obtaining Tokens

**Login** or **Register** to receive access and refresh tokens.

---

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint**: `POST /auth/register`

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+2348012345678",
  "country": "NG",
  "role": "CLIENT",
  "company": "My Business Ltd",
  "companySize": "1-10",
  "industry": "Retail"
}
```

**Response** (201 Created):
```json
{
  "status": "success",
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "CLIENT",
      "status": "PENDING_VERIFICATION"
    },
    "tokens": {
      "accessToken": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

### Login

Authenticate and receive access tokens.

**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response** (200 OK):
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "CLIENT"
    },
    "tokens": {
      "accessToken": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

### Refresh Token

Get a new access token using refresh token.

**Endpoint**: `POST /auth/refresh`

**Request Body**:
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response** (200 OK):
```json
{
  "status": "success",
  "message": "Token refreshed successfully",
  "data": {
    "tokens": {
      "accessToken": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

### Get Current User

Get authenticated user's profile.

**Endpoint**: `GET /auth/me`

**Headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "CLIENT",
      "status": "ACTIVE",
      "_count": {
        "agents": 0,
        "deployments": 3
      }
    }
  }
}
```

### Logout

Invalidate current session.

**Endpoint**: `POST /auth/logout`

**Headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "status": "success",
  "message": "Logout successful"
}
```

---

## Agent Endpoints

### List Agents (Marketplace)

Browse all published agents.

**Endpoint**: `GET /agents`

**Query Parameters**:
- `category` - Filter by category (AGRICULTURE, FINANCE, etc.)
- `search` - Search by name or description
- `sort` - Sort by (rating, deployments, created)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

**Example**: `GET /agents?category=AGRICULTURE&sort=rating&page=1&limit=10`

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "agents": [
      {
        "id": "uuid",
        "name": "AgriBot - Crop Advisory",
        "slug": "agribot-crop-advisory",
        "description": "AI agent that provides farming advice...",
        "category": "AGRICULTURE",
        "tags": ["farming", "crops", "weather"],
        "icon": "https://cdn.toomti.ai/icons/agribot.png",
        "coverImage": "https://cdn.toomti.ai/covers/agribot.jpg",
        "pricingModel": "SUBSCRIPTION",
        "subscriptionPrice": 500000,
        "totalDeployments": 1250,
        "averageRating": 4.8,
        "totalReviews": 342,
        "creator": {
          "id": "uuid",
          "firstName": "Agent",
          "lastName": "Builder"
        },
        "isVerified": true,
        "isFeatured": true
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "totalPages": 5
    }
  }
}
```

### Get Agent Details

Get detailed information about a specific agent.

**Endpoint**: `GET /agents/:agentId`

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "agent": {
      "id": "uuid",
      "name": "AgriBot - Crop Advisory",
      "slug": "agribot-crop-advisory",
      "description": "AI agent that provides farming advice...",
      "longDescription": "AgriBot is your personal farming assistant...",
      "category": "AGRICULTURE",
      "tags": ["farming", "crops", "weather", "advisory"],
      "capabilities": ["chat", "sms", "voice"],
      "languages": ["en", "ha", "yo", "ig"],
      "pricingModel": "SUBSCRIPTION",
      "subscriptionPrice": 500000,
      "configuration": {
        "model": "claude-3-5-sonnet-20240620",
        "temperature": 0.7
      },
      "totalDeployments": 1250,
      "totalInteractions": 45230,
      "averageRating": 4.8,
      "totalReviews": 342,
      "creator": {
        "id": "uuid",
        "firstName": "Agent",
        "lastName": "Builder",
        "company": "Tech Innovations Ltd"
      },
      "isVerified": true,
      "isFeatured": true,
      "publishedAt": "2024-01-15T10:00:00Z"
    }
  }
}
```

### Create Agent

Create a new agent (Builder/Admin only).

**Endpoint**: `POST /agents`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "name": "My Custom Agent",
  "description": "A helpful agent for my business",
  "longDescription": "Detailed description...",
  "category": "RETAIL",
  "tags": ["customer-service", "sales", "support"],
  "configuration": {
    "systemPrompt": "You are a helpful customer service agent...",
    "model": "claude-3-5-sonnet-20240620",
    "temperature": 0.7
  },
  "capabilities": ["chat", "whatsapp"],
  "languages": ["en"],
  "pricingModel": "FREE"
}
```

**Response** (201 Created):
```json
{
  "status": "success",
  "message": "Agent created successfully",
  "data": {
    "agent": {
      "id": "uuid",
      "name": "My Custom Agent",
      "slug": "my-custom-agent",
      "status": "DRAFT",
      ...
    }
  }
}
```

### Chat with Agent

Send a message to an agent and get a response.

**Endpoint**: `POST /agents/:agentId/chat`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "message": "What crops should I plant this season?",
  "conversationId": "uuid" // Optional, for continuing conversation
}
```

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "conversationId": "uuid",
    "response": "Based on the current season in Nigeria, I recommend...",
    "metadata": {
      "tokensUsed": 145,
      "latencyMs": 850
    }
  }
}
```

---

## Deployment Endpoints

### List Deployments

Get all user's agent deployments.

**Endpoint**: `GET /deployments`

**Headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "deployments": [
      {
        "id": "uuid",
        "name": "AgriBot for Farm Support",
        "agent": {
          "id": "uuid",
          "name": "AgriBot - Crop Advisory"
        },
        "status": "ACTIVE",
        "totalInteractions": 1543,
        "currentMonthUsage": 234,
        "monthlyLimit": 5000,
        "createdAt": "2024-01-20T10:00:00Z",
        "lastUsedAt": "2024-06-15T14:30:00Z"
      }
    ]
  }
}
```

### Deploy Agent

Deploy an agent for use.

**Endpoint**: `POST /deployments`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "agentId": "uuid",
  "name": "My AgriBot Deployment",
  "configuration": {
    "greeting": "Welcome to Farm Support!",
    "businessHours": {
      "enabled": true,
      "timezone": "Africa/Lagos",
      "hours": {
        "monday": "09:00-17:00",
        "tuesday": "09:00-17:00"
      }
    }
  },
  "monthlyLimit": 5000
}
```

**Response** (201 Created):
```json
{
  "status": "success",
  "message": "Agent deployed successfully",
  "data": {
    "deployment": {
      "id": "uuid",
      "name": "My AgriBot Deployment",
      "status": "ACTIVE",
      "webhookUrl": "https://api.toomti.ai/api/v1/webhooks/custom/uuid",
      "apiKey": "toomti_xxxxx"
    }
  }
}
```

---

## Payment Endpoints

### Create Subscription

Subscribe to an agent's paid plan.

**Endpoint**: `POST /payments/subscribe`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "agentId": "uuid",
  "planType": "monthly",
  "paymentMethod": "flutterwave",
  "redirectUrl": "https://myapp.com/payment/callback"
}
```

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "payment": {
      "id": "uuid",
      "amount": 500000,
      "currency": "NGN",
      "status": "PENDING",
      "checkoutUrl": "https://checkout.flutterwave.com/xxxxx"
    }
  }
}
```

### Payment History

Get user's payment history.

**Endpoint**: `GET /payments/history`

**Headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "payments": [
      {
        "id": "uuid",
        "amount": 500000,
        "currency": "NGN",
        "status": "SUCCEEDED",
        "description": "AgriBot Monthly Subscription",
        "provider": "FLUTTERWAVE",
        "createdAt": "2024-06-01T10:00:00Z"
      }
    ]
  }
}
```

---

## Integration Endpoints

### Connect WhatsApp

Connect WhatsApp Business API for an agent.

**Endpoint**: `POST /integrations/whatsapp/connect`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "deploymentId": "uuid",
  "phoneNumber": "+2348012345678",
  "accountSid": "ACxxxxx",
  "authToken": "xxxxx"
}
```

**Response** (200 OK):
```json
{
  "status": "success",
  "message": "WhatsApp connected successfully",
  "data": {
    "integration": {
      "id": "uuid",
      "type": "WHATSAPP",
      "phoneNumber": "+2348012345678",
      "isActive": true
    }
  }
}
```

### Create Webhook

Create a custom webhook for agent responses.

**Endpoint**: `POST /integrations/webhook`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "deploymentId": "uuid",
  "url": "https://myapp.com/webhook/agent-response",
  "events": ["message.received", "conversation.ended"],
  "secret": "webhook_secret_key"
}
```

**Response** (201 Created):
```json
{
  "status": "success",
  "data": {
    "webhook": {
      "id": "uuid",
      "url": "https://myapp.com/webhook/agent-response",
      "events": ["message.received", "conversation.ended"],
      "isActive": true
    }
  }
}
```

---

## Analytics Endpoints

### Get Overview

Get analytics overview for user.

**Endpoint**: `GET /analytics/overview`

**Headers**: `Authorization: Bearer <token>`

**Query Parameters**:
- `from` - Start date (YYYY-MM-DD)
- `to` - End date (YYYY-MM-DD)

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "overview": {
      "totalInteractions": 5430,
      "totalDeployments": 3,
      "totalRevenue": 150000,
      "averageResponseTime": 850,
      "interactionsChange": "+12.5%",
      "revenueChange": "+8.3%"
    }
  }
}
```

### Get Agent Analytics

Get detailed analytics for a specific agent.

**Endpoint**: `GET /analytics/agents/:agentId`

**Headers**: `Authorization: Bearer <token>`

**Response** (200 OK):
```json
{
  "status": "success",
  "data": {
    "analytics": {
      "interactions": {
        "total": 2340,
        "byChannel": {
          "whatsapp": 1450,
          "sms": 620,
          "web": 270
        },
        "byDay": [
          { "date": "2024-06-01", "count": 45 },
          { "date": "2024-06-02", "count": 52 }
        ]
      },
      "performance": {
        "averageResponseTime": 750,
        "successRate": 98.5,
        "satisfactionScore": 4.7
      }
    }
  }
}
```

---

## Error Responses

All endpoints may return these error responses:

### 400 Bad Request
```json
{
  "status": "error",
  "statusCode": 400,
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "status": "error",
  "statusCode": 401,
  "message": "Invalid token"
}
```

### 403 Forbidden
```json
{
  "status": "error",
  "statusCode": 403,
  "message": "Access denied. Required role: BUILDER"
}
```

### 404 Not Found
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Agent not found"
}
```

### 429 Too Many Requests
```json
{
  "status": "error",
  "statusCode": 429,
  "message": "Too many requests from this IP, please try again later."
}
```

### 500 Internal Server Error
```json
{
  "status": "error",
  "statusCode": 500,
  "message": "Internal server error"
}
```

---

## Rate Limits

- **General API**: 100 requests per 15 minutes
- **Authentication**: 5 requests per 15 minutes
- **Chat**: 20 messages per minute
- **Payments**: 10 requests per hour

---

## Webhooks

When you create a webhook integration, Toomti will send POST requests to your URL:

### Webhook Payload

```json
{
  "event": "message.received",
  "timestamp": "2024-06-15T14:30:00Z",
  "deploymentId": "uuid",
  "data": {
    "conversationId": "uuid",
    "message": {
      "role": "user",
      "content": "What crops should I plant?"
    },
    "response": {
      "role": "assistant",
      "content": "Based on the current season..."
    }
  },
  "signature": "sha256=xxxxx"
}
```

### Verifying Webhook Signatures

```javascript
const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const hash = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');

  return signature === `sha256=${hash}`;
}
```

---

## SDK Examples

### JavaScript/TypeScript

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.toomti.ai/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Set auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// List agents
const agents = await api.get('/agents');

// Chat with agent
const response = await api.post('/agents/uuid/chat', {
  message: 'Hello!',
});
```

### Python

```python
import requests

BASE_URL = 'https://api.toomti.ai/api/v1'
headers = {
    'Authorization': 'Bearer YOUR_TOKEN',
    'Content-Type': 'application/json'
}

# List agents
response = requests.get(f'{BASE_URL}/agents', headers=headers)
agents = response.json()

# Chat with agent
response = requests.post(
    f'{BASE_URL}/agents/uuid/chat',
    headers=headers,
    json={'message': 'Hello!'}
)
```

---

For more information, visit our [full documentation](https://docs.toomti.ai).
