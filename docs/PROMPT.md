You are an expert frontend engineer and UX designer.

Build a complete, production-quality frontend for a premium multi-brand skincare e-commerce application based on the following requirements.

The frontend should be fully functional with realistic demo data, polished animations, responsive layouts, and excellent UX. The application should feel like a modern skincare brand rather than a generic online store.

Do not ask for clarification. Make reasonable UI decisions while following the requirements below.

==================================================
PROJECT OVERVIEW
==================================================

Application Type:
Multi-brand skincare e-commerce platform.

Primary Goal:
Help users discover skincare products and receive personalized recommendations through a short skincare quiz before purchasing.

This is a portfolio-quality application.

==================================================
DESIGN SYSTEM
==================================================

Create a luxurious, calm, modern aesthetic.

Primary Color
Olive Green

Secondary Color
Warm Beige

Accent
Soft Sage Green

Neutrals
White
Light Gray
Dark Charcoal

The UI should feel:

• clean
• premium
• minimal
• soft
• spacious
• elegant

Avoid:
• clutter
• excessive gradients
• harsh shadows
• bright colors
• heavy borders

Use:

• rounded cards
• soft shadows
• large product images
• generous spacing
• elegant typography
• smooth transitions
• subtle hover animations

The entire application must be fully responsive across desktop, tablet, and mobile devices.

==================================================
GLOBAL LAYOUT
==================================================

Include:

Sticky navigation bar

Navigation links:

Home

Shop

Recommendations

Wishlist

Cart

Profile

Admin (visible only for admin users)

Search bar

User avatar/menu

Footer containing:

About

Categories

Brands

Newsletter signup

Social icons

Copyright

==================================================
HOME PAGE
==================================================

Hero section

Large skincare banner

Call-to-action button

Featured collections

Best sellers

Shop by category

Featured brands

Benefits section

Examples:

Dermatologist inspired

Cruelty Free

Natural Ingredients

Fast Delivery

Customer testimonials

Newsletter signup

==================================================
PRODUCT LISTING
==================================================

Responsive product grid.

Each product card contains:

Image

Brand

Product name

Category

Price

Rating

Skin type badges

Quick Add to Cart

Wishlist button

Clicking a card opens Product Details.

Filtering:

Brand

Category

Skin Type

Concern

Ingredients

Price Range

Sorting:

Newest

Price

Highest Rated

Popularity

Search should filter products instantly.

==================================================
PRODUCT DETAILS
==================================================

Large image gallery

Brand

Category

Price

Rating

Description

Ingredients

Benefits

Suitable skin types

Stock status

Quantity selector

Add to Cart

Wishlist

Related products

==================================================
AUTHENTICATION
==================================================

Pages:

Login

Register

Forgot Password

Keep forms clean and modern.

Provide validation states.

==================================================
PERSONALIZED QUIZ
==================================================

Build a beautiful multi-step quiz.

Questions:

Skin Type

(Oily, Dry, Combination, Normal)

Primary Concerns

(Acne, Pigmentation, Aging, Dryness, Redness)

Sensitivity

(Low, Medium, High)

Budget

Low

Medium

Premium

Display a progress indicator.

After completion:

Generate personalized recommendations using demo logic.

==================================================
RECOMMENDATIONS PAGE
==================================================

Display:

Recommended products

Recommendation score (or match percentage)

Reason each product was recommended

Quick Add to Cart

Retake Quiz button

==================================================
WISHLIST
==================================================

Display saved products.

Allow:

Remove

Move to Cart

Empty state illustration

==================================================
SHOPPING CART
==================================================

Allow:

Add items

Remove items

Increase quantity

Decrease quantity

Order summary

Subtotal

Estimated total

Proceed to Demo Checkout

==================================================
CHECKOUT
==================================================

Simple three-step experience.

Step 1

Shipping Information

Step 2

Order Summary

Step 3

Order Confirmation

Display a success animation after completing the order.

No real payment integration.

==================================================
PROFILE
==================================================

Sections:

Personal Information

Saved Quiz Results

Wishlist

Order History

Editable profile

==================================================
ADMIN DASHBOARD
==================================================

Admin should manage demo data.

Dashboard Overview

Products

Brands

Categories

Orders

Create

Edit

Delete

operations for products, brands, and categories.

==================================================
STATE MANAGEMENT
==================================================

Keep state management simple and appropriate for a portfolio project.

Maintain shared application state for:

Current user

Authentication status

Shopping cart

Wishlist

Quiz results

Filters

Search

Theme (if implemented)

Persist cart, wishlist, and quiz results across page refreshes using browser storage.

==================================================
ANIMATIONS
==================================================

Use subtle animations throughout.

Examples:

Page transitions

Card hover

Button hover

Loading skeletons

Fade-in sections

Toast notifications

Quiz transitions

Cart updates

Success confirmation animation

Animations should enhance the experience without feeling distracting.

==================================================
ACCESSIBILITY
==================================================

Ensure:

Keyboard navigation

Visible focus states

Semantic HTML

Accessible forms

Sufficient color contrast

Alt text for images

Responsive typography

==================================================
DEMO DATA
==================================================

Create realistic demo data including:

8–10 skincare brands

75–100 skincare products

Categories:

Cleanser

Serum

Moisturizer

Sunscreen

Toner

Eye Cream

Each product should include:

Brand

Price

Images

Ingredients

Benefits

Skin types

Concerns

Ratings

Description

==================================================
USER EXPERIENCE
==================================================

The application should feel polished from the first interaction.

Prioritize:

Fast navigation

Clear visual hierarchy

Minimal cognitive load

Premium shopping experience

Elegant whitespace

Smooth onboarding

Professional micro-interactions

==================================================
FINAL EXPECTATION
==================================================

Deliver a complete frontend that is visually impressive, responsive, accessible, and portfolio-ready. All screens should be interconnected with realistic navigation and demo data, requiring no additional clarification before implementation.