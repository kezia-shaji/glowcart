# design.md

## Design Vision

Create a premium, calming shopping experience that reflects the skincare industry. The interface should feel clean, natural, and trustworthy while keeping product discovery effortless.

---

# Design Language

## Color Palette

### Primary

* Olive Green (#556B2F) – Primary buttons, highlights, navigation accents

### Secondary

* Warm Beige (#F5EEDC) – Backgrounds and cards

### Accent

* Sage Green (#A3B18A)

### Neutral

* White (#FFFFFF)
* Soft Gray (#F7F7F7)
* Dark Charcoal (#2F2F2F)

Use beige as the dominant background with olive green for calls to action, navigation, and interactive elements to create a balanced, elegant contrast.

---

# Typography

Headings

* Elegant serif font (e.g., Playfair Display)

Body

* Clean sans-serif font (e.g., Inter or Poppins)

Hierarchy

* Large hero headings
* Medium section titles
* Comfortable paragraph spacing
* Clear button labels

---

# UI Components

* Rounded buttons (12–16px radius)
* Rounded product cards
* Soft shadows
* Large product imagery
* Minimal borders
* Spacious layouts
* Consistent iconography
* Smooth hover and transition animations
* Fully responsive design

---

# Key Screens

## 1. Landing Page

Sections:

* Hero banner
* Featured skincare collections
* Shop by category
* Best sellers
* Featured brands
* Why choose us
* Customer testimonials
* Newsletter signup
* Footer

---

## 2. Authentication

* Login
* Register
* Forgot Password

Simple and distraction-free.

---

## 3. Personalized Quiz

Questions include:

* Skin type
* Main skin concerns
* Sensitivity level
* Preferred product categories
* Budget

Final step:
Generate personalized recommendations.

---

## 4. Product Listing

Features:

* Grid layout
* Search bar
* Filter sidebar
* Sorting options
* Pagination or infinite scrolling

---

## 5. Product Details

Display:

* Product gallery
* Brand
* Price
* Ingredients
* Benefits
* Skin compatibility
* Reviews (demo/static)
* Related products
* Add to Cart
* Add to Wishlist

---

## 6. Recommendations Page

Shows:

* Personalized product collection
* Match percentage or recommendation score
* Explanation of why each product matches the user's quiz responses
* Quick add-to-cart actions

---

## 7. Wishlist

* Saved products
* Remove item
* Move to cart

---

## 8. Shopping Cart

Features:

* Quantity adjustment
* Remove item
* Order summary
* Estimated total
* Proceed to demo checkout

---

## 9. Demo Checkout

Steps:

1. Shipping information
2. Order summary
3. Confirmation screen

No live payment processing.

---

## 10. User Profile

Sections:

* Personal information
* Saved quiz results
* Wishlist
* Demo order history

---

## 11. Admin Dashboard

Purpose:
Manage the demo catalog.

Features:

* Dashboard overview
* Add product
* Edit product
* Delete product
* Manage brands
* View demo orders

---

# Primary User Flow

Landing Page

→ Browse Products

→ Product Details

→ Take Personalized Quiz (optional but encouraged)

→ Receive Personalized Recommendations

→ Add Products to Cart

→ Demo Checkout

→ Order Confirmation

Users can also:

Landing Page

→ Login/Register

→ Wishlist

→ Profile

---

# Responsive Behavior

### Desktop

* Multi-column product grid
* Persistent filter sidebar
* Full navigation bar

### Tablet

* Two-column layouts where appropriate
* Collapsible filters
* Simplified spacing

### Mobile

* Bottom navigation for primary actions
* Drawer menu
* Full-width buttons
* Single-column product layout
* Sticky "Add to Cart" button on product pages

---

# Micro-interactions

* Smooth page transitions
* Button hover animations
* Card lift on hover
* Loading skeletons
* Toast notifications for cart and wishlist actions
* Animated progress indicator during the skincare quiz
* Subtle success animation after completing checkout

---

# Accessibility

* WCAG-compliant color contrast
* Keyboard-accessible navigation
* Clear focus states
* Semantic HTML
* Alt text for product images
* Screen-reader-friendly forms
* Responsive text sizing
