# WishShare - API Contracts & Integration Plan

## Overview
This document outlines the API contracts and integration plan for the WishShare social wishlist platform with English/Ukrainian language support.

## Frontend Mock Data → Backend Integration Plan

### 1. Authentication APIs

**Mock Data Replaced:**
- `mockData.js` - User authentication simulation
- `AuthContext.js` - Mock login/register functions

**API Endpoints:**
```
POST /api/auth/register
POST /api/auth/login  
POST /api/auth/logout
GET /api/auth/profile
PUT /api/auth/profile
```

**Data Flow:**
- Replace mock user creation with JWT-based authentication
- Store user sessions securely
- Handle profile image uploads

### 2. Wishlist Management APIs

**Mock Data Replaced:**
- `mockWishlists` array from `mockData.js`
- Categories from `mockCategories`

**API Endpoints:**
```
GET /api/wishlists - Get user's wishlists
POST /api/wishlists - Create new wishlist
GET /api/wishlists/:id - Get specific wishlist
PUT /api/wishlists/:id - Update wishlist
DELETE /api/wishlists/:id - Delete wishlist
POST /api/wishlists/:id/share - Share wishlist
```

**Data Models:**
- Wishlist: title, description, category, isPublic, items[], contributors[]
- WishlistItem: name, description, price, contributedAmount, image, priority
- Contributor: userId, amount, timestamp

### 3. Payment Integration APIs

**Mock Data Replaced:**
- Mock contribution system in `WishlistDetail.jsx`

**API Endpoints:**
```
POST /api/payments/contribute - Process contribution
GET /api/payments/methods - Get user payment methods
POST /api/payments/methods - Add payment method
GET /api/payments/history - Payment history
```

**External Integration:**
- Stripe payment processing
- Webhook handling for payment confirmations
- Commission calculation and tracking

### 4. Chat System APIs

**Mock Data Replaced:**
- `mockChats` from `mockData.js`
- Static message display

**API Endpoints:**
```
GET /api/chat/conversations - Get user conversations
GET /api/chat/conversations/:id/messages - Get messages
POST /api/chat/conversations/:id/messages - Send message
POST /api/chat/conversations - Start new conversation
```

**Real-time Integration:**
- WebSocket/Socket.io for real-time messaging
- Message persistence in MongoDB
- Online status tracking

### 5. Analytics APIs

**Mock Data Replaced:**
- `mockAnalytics` from `mockData.js`

**API Endpoints:**
```
GET /api/analytics/dashboard - Get user analytics
GET /api/analytics/wishlists/:id - Get wishlist analytics
GET /api/analytics/contributions - Contribution analytics
```

**Metrics Tracked:**
- Wishlist views, shares, contributions
- User engagement, conversion rates
- Category performance

### 6. Social Sharing APIs

**API Endpoints:**
```
POST /api/share/generate-link - Generate shareable link
GET /api/share/:shareId - Get public wishlist view
POST /api/share/social - Share to social media
GET /api/share/analytics - Share performance tracking
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  avatar: String,
  preferences: {
    language: String,
    notifications: Object
  },
  paymentMethods: Array,
  createdAt: Date,
  updatedAt: Date
}
```

### Wishlists Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  title: String,
  description: String,
  category: String,
  isPublic: Boolean,
  shareId: String (unique),
  totalValue: Number,
  contributedValue: Number,
  items: [{
    name: String,
    description: String,
    price: Number,
    contributedAmount: Number,
    image: String,
    priority: String
  }],
  contributors: [{
    userId: ObjectId,
    name: String,
    avatar: String,
    amount: Number,
    timestamp: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Contributions Collection
```javascript
{
  _id: ObjectId,
  wishlistId: ObjectId,
  itemId: ObjectId,
  contributorId: ObjectId,
  amount: Number,
  paymentId: String,
  status: String,
  commission: Number,
  createdAt: Date
}
```

### Messages Collection
```javascript
{
  _id: ObjectId,
  conversationId: ObjectId,
  senderId: ObjectId,
  message: String,
  timestamp: Date,
  isRead: Boolean
}
```

## Frontend Integration Changes

### Component Updates Required:
1. **AuthContext.js** - Replace mock functions with API calls
2. **Dashboard.jsx** - Connect to real wishlist API
3. **WishlistDetail.jsx** - Integrate payment processing
4. **Chat.jsx** - Connect WebSocket for real-time chat
5. **Analytics.jsx** - Connect to analytics API

### Environment Variables:
```
REACT_APP_BACKEND_URL=existing
REACT_APP_STRIPE_PUBLIC_KEY=new
REACT_APP_WEBSOCKET_URL=new
```

## Backend Implementation Priority:

1. **Phase 1**: Authentication & User Management
2. **Phase 2**: Wishlist CRUD Operations  
3. **Phase 3**: Payment Integration (Stripe)
4. **Phase 4**: Real-time Chat (WebSocket)
5. **Phase 5**: Analytics & Social Sharing

## Testing Strategy:
- Unit tests for API endpoints
- Integration tests for payment flows
- E2E tests for user journeys
- Load testing for concurrent users

## Security Considerations:
- JWT token authentication
- Input validation and sanitization
- Rate limiting on APIs
- CORS configuration
- Payment data encryption