# security.md

# Security Overview

This project is a portfolio/demo application, so security should follow modern best practices while avoiding unnecessary enterprise-level complexity. The goal is to demonstrate secure application design and awareness of common web vulnerabilities.

---

# Authentication

## Method

* JWT-based authentication
* Passwords hashed using bcrypt (or Argon2 if preferred)
* Short-lived access tokens
* Store tokens in secure, HttpOnly cookies (preferred) or securely managed client storage for demo purposes

---

# Authorization

Two user roles:

### User

Can:

* View products
* Complete the skincare quiz
* Manage wishlist
* Manage shopping cart
* Place demo orders
* View personal profile and order history

### Admin

Can additionally:

* Create products
* Edit products
* Delete products
* Manage brands
* Manage categories
* View all demo orders
* Update order status

Role checks should be enforced on every protected API endpoint.

---

# Password Security

Requirements:

* Minimum 8 characters
* Store only hashed passwords
* Never store plain-text passwords
* Never expose password hashes in API responses

---

# Data Requiring Protection

## Sensitive

* Password hashes
* JWT tokens
* User profile information
* Shipping address
* Phone number
* Email address

## Non-sensitive

* Product catalog
* Brands
* Categories
* Product descriptions
* Product images

---

# API Security

* Validate all request payloads
* Sanitize user input
* Reject malformed requests
* Return generic server error messages
* Never expose stack traces to clients

---

# Database Security

* Use Prisma ORM to avoid SQL injection
* Enforce foreign key constraints
* Use unique indexes where appropriate
* Restrict database credentials through environment variables
* Never commit database credentials to source control

---

# Frontend Security

* Escape dynamic content to reduce XSS risk
* Validate forms on both client and server
* Use HTTPS in production deployments
* Avoid exposing secrets in frontend code
* Keep environment variables separate for development and production

---

# File Uploads

Version 1 does not allow user file uploads.

Product images will be referenced using URLs or pre-seeded assets.

---

# Rate Limiting

Apply lightweight rate limiting to:

* Login endpoint
* Registration endpoint
* Quiz submission endpoint

This helps reduce abuse while remaining simple enough for a demo application.

---

# Logging

Log:

* Authentication events
* Failed login attempts
* Product management actions
* Order creation
* Server errors

Do not log:

* Passwords
* JWT tokens
* Personal user data
* Sensitive request payloads

---

# Environment Variables

Keep the following outside the codebase:

* Database connection string
* JWT secret
* Application port
* Frontend URL (for CORS)
* Admin seed credentials (if used)

Provide a `.env.example` file so contributors know which variables are required.

---

# CORS Policy

Allow requests only from trusted frontend origins.

Example:

* Local development frontend
* Production deployment URL

Reject requests from unknown origins.

---

# Dependency Security

* Keep dependencies up to date
* Remove unused packages
* Regularly audit dependencies for known vulnerabilities
* Pin major package versions where practical for stability

---

# Deferred for Version 1

The following are intentionally out of scope for this portfolio project:

* Multi-factor authentication (MFA)
* OAuth (Google, GitHub, Apple, etc.)
* Refresh token rotation
* Advanced intrusion detection
* Web Application Firewall (WAF)
* Distributed rate limiting
* Audit trails with immutable logs
* Encryption of sensitive fields at the database level
* Real payment gateway security (PCI DSS compliance)
* Session management across multiple devices
* Security event monitoring and alerting

---

# Security Goals

The application should demonstrate:

* Secure password storage
* Role-based access control
* Protected API endpoints
* Input validation and sanitization
* Safe database access through an ORM
* Proper handling of authentication tokens
* Environment-based configuration
* Awareness of common web security risks without unnecessary complexity for a portfolio-scale project
