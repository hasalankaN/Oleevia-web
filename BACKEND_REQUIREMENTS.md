# Oleeviya Clothing — Backend Requirements & Architecture Guide

This document describes everything required to build and connect a production backend for **Oleeviya Clothing** (`Oleevia-web`), based on the current Next.js frontend, Zustand store (`store/storefrontStore.ts`), TypeScript models (`types/product.ts`), and Admin/Customer UI views.

---

## 1. Current Frontend State (What Already Exists)

Currently, the application runs in **client-side demo mode** using **Zustand + `localStorage`** (`oleevia-storefront-v1` in `store/storefrontStore.ts`) and static seed data (`data/products.ts`).

### Existing Frontend Routes
- **Customer Storefront (`/customer/*`)**
  - `/customer` — Home (Story highlights, hero, curated collections, new arrivals, lookbook, our story)
  - `/customer/new-arrivals` — Full catalog with search & category filter
  - `/customer/collections` — Category collections view
  - `/customer/products/[id]` — Dedicated product detail page (1 Main + 4 Gallery images, fabric info, optional description images, direct "Place Order Now", "Add to Bag", Wishlist, and "You May Also Like")
  - `/customer/wishlist` — Saved wishlist page (+ `WishlistDrawer` overlay)
  - `/customer/bag` — Shopping bag & checkout form (+ `CartDrawer` overlay)
  - `/customer/orders` — Guest Order ID tracking & logged-in customer order history with 5-stage progress stepper
  - `/customer/account` — Optional customer sign-in / registration / profile
  - `/customer/lookbook`, `/customer/our-story` — Editorial pages
- **Admin Portal (`/admin/*`)**
  - `/admin/dashboard` — KPI summary (Revenue, Active Orders, Categories, Products) & recent orders
  - `/admin/categories` — Create, edit, delete categories & toggle `featured`
  - `/admin/products` — Create, edit, delete products with **1 Main + 4 Gallery images**, **optional Description images**, and per-size stock counts
  - `/admin/stock` — Dedicated Inventory & Stock Management view (filter `In Stock` / `Low Stock` / `Out of Stock`, adjust per-size quantities, bulk `Add Stock` / `Set Exact`)
  - `/admin/orders` — Filter/search orders, inspect payment methods & bank transfer slips, accept/reject orders, and update 5-stage tracking status & timeline notes
  - `/admin/stories` — Create, edit, delete Story Highlights
  - `/admin/app-management` — Toggle Christmas snowfall theme, snow intensity, holiday banner text, and default currency
- **Existing Network / Auth Scaffolding**
  - `utils/axios.ts` — Axios instance configured with `process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.BASE_URL`
  - `store/authStore.ts`, `types/dto/auth.dto.ts`, `types/dto/user.dto.ts`, `types/user.ts`, `schemas/user.schema.ts` — Admin user/auth DTO scaffolding

---

## 2. Recommended Tech Stack

- **Backend API:** Next.js Route Handlers (`app/api/*`) or standalone Node.js (Express / NestJS / Fastify) matching `NEXT_PUBLIC_API_BASE_URL`
- **Database:** PostgreSQL with **Prisma ORM** (or Drizzle ORM)
- **File / Image Storage:** Cloudinary, AWS S3, or Cloudflare R2 (for product, category, and story images)
- **Authentication:** JWT with HTTP-only cookies (or NextAuth / Auth.js) separating **Admin** and **Customer** roles
- **Email / Notifications (Optional):** Resend / Nodemailer / SMS gateway for order confirmation & tracking updates

---

## 3. Database Schema (Required Models & Fields)

### 3.1 `Category`
Matches `CategoryItem` in `types/product.ts`:
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string (UUID / CUID)` | Yes | Primary key |
| `name` | `string` | Yes | Unique display name (e.g. `"Evening"`, `"Dresses"`, `"Silk Sets"`) |
| `slug` | `string` | Yes | Unique URL slug (auto-generated from `name`) |
| `tag` | `string` | Yes | Editorial label (e.g. `"01 / Soirée"`) |
| `subtitle` | `string` | No | Short description shown in admin/collections |
| `image` | `string (URL)` | Yes | Category cover image URL |
| `featured` | `boolean` | Yes | Default `true`; controls Home Curated Collections visibility |
| `createdAt` / `updatedAt` | `DateTime` | Yes | Timestamps |

### 3.2 `Product`
Matches `Product` in `types/product.ts` and `AdminProductsView.tsx`:
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `int / string` | Yes | Primary key (currently numeric `id` in routes `/customer/products/[id]`) |
| `name` | `string` | Yes | Full product title |
| `mobileName` | `string` | No | Optional shorter name for mobile cards |
| `categoryId` / `category` | `string` | Yes | Foreign key to `Category` (or category name/relation) |
| `price` | `number (Decimal)` | Yes | Price in USD |
| `priceLKR` | `number (Int)` | Yes | Price in LKR (currently `Math.round(price * 300)`) |
| `fabric` | `string` | Yes | Fabric composition (e.g. `"100% Mulberry Silk Charmeuse"`) |
| `description` | `string (Text)` | Yes | Full product description |
| `image1` | `string (URL)` | Yes | **1 Main Image** |
| `image2` | `string (URL)` | Yes | Secondary hover image (auto-synced to `galleryImages[0] \|\| image1`) |
| `galleryImages` | `string[] (JSON)` | No | **Up to 4 additional gallery image URLs** |
| `descriptionImages` | `string[] (JSON)` | No | **Optional editorial/detail images** rendered under Description |
| `sizes` | `string[]` | Yes | Per-item custom sizes (e.g. `["XS", "S", "M", "L"]`, `["S", "M", "L", "XL"]`, or `["Free Size"]`) |
| `stockBySize` | `JSON (Record<string, number>)` | Yes | Per-size inventory counts keyed by each item's `sizes` (`number >= 0`); total `0` marks product as Out of Stock |
| `isActive` | `boolean` | Recommended | Soft-delete / archive support |
| `createdAt` / `updatedAt` | `DateTime` | Yes | Timestamps |

### 3.3 `StoryHighlight`
Matches `StoryHighlight` in `types/product.ts`:
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | Yes | Primary key |
| `label` | `string` | Yes | Short label below story ring (e.g. `"New In"`) |
| `title` | `string` | Yes | Full story overlay headline |
| `caption` | `string` | Yes | Story overlay caption |
| `image` | `string (URL)` | Yes | Full-screen story background image |
| `thumb` | `string (URL)` | Yes | Circular ring thumbnail image |
| `targetCategory` | `string` | Yes | `"All"` or a category name |
| `createdAt` | `DateTime` | Yes | Timestamp |

### 3.4 `Customer`
Matches `CustomerAccount` in `types/product.ts`:
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | Yes | Primary key |
| `name` | `string` | Yes | Customer full name |
| `email` | `string` | Yes | Unique email (normalized lowercase) |
| `phone` | `string` | No | Contact phone number |
| `address` | `string` | No | Default delivery address |
| `passwordHash` | `string` | Recommended | Required for real production customer login |
| `wishlistProductIds` | `number[]` | Optional | Persist customer wishlist server-side |
| `createdAt` / `updatedAt` | `DateTime` | Yes | Timestamps |

### 3.5 `AdminUser`
For securing `/admin/*` (references existing `types/user.ts` and `store/authStore.ts`):
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | Yes | Primary key |
| `name` | `string` | Yes | Admin display name |
| `email` | `string` | Yes | Unique login email |
| `passwordHash` | `string` | Yes | Hashed password (bcrypt / argon2) |
| `role` | `enum` | Yes | `"Admin" \| "Editor" \| "Viewer"` |
| `privileges` | `string[]` | Yes | Permission list (e.g. `["all"]`) |
| `status` | `enum` | Yes | `"active" \| "inactive" \| "pending"` |

### 3.6 `Order`, `OrderItem`, and `OrderTimelineEntry`
Matches `Order` in `types/product.ts`:
| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | Yes | Human-readable Order ID, e.g. `"OLV-2026-1042"` |
| `customerId` | `string` | No | Nullable — **must support Guest Checkout** |
| `customerName` | `string` | Yes | Recipient full name |
| `customerEmail` | `string` | Yes | Used for guest tracking & member order matching |
| `phone` | `string` | Yes | Delivery contact phone |
| `shippingAddress` | `string` | Yes | Full shipping address |
| `totalUSD` | `number (Decimal)` | Yes | Computed server-side from item prices & quantities |
| `totalLKR` | `number (Int)` | Recommended | Snapshot of LKR total at order time |
| `currency` | `enum` | Recommended | `"USD" \| "LKR"` |
| `paymentMethod` | `enum` | Yes | `"Cash on Delivery" \| "Online Bank Transfer" \| "Card"` |
| `paymentStatus` | `enum` | Yes | `"Pending Verification" \| "Verified" \| "Pay on Delivery" \| "Paid" \| "Rejected"` |
| `orderDecision` | `enum` | Yes | `"Pending" \| "Accepted" \| "Rejected"` (admin review before fulfillment) |
| `bankSlipImage` | `string (URL)` | Conditional | Required when `paymentMethod === "Online Bank Transfer"` |
| `status` | `enum` | Yes | `"Order Placed" \| "Atelier Tailoring" \| "Packaging & QC" \| "Dispatched" \| "Delivered"` |
| `trackingCode` | `string` | Yes | Default `"Pending Atelier Dispatch"` |
| `estimatedDelivery` | `string` | Yes | e.g. `"In 3–5 business days"` or specific date |
| `createdAt` | `DateTime` | Yes | Order placement timestamp |

**`OrderItem` (child table / embedded array):**
- `productId`, `productName`, `image1`, `unitPriceUSD`, `unitPriceLKR`, `size` (`"XS" | "S" | "M" | "L"`), `qty`

**`OrderTimelineEntry` (child table / embedded array):**
- `status` (`OrderStatus`), `note` (`string`), `timestamp` (`DateTime` / formatted string)

### 3.7 `AppSettings` & `BankAccountDetail`
Matches `AppSettings` and `BankAccountDetail` in `types/product.ts`:
| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Singleton key (e.g. `"default"`) |
| `christmasThemeEnabled` | `boolean` | Toggle snowfall effect across storefront |
| `snowIntensity` | `enum` | `"gentle" \| "festive" \| "blizzard"` |
| `showHolidayBanner` | `boolean` | Toggle top festive banner |
| `holidayBannerText` | `string` | Banner copy |
| `enabledPaymentMethods` | `PaymentMethod[]` | Active checkout methods (`Cash on Delivery`, `Online Bank Transfer`, `Card`) |
| `defaultCurrency` | `enum` | `"USD" \| "LKR"` |
| `exchangeRateLKR` | `number` | Default `300` |
| `shippingThresholdUSD` | `number` | Default `150` |

**`BankAccountDetail` (table / array):**
- `id`, `bankName`, `branch`, `accountName`, `accountNumber`, `notes` (optional), `active` (`boolean`)

### 3.8 `NewsletterSubscriber`
Matches `StoreFooter.tsx` ("Join the Inner Circle"):
- `id`, `email` (unique), `createdAt`

---

## 4. Media & Image Upload Requirements

Currently `AdminProductsView.tsx` converts uploaded files to base64 Data URLs via `FileReader` + `<canvas>` and stores them in `localStorage`. In production, `localStorage` will hit its ~5MB quota quickly.

**Required Upload Service:**
- **Endpoint:** `POST /api/admin/upload` (Admin protected, `multipart/form-data`)
- **Validation:**
  - Allowed MIME types: `image/jpeg`, `image/png`, `image/webp`
  - Max file size: e.g. `5MB` per image
- **Output:** Returns `{ url: "https://cdn.yourdomain.com/..." }`
- **Used by:**
  - Product Main Image (`1`)
  - Product Gallery Images (`up to 4`)
  - Product Description Optional Images (`0+`)
  - Category Cover Images
  - Story Full Image & Thumbnail

---

## 5. Required REST API Endpoints

### 5.1 Public Storefront Endpoints (Customer)
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/storefront/bootstrap` | Returns active `categories`, `products`, `stories`, and `appSettings` for initial load |
| `GET` | `/api/products` | List products with optional `?category=`, `?search=`, `?limit=` |
| `GET` | `/api/products/:id` | Get single product details (`image1`, `galleryImages`, `descriptionImages`, etc.) + related recommendations |
| `GET` | `/api/categories` | List all categories (with product counts) |
| `GET` | `/api/stories` | List active story highlights |
| `GET` | `/api/settings` | Get public `AppSettings` (holiday theme, banner, currency defaults) |
| `POST` | `/api/newsletter` | Save email from footer "Join the Inner Circle" form |

### 5.2 Orders & Tracking Endpoints (Guest + Customer)
| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/orders` | Create an order from **Bag Checkout** OR **Product Detail "Place Order Now"** with `paymentMethod` (`Cash on Delivery` / `Online Bank Transfer` / `Card`) & `bankSlipImage` (if bank transfer), computing total on backend and generating `OLV-2026-XXXX` |
| `POST` | `/api/orders/upload-slip` | Public/Customer upload endpoint (`multipart/form-data`) for bank transfer slip image before or during order placement |
| `GET` | `/api/orders/track/:orderId` | Public guest tracking lookup by Order ID (e.g. `OLV-2026-1042`) returning status, timeline, items, and delivery details |
| `GET` | `/api/customer/orders` | Authenticated customer's own order history (matched by `customerId` or `customerEmail`) |

### 5.3 Customer Authentication Endpoints (Optional Account)
| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/customer/register` | Create customer account (`name`, `email`, `phone`, `address`, `password`) |
| `POST` | `/api/auth/customer/login` | Sign in customer & issue session cookie / JWT |
| `POST` | `/api/auth/customer/logout` | Clear customer session |
| `GET` | `/api/auth/customer/me` | Return current customer profile |
| `PATCH` | `/api/auth/customer/me` | Update saved phone / shipping address |

### 5.4 Admin Endpoints (Protected — Admin Role Required)
| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/admin/auth/login` | Admin sign-in (integrates with `store/authStore.ts` & `types/dto/auth.dto.ts`) |
| `POST` | `/api/admin/auth/logout` | Admin sign-out |
| `GET` | `/api/admin/dashboard` | Returns KPIs: total revenue, active orders count, category count, product count, recent orders |
| `POST` | `/api/admin/upload` | Upload image file to S3 / Cloudinary / R2 and return CDN URL |
| **Categories** | | |
| `POST` | `/api/admin/categories` | Create category (auto-generate unique `slug`) |
| `PATCH` | `/api/admin/categories/:id` | Update category (if `name` changes, cascade update to products in that category) |
| `DELETE` | `/api/admin/categories/:id` | Delete category (prevent or reassign products if any exist) |
| **Products** | | |
| `POST` | `/api/admin/products` | Create product (`1` main `image1`, up to `4` `galleryImages`, optional `descriptionImages`, `stockBySize`, `price`, `priceLKR`) |
| `PATCH` | `/api/admin/products/:id` | Update product details, images, & stock |
| `DELETE` | `/api/admin/products/:id` | Delete / archive product |
| **Stock / Inventory** | | |
| `GET` | `/api/admin/stock` | List all products with per-size stock levels & filter by `in_stock`, `low_stock`, `out_of_stock` |
| `PATCH` | `/api/admin/stock/:productId` | Set exact per-item sizes & stock (`{ sizes, stockBySize }`) or add/increment stock (`{ mode: "add", deltaBySize }`) |
| **Orders** | | |
| `GET` | `/api/admin/orders` | List all orders with `?status=`, `?decision=Pending`, and `?search=` filters |
| `PATCH` | `/api/admin/orders/:id/review` | Verify receipt/slip (`slipInspected: true` required for bank transfers) & accept/reject order (`orderDecision`: `"Accepted" \| "Rejected"`), updating `paymentStatus` & appending timeline entry |
| `PATCH` | `/api/admin/orders/:id/status` | Update `status` (`OrderStatus`), `trackingCode`, and append a new `OrderTimelineEntry` (blocked past `"Order Placed"` for bank transfers until `orderDecision === "Accepted"`) |
| **Stories** | | |
| `POST` | `/api/admin/stories` | Publish a new story highlight |
| `PATCH` | `/api/admin/stories/:id` | Edit story highlight |
| `DELETE` | `/api/admin/stories/:id` | Remove story highlight |
| **App Management & Bank Accounts** | | |
| `PATCH` | `/api/admin/settings` | Update `christmasThemeEnabled`, `snowIntensity`, `showHolidayBanner`, `holidayBannerText`, `enabledPaymentMethods`, default currency |
| `POST` | `/api/admin/bank-accounts` | Add a new bank transfer account (`bankName`, `branch`, `accountName`, `accountNumber`, `notes`, `active`) |
| `PATCH` | `/api/admin/bank-accounts/:id` | Edit bank account details or toggle `active` visibility on checkout |
| `DELETE` | `/api/admin/bank-accounts/:id` | Remove a bank account |

---

## 6. Key Business Logic & Validation Rules to Implement on Backend

1. **Server-Side Price & Total Calculation:**
   - Never trust `totalUSD` sent from the client. On `POST /api/orders`, look up each `productId` from the database and calculate `totalUSD = sum(product.price * item.qty)`.
2. **Product Image Constraints:**
   - `image1` (Main Image) is required.
   - `galleryImages` must be validated to at most **4 URLs**.
   - `descriptionImages` is an optional array of valid URLs.
   - Automatically set `image2 = galleryImages[0] ?? image1` if `image2` is omitted.
3. **Order Status Pipeline Validation:**
   - Enforce valid `OrderStatus` values:
     `"Order Placed"` → `"Atelier Tailoring"` → `"Packaging & QC"` → `"Dispatched"` → `"Delivered"`.
   - Whenever `status` changes (or a tracking note is submitted), append a timestamped entry to `timeline`.
4. **Online Bank Transfer Receipt / Slip Verification Rule:**
   - On `POST /api/orders`, if `paymentMethod === "Online Bank Transfer"`, reject the request unless `bankSlipImage` is provided.
   - Set initial `paymentStatus = "Pending Verification"` and `orderDecision = "Pending"`.
   - On `PATCH /api/admin/orders/:id/review`, require `bankSlipImage` to exist and `slipInspected: true` before allowing `orderDecision = "Accepted"` on bank transfer orders (which updates `paymentStatus = "Verified"` and advances `status` from `"Order Placed"` to `"Atelier Tailoring"`).
   - Block `PATCH /api/admin/orders/:id/status` from advancing a bank-transfer order past `"Order Placed"` until `orderDecision === "Accepted"`.
5. **Guest Checkout + Tracking Support:**
   - Customers must be able to place orders (both via `/customer/bag` and directly from `/customer/products/[id]`) **without logging in**.
   - Anyone with a valid Order ID (`OLV-2026-XXXX`) can view tracking progress at `/customer/orders`.
   - Security note: On public guest tracking (`GET /api/orders/track/:orderId`), consider masking sensitive PII (e.g., partial phone/address) or requiring email/phone verification if strict privacy is needed.
6. **Stock Validation & Atomic Deduction:**
   - On `POST /api/orders`, validate inside a database transaction that `product.stockBySize[item.size] >= item.qty` for every line item; reject with `409 Conflict` if insufficient stock or out of stock.
   - Atomically decrement `stockBySize[item.size]` on order placement, and restore stock if an admin rejects/cancels an order.
7. **Category Cascade Rename:**
   - If an admin renames a category, either reference categories by `categoryId` in SQL or update matching products so category filters stay consistent.

---

## 7. Security, Environment & Next.js Configuration Checklist

### Environment Variables (`.env.local` / `.env`)
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/oleeviya_db"

# Frontend -> Backend API Base URL (used in utils/axios.ts)
NEXT_PUBLIC_API_BASE_URL="http://localhost:3000/api"

# Auth Secrets
JWT_SECRET="replace-with-strong-random-secret"
ADMIN_COOKIE_NAME="oleeviya-admin-session"
CUSTOMER_COOKIE_NAME="oleeviya-customer-session"

# Image Storage (example: Cloudinary or AWS S3)
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

### Additional Production Readiness Items
- **Route Protection (`middleware.ts`):** Protect `/admin/*` pages and `/api/admin/*` routes so unauthenticated users are redirected to `/sign-in` (note: `/admin/*` currently runs without login gate).
- **Rate Limiting:** Protect `POST /api/orders`, `GET /api/orders/track/:orderId`, `POST /api/newsletter`, and login endpoints.
- **`next.config.ts`:** Add your image CDN domain (`res.cloudinary.com`, `images.unsplash.com`, S3 bucket host) under `images.remotePatterns` if switching from `<img>` to `next/image`.
- **Replace Zustand `localStorage` Persistence:**
  - Keep only UI state (`cart` for guests, `currency`, `toast`, `isCartOpen`) in Zustand.
  - Fetch `products`, `categories`, `stories`, `orders`, and `appSettings` from backend APIs using `@tanstack/react-query` (already installed in `package.json`) and `utils/axios.ts`.
