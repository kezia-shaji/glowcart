# db_er.md

# Database Overview

The database is designed for a portfolio-scale e-commerce application with personalized skincare recommendations. The schema is normalized to avoid duplicated product and brand data while remaining straightforward to implement with Prisma and PostgreSQL.

---

# Entity Relationship Diagram (Plain Text)

```
User
 ├── has many Orders
 ├── has many WishlistItems
 ├── has one QuizResult
 └── has many CartItems

Brand
 └── has many Products

Category
 └── has many Products

Product
 ├── belongs to Brand
 ├── belongs to Category
 ├── has many ProductImages
 ├── has many CartItems
 ├── has many WishlistItems
 └── has many OrderItems

Order
 ├── belongs to User
 └── has many OrderItems

OrderItem
 ├── belongs to Order
 └── belongs to Product

CartItem
 ├── belongs to User
 └── belongs to Product

WishlistItem
 ├── belongs to User
 └── belongs to Product

QuizResult
 └── belongs to User
```

---

# Tables

## User

| Field        | Type              |
| ------------ | ----------------- |
| id           | UUID              |
| fullName     | String            |
| email        | String            |
| passwordHash | String            |
| avatar       | String (optional) |
| role         | USER / ADMIN      |
| createdAt    | Timestamp         |
| updatedAt    | Timestamp         |

### Indexes

* email (Unique)
* role

---

## Brand

| Field       | Type      |
| ----------- | --------- |
| id          | UUID      |
| name        | String    |
| logo        | String    |
| description | Text      |
| createdAt   | Timestamp |

### Indexes

* name (Unique)

---

## Category

| Field | Type   |
| ----- | ------ |
| id    | UUID   |
| name  | String |

### Indexes

* name (Unique)

Examples:

* Cleanser
* Serum
* Moisturizer
* Toner
* Sunscreen

---

## Product

| Field          | Type      |
| -------------- | --------- |
| id             | UUID      |
| brandId        | UUID      |
| categoryId     | UUID      |
| name           | String    |
| description    | Text      |
| price          | Decimal   |
| stock          | Integer   |
| ingredients    | JSON      |
| skinTypes      | JSON      |
| concerns       | JSON      |
| benefits       | JSON      |
| rating         | Decimal   |
| imageThumbnail | String    |
| featured       | Boolean   |
| createdAt      | Timestamp |
| updatedAt      | Timestamp |

### Indexes

* brandId
* categoryId
* featured
* price
* rating
* Full-text index on product name and description (if supported)

---

## ProductImage

| Field        | Type    |
| ------------ | ------- |
| id           | UUID    |
| productId    | UUID    |
| imageUrl     | String  |
| displayOrder | Integer |

### Indexes

* productId

---

## CartItem

| Field     | Type    |
| --------- | ------- |
| id        | UUID    |
| userId    | UUID    |
| productId | UUID    |
| quantity  | Integer |

### Constraints

Unique:

(userId, productId)

Indexes:

* userId
* productId

---

## WishlistItem

| Field     | Type |
| --------- | ---- |
| id        | UUID |
| userId    | UUID |
| productId | UUID |

### Constraints

Unique:

(userId, productId)

Indexes:

* userId
* productId

---

## Order

| Field           | Type                                 |
| --------------- | ------------------------------------ |
| id              | UUID                                 |
| userId          | UUID                                 |
| subtotal        | Decimal                              |
| total           | Decimal                              |
| status          | Enum (Pending, Confirmed, Delivered) |
| shippingName    | String                               |
| shippingAddress | Text                                 |
| shippingPhone   | String                               |
| createdAt       | Timestamp                            |

### Indexes

* userId
* status
* createdAt

---

## OrderItem

| Field     | Type    |
| --------- | ------- |
| id        | UUID    |
| orderId   | UUID    |
| productId | UUID    |
| quantity  | Integer |
| unitPrice | Decimal |

### Indexes

* orderId
* productId

---

## QuizResult

| Field               | Type      |
| ------------------- | --------- |
| id                  | UUID      |
| userId              | UUID      |
| skinType            | Enum      |
| concerns            | JSON      |
| sensitivity         | Enum      |
| budget              | Enum      |
| recommendedProducts | JSON      |
| completedAt         | Timestamp |

### Indexes

* userId (Unique)

---

# Recommendation Strategy

For the portfolio demo, recommendations will be generated using rule-based matching rather than machine learning.

Each product includes metadata such as:

* Supported skin types
* Target skin concerns
* Ingredient list
* Price range
* Category

After a user completes the quiz, the application scores products based on how well they match the user's responses. The highest-scoring products are stored in `recommendedProducts` for quick retrieval and displayed with a brief explanation of why they were recommended.

---

# Seed Data

Populate the database with:

* 8–10 skincare brands
* 6 product categories
* 75–100 products
* 2 admin accounts
* 10 demo user accounts
* Realistic quiz scenarios
* Sample orders, wishlists, and carts

This provides enough data to demonstrate search, filtering, personalized recommendations, and admin CRUD operations without making the project unnecessarily large.
