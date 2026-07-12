# api.md

# API Overview

The API follows a RESTful design and uses JSON for all request and response payloads. Authentication is handled with JWT access tokens. Public endpoints allow browsing the catalog, while authenticated endpoints support personalization and shopping features. Admin-only endpoints manage the product catalog.

**Base URL**

```
/api/v1
```

---

# Authentication

## Public

### POST /auth/register

Create a new user account.

### POST /auth/login

Authenticate a user and return a JWT access token.

### GET /auth/me

**Auth:** Logged-in

Returns the currently authenticated user's profile.

### PUT /auth/profile

**Auth:** Logged-in

Update user profile information.

---

# Brands

### GET /brands

**Auth:** Public

Return all skincare brands.

### GET /brands/:id

**Auth:** Public

Return details for a specific brand and its products.

---

# Categories

### GET /categories

**Auth:** Public

Return all product categories.

### GET /categories/:id/products

**Auth:** Public

Return products within a category.

---

# Products

### GET /products

**Auth:** Public

Retrieve products with optional query parameters.

Supported filters:

* search
* brand
* category
* skinType
* concern
* minPrice
* maxPrice
* sort
* page
* limit

---

### GET /products/:id

**Auth:** Public

Return detailed information for a single product.

---

### GET /products/featured

**Auth:** Public

Return featured products for the home page.

---

### GET /products/recommended

**Auth:** Logged-in

Return personalized product recommendations based on the user's latest quiz result.

---

# Quiz

### POST /quiz

**Auth:** Logged-in

Submit quiz answers and generate personalized recommendations.

Request body:

* skinType
* concerns
* sensitivity
* budget

Response:

* recommendation summary
* recommended products
* recommendation reasons

---

### GET /quiz/latest

**Auth:** Logged-in

Return the user's most recent quiz result.

---

# Wishlist

### GET /wishlist

**Auth:** Logged-in

Return all saved wishlist items.

---

### POST /wishlist

**Auth:** Logged-in

Add a product to the wishlist.

Request body:

```
productId
```

---

### DELETE /wishlist/:productId

**Auth:** Logged-in

Remove a product from the wishlist.

---

# Cart

### GET /cart

**Auth:** Logged-in

Return the current shopping cart.

---

### POST /cart

**Auth:** Logged-in

Add an item to the cart.

Request body:

```
productId
quantity
```

---

### PATCH /cart/:productId

**Auth:** Logged-in

Update product quantity.

---

### DELETE /cart/:productId

**Auth:** Logged-in

Remove an item from the cart.

---

### DELETE /cart

**Auth:** Logged-in

Clear the entire cart.

---

# Orders

### POST /orders

**Auth:** Logged-in

Create a new demo order from the current cart.

Request includes:

* shipping name
* address
* phone

Response:

* order summary
* order ID
* confirmation message

---

### GET /orders

**Auth:** Logged-in

Return all orders belonging to the authenticated user.

---

### GET /orders/:id

**Auth:** Logged-in

Return details for a specific order.

---

# Admin

All admin endpoints require:

**Auth:** Admin

---

## Products

### GET /admin/products

List all products.

### POST /admin/products

Create a new product.

### PUT /admin/products/:id

Update an existing product.

### DELETE /admin/products/:id

Delete a product.

---

## Brands

### GET /admin/brands

List brands.

### POST /admin/brands

Create a brand.

### PUT /admin/brands/:id

Update a brand.

### DELETE /admin/brands/:id

Delete a brand.

---

## Categories

### GET /admin/categories

List categories.

### POST /admin/categories

Create a category.

### PUT /admin/categories/:id

Update a category.

### DELETE /admin/categories/:id

Delete a category.

---

## Orders

### GET /admin/orders

View all demo orders.

### PATCH /admin/orders/:id/status

Update order status.

Supported values:

* Pending
* Confirmed
* Delivered

---

# Response Format

Successful responses:

```json
{
  "success": true,
  "data": {}
}
```

Validation errors:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

Server errors:

```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

# Authorization Levels

| Endpoint Group               | Public | Logged-in | Admin |
| ---------------------------- | :----: | :-------: | :---: |
| Authentication               |    ✓   |     ✓     |       |
| Brands                       |    ✓   |           |       |
| Categories                   |    ✓   |           |       |
| Products                     |    ✓   |           |       |
| Personalized Recommendations |        |     ✓     |       |
| Quiz                         |        |     ✓     |       |
| Wishlist                     |        |     ✓     |       |
| Cart                         |        |     ✓     |       |
| Orders                       |        |     ✓     |       |
| Admin Products               |        |           |   ✓   |
| Admin Brands                 |        |           |   ✓   |
| Admin Categories             |        |           |   ✓   |
| Admin Orders                 |        |           |   ✓   |

---

# Notes

* API versioning uses `/api/v1` to make future evolution easier.
* JWT authentication protects all user-specific and admin endpoints.
* Recommendation logic runs when a quiz is submitted and stores the resulting product IDs for fast retrieval.
* Product search and filtering should support pagination to keep responses efficient as the catalog grows.
* Since this is a portfolio/demo project, checkout is simulated: orders are created without integrating a live payment gateway.
