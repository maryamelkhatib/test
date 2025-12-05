# FoodTruck Backend API V1 - Complete Implementation

## Overview
This document lists all 20 API endpoints implemented according to the ProjectMilestone3 requirements.

## Table of Contents
1. [Menu Item Management (5 endpoints)](#menu-item-management)
2. [Truck Management (3 endpoints)](#truck-management)
3. [Cart Management (4 endpoints)](#cart-management)
4. [Order Management (6 endpoints)](#order-management)
5. [Browse Menu (2 endpoints)](#browse-menu)

---

## Menu Item Management

### 1. CREATE MENU ITEM
**Endpoint:** `POST /api/v1/menuItem/new`  
**Role:** Truck Owner  
**Description:** Create a new menu item for your truck  
**File:** `controllers/menuControllerV1.js`

**Request Body:**
```json
{
  "name": "Beef Burger",
  "price": 45.99,
  "description": "Delicious beef burger with cheese",
  "category": "Main Course"
}
```

**Success Response (200):**
```json
{
  "message": "menu item was created successfully"
}
```

---

### 2. VIEW MY MENU ITEMS
**Endpoint:** `GET /api/v1/menuItem/view`  
**Role:** Truck Owner  
**Description:** View all available menu items for your truck  
**File:** `controllers/menuControllerV1.js`

**Success Response (200):**
```json
[
  {
    "itemId": 1,
    "truckId": 5,
    "name": "Beef Burger",
    "description": "Delicious beef burger with cheese",
    "price": 45.99,
    "category": "Main Course",
    "status": "available",
    "createdAt": "2025-11-18T10:30:00.000Z"
  }
]
```

---

### 3. VIEW SPECIFIC MENU ITEM
**Endpoint:** `GET /api/v1/menuItem/view/:itemId`  
**Role:** Truck Owner  
**Description:** View details of a specific menu item  
**File:** `controllers/menuControllerV1.js`

**Success Response (200):**
```json
{
  "itemId": 1,
  "truckId": 5,
  "name": "Beef Burger",
  "description": "Delicious beef burger with cheese",
  "price": 45.99,
  "category": "Main Course",
  "status": "available",
  "createdAt": "2025-11-18T10:30:00.000Z"
}
```

---

### 4. EDIT MENU ITEM
**Endpoint:** `PUT /api/v1/menuItem/edit/:itemId`  
**Role:** Truck Owner  
**Description:** Edit an existing menu item  
**File:** `controllers/menuControllerV1.js`

**Request Body:**
```json
{
  "name": "Premium Beef Burger",
  "price": 49.99,
  "category": "Main Course",
  "description": "Premium beef burger with special sauce"
}
```

**Success Response (200):**
```json
{
  "message": "menu item updated successfully"
}
```

---

### 5. DELETE MENU ITEM
**Endpoint:** `DELETE /api/v1/menuItem/delete/:itemId`  
**Role:** Truck Owner  
**Description:** Delete (set status to unavailable) a menu item  
**File:** `controllers/menuControllerV1.js`

**Success Response (200):**
```json
{
  "message": "menu item deleted successfully"
}
```

---

## Truck Management

### 6. VIEW AVAILABLE TRUCKS
**Endpoint:** `GET /api/v1/trucks/view`  
**Role:** Customer (Public)  
**Description:** View all available trucks  
**File:** `controllers/truckControllerV1.js`

**Success Response (200):**
```json
[
  {
    "truckId": 5,
    "truckName": "Tasty Tacos Truck",
    "truckLogo": "https://example.com/logo1.png",
    "ownerId": 10,
    "truckStatus": "available",
    "orderStatus": "available",
    "createdAt": "2025-10-15T08:00:00.000Z"
  }
]
```

---

### 7. VIEW MY TRUCK INFO
**Endpoint:** `GET /api/v1/trucks/myTruck`  
**Role:** Truck Owner  
**Description:** View your truck's information  
**File:** `controllers/truckControllerV1.js`

**Success Response (200):**
```json
{
  "truckId": 5,
  "truckName": "Tasty Tacos Truck",
  "truckLogo": "https://example.com/logo.png",
  "ownerId": 10,
  "truckStatus": "available",
  "orderStatus": "available",
  "createdAt": "2025-10-15T08:00:00.000Z"
}
```

---

### 8. UPDATE TRUCK ORDER STATUS
**Endpoint:** `PUT /api/v1/trucks/updateOrderStatus`  
**Role:** Truck Owner  
**Description:** Toggle your truck's order availability  
**File:** `controllers/truckControllerV1.js`

**Request Body:**
```json
{
  "orderStatus": "unavailable"
}
```

**Success Response (200):**
```json
{
  "message": "truck order status updated successfully"
}
```

---

## Browse Menu

### 9. VIEW TRUCK'S MENU
**Endpoint:** `GET /api/v1/menuItem/truck/:truckId`  
**Role:** Customer (Public)  
**Description:** View all available menu items for a specific truck  
**File:** `controllers/menuControllerV1.js`

**Success Response (200):**
```json
[
  {
    "itemId": 1,
    "truckId": 5,
    "name": "Beef Burger",
    "description": "Delicious beef burger with cheese",
    "price": 45.99,
    "category": "Main Course",
    "status": "available",
    "createdAt": "2025-11-18T10:30:00.000Z"
  }
]
```

---

### 10. SEARCH MENU BY CATEGORY
**Endpoint:** `GET /api/v1/menuItem/truck/:truckId/category/:category`  
**Role:** Customer (Public)  
**Description:** Search menu items by category for a specific truck  
**File:** `controllers/menuControllerV1.js`

**Success Response (200):**
```json
[
  {
    "itemId": 1,
    "truckId": 5,
    "name": "Beef Burger",
    "description": "Delicious beef burger with cheese",
    "price": 45.99,
    "category": "Main Course",
    "status": "available",
    "createdAt": "2025-11-18T10:30:00.000Z"
  }
]
```

---

## Cart Management

### 11. ADD ITEM TO CART
**Endpoint:** `POST /api/v1/cart/new`  
**Role:** Customer  
**Description:** Add a menu item to your cart  
**File:** `controllers/cartControllerV1.js`

**Request Body:**
```json
{
  "itemId": 1,
  "quantity": 2,
  "price": 45.99
}
```

**Success Response (200):**
```json
{
  "message": "item added to cart successfully"
}
```

**Error Response (400):**
```json
{
  "message": "Cannot order from multiple trucks"
}
```

---

### 12. VIEW CART
**Endpoint:** `GET /api/v1/cart/view`  
**Role:** Customer  
**Description:** View all items in your shopping cart  
**File:** `controllers/cartControllerV1.js`

**Success Response (200):**
```json
[
  {
    "cartId": 1,
    "userId": 1,
    "itemId": 1,
    "itemName": "Beef Burger",
    "price": 45.99,
    "quantity": 2
  }
]
```

---

### 13. UPDATE CART ITEM QUANTITY
**Endpoint:** `PUT /api/v1/cart/edit/:cartId`  
**Role:** Customer  
**Description:** Update quantity of an item in your cart  
**File:** `controllers/cartControllerV1.js`

**Request Body:**
```json
{
  "quantity": 3
}
```

**Success Response (200):**
```json
{
  "message": "cart updated successfully"
}
```

---

### 14. REMOVE FROM CART
**Endpoint:** `DELETE /api/v1/cart/delete/:cartId`  
**Role:** Customer  
**Description:** Remove an item from your cart  
**File:** `controllers/cartControllerV1.js`

**Success Response (200):**
```json
{
  "message": "item removed from cart successfully"
}
```

---

## Order Management

### 15. PLACE ORDER
**Endpoint:** `POST /api/v1/order/new`  
**Role:** Customer  
**Description:** Place an order from your cart  
**File:** `controllers/orderControllerV1.js`

**Request Body:**
```json
{
  "scheduledPickupTime": "2025-12-03T14:30:00.000Z"
}
```

**Success Response (200):**
```json
{
  "message": "order placed successfully"
}
```

**Error Response (400):**
```json
{
  "error": "Cannot order from multiple trucks"
}
```

---

### 16. VIEW MY ORDERS
**Endpoint:** `GET /api/v1/order/myOrders`  
**Role:** Customer  
**Description:** View all your past and current orders  
**File:** `controllers/orderControllerV1.js`

**Success Response (200):**
```json
[
  {
    "orderId": 15,
    "userId": 3,
    "truckId": 5,
    "truckName": "Tasty Tacos Truck",
    "orderStatus": "pending",
    "totalPrice": 106.98,
    "scheduledPickupTime": "2025-11-19T14:30:00.000Z",
    "estimatedEarliestPickup": "2025-11-19T14:00:00.000Z",
    "createdAt": "2025-11-19T01:45:00.000Z"
  }
]
```

---

### 17. VIEW ORDER DETAILS (Customer)
**Endpoint:** `GET /api/v1/order/details/:orderId`  
**Role:** Customer  
**Description:** View full details of a specific order including items  
**File:** `controllers/orderControllerV1.js`

**Success Response (200):**
```json
{
  "orderId": 15,
  "truckName": "Tasty Tacos Truck",
  "orderStatus": "pending",
  "totalPrice": 106.98,
  "scheduledPickupTime": "2025-11-19T14:30:00.000Z",
  "estimatedEarliestPickup": "2025-11-19T14:00:00.000Z",
  "createdAt": "2025-11-19T01:45:00.000Z",
  "items": [
    {
      "itemName": "Beef Burger",
      "quantity": 2,
      "price": 45.99
    }
  ]
}
```

---

### 18. VIEW TRUCK ORDERS
**Endpoint:** `GET /api/v1/order/truckOrders`  
**Role:** Truck Owner  
**Description:** View all orders placed for your truck  
**File:** `controllers/orderControllerV1.js`

**Success Response (200):**
```json
[
  {
    "orderId": 15,
    "userId": 3,
    "customerName": "Ahmed Mohamed",
    "orderStatus": "pending",
    "totalPrice": 106.98,
    "scheduledPickupTime": "2025-11-19T14:30:00.000Z",
    "estimatedEarliestPickup": "2025-11-19T14:00:00.000Z",
    "createdAt": "2025-11-19T01:45:00.000Z"
  }
]
```

---

### 19. VIEW ORDER DETAILS (Truck Owner)
**Endpoint:** `GET /api/v1/order/truckOwner/:orderId`  
**Role:** Truck Owner  
**Description:** View full details of a specific order including items (for your truck only)  
**File:** `controllers/orderControllerV1.js`

**Success Response (200):**
```json
{
  "orderId": 15,
  "truckName": "Tasty Tacos Truck",
  "orderStatus": "pending",
  "totalPrice": 106.98,
  "scheduledPickupTime": "2025-11-19T14:30:00.000Z",
  "estimatedEarliestPickup": "2025-11-19T14:00:00.000Z",
  "createdAt": "2025-11-19T01:45:00.000Z",
  "items": [
    {
      "itemName": "Beef Burger",
      "quantity": 2,
      "price": 45.99
    }
  ]
}
```

---

### 20. UPDATE ORDER STATUS
**Endpoint:** `PUT /api/v1/order/updateStatus/:orderId`  
**Role:** Truck Owner  
**Description:** Update status of an order for your truck  
**File:** `controllers/orderControllerV1.js`

**Request Body:**
```json
{
  "orderStatus": "preparing",
  "estimatedEarliestPickup": "2025-12-03 14:00:00"
}
```

**Valid Order Statuses:** `pending`, `preparing`, `ready`, `completed`, `cancelled`

**Success Response (200):**
```json
{
  "message": "order status updated successfully"
}
```

---

## API Integration

All endpoints are mounted under `/api/v1/` prefix in `routes/v1Routes.js`.

### Route File Structure:
```
milestoneBackend/
├── routes/
│   └── v1Routes.js          (Main V1 route handler)
├── controllers/
│   ├── menuControllerV1.js  (Menu endpoints)
│   ├── truckControllerV1.js (Truck endpoints)
│   ├── cartControllerV1.js  (Cart endpoints)
│   └── orderControllerV1.js (Order endpoints)
├── middleware/
│   └── auth.js              (JWT authentication)
└── config/
    └── database.js          (Knex configuration)
```

---

## Authentication

### Obtaining a Token:
1. Register: `POST /api/users/register`
2. Login: `POST /api/users/login`
3. Use the returned token in the `Authorization` header:
```
Authorization: Bearer <your_jwt_token>
```

### Protected Endpoints:
All truck owner and customer endpoints require authentication:
- Menu item management (Truck Owner)
- Cart management (Customer)
- Order management (Customer & Truck Owner)
- Truck information (Truck Owner)

### Public Endpoints:
- `GET /api/v1/trucks/view`
- `GET /api/v1/menuItem/truck/:truckId`
- `GET /api/v1/menuItem/truck/:truckId/category/:category`

---

## Error Responses

### Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized (not logged in)
- `403` - Forbidden (not authorized)
- `404` - Not Found
- `500` - Internal Server Error

### Error Response Format:
```json
{
  "error": "Error message describing what went wrong"
}
```

---

## Testing the Endpoints

### Using curl:
```bash
# Get available trucks
curl http://localhost:3000/api/v1/trucks/view

# Get menu for a truck (requires authentication)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/v1/menuItem/view
```

### Using Postman/Thunder Client:
1. Set method to appropriate HTTP method (GET, POST, PUT, DELETE)
2. Set URL to the endpoint
3. For protected endpoints, add Authorization header with Bearer token
4. For POST/PUT requests, set Content-Type to `application/json`
5. Provide request body as JSON (if required)

---

## Summary

✅ **Total Endpoints Implemented: 20**
- Menu Item Management: 5 endpoints
- Truck Management: 3 endpoints  
- Browse Menu: 2 endpoints
- Cart Management: 4 endpoints
- Order Management: 6 endpoints

All endpoints follow the specifications in ProjectMilestone3.pdf and are fully integrated with the database, authentication, and error handling.
