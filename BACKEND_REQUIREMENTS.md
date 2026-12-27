# Oleeviya Clothing — Backend Full Features & API Endpoints Specification

This document is the complete backend engineering specification for **Oleeviya Clothing** (`Oleevia-web`), derived directly from the Next.js frontend (`app/(main)/customer/*`, `app/(main)/admin/*`), Zustand store (`store/storefrontStore.ts`), stock helpers (`lib/stock.ts`), and TypeScript models (`types/product.ts`, `types/dto/auth.dto.ts`, `types/user.ts`).

---

## 1. Full Feature Matrix

### 1.1 Customer Storefront Features (`/customer/*`)
1. **Storefront Bootstrap & Theme Settings**
   - Load active categories, products, story highlights, enabled payment methods, active bank accounts, and seasonal app settings (`christmasThemeEnabled`, `snowIntensity`, `showHolidayBanner`, `holidayBannerText`).
   - Currency switching (`USD` / `LKR`, default exchange rate `1 USD = 300 LKR`).
2. **Editorial & Discovery Pages**
   - **Home (`/customer`):** Story highlights ring, hero section, featured curated collections, new arrivals, lookbook, our story.
   - **New Arrivals (`/customer/new-arrivals`):** Full catalog with category filter (`All` or category name) and text search (`name`, `mobileName`, `fabric`, `description`, `category`).
   - **Collections (`/customer/collections`):** Browse by category (`slug`, `tag`, `subtitle`, `image`, `featured`).
   - **Lookbook (`/customer/lookbook`) & Our Story (`/customer/our-story`):** Editorial pages.
   - **Story Highlights Overlay:** Interactive full-screen story viewer linking to a `targetCategory`.
3. **Product Detail & Quick View (`/customer/products/[id]`)**
   - Displays `1` main image (`image1`), hover/secondary image (`image2`), up to `4` gallery images (`galleryImages`), and optional `descriptionImages`.
   - Per-product custom sizes (`sizes`, e.g. `XS`, `S`, `M`, `L`, `XL`, `XXL`, `Free Size`) and live per-size stock (`stockBySize`).
   - **Add to Bag** (with size selection & stock check).
   - **Direct "Place Order Now"** (bypasses bag and places an order for a single item/qty directly).
   - **Wishlist** toggle (guest local + optional server-side sync for logged-in customers).
   - **"You May Also Like"** related product recommendations.
4. **Shopping Bag & Checkout (`/customer/bag` + `CartDrawer`)**
   - Add/update/remove cart items with per-size stock validation.
   - **Guest Checkout** (no login required) & **Logged-in Customer Checkout**.
   - **Payment Methods** (configurable from Admin):
     - `Cash on Delivery` (`paymentStatus = "Pay on Delivery"`)
     - `Online Bank Transfer` (displays active `BankAccountDetail` records, requires uploading a bank slip image, sets `paymentStatus = "Pending Verification"` and `orderDecision = "Pending"`)
     - `Card` (online card payment integration, sets `paymentStatus = "Paid"`)
5. **Order Tracking & History (`/customer/orders`)**
   - **Public Guest Tracking:** Look up any order by `Order ID` (e.g., `OLV-2026-1042`) to view 5-stage progress stepper (`Order Placed` → `Atelier Tailoring` → `Packaging & QC` → `Dispatched` → `Delivered`), timeline notes, and delivery status.
   - **Member Order History:** Authenticated customers see all orders matching their account/email.
6. **Customer Account (`/customer/account`)**
   - Optional customer registration, sign-in, sign-out, profile view/update (`name`, `phone`, `address`).
7. **Newsletter ("Join the Inner Circle")**
   - Footer email subscription form.

### 1.2 Admin Portal Features (`/admin/*`)
1. **Admin Authentication & RBAC (`/sign-in`, `store/authStore.ts`)**
   - Role-based access (`Admin`, `Editor`, `Viewer`) with `privileges` and `status` (`active | inactive | pending`).
   - Protects all `/admin/*` UI routes and `/api/admin/*` API endpoints.
2. **Admin Dashboard (`/admin/dashboard`)**
   - Live KPIs: Total Revenue (`USD`), Active Orders count (not `Delivered`), Categories count, Products count, Total Stock Units, Low/Out-of-Stock alert count (`totalStock <= 5`), and Recent Orders list.
3. **Category Management (`/admin/categories`)**
   - Create, edit, delete categories; auto-generate unique URL `slug`; toggle `featured`; upload category cover image.
   - Cascade category rename to associated products.
4. **Product Management (`/admin/products`)**
   - Create, edit, delete/archive products.
   - Image handling: `1` required main image (`image1`), up to `4` gallery images (`galleryImages`), optional `descriptionImages`, automatic `image2 = galleryImages[0] ?? image1`.
   - Price in `USD` and `LKR` (`priceLKR`), fabric details, description, custom `sizes`, and initial `stockBySize`.
5. **Inventory & Stock Management (`/admin/stock`)**
   - Filter products by stock status: `in_stock` (`> 5`), `low_stock` (`1–5`, `LOW_STOCK_THRESHOLD = 5`), `out_of_stock` (`0`).
   - Per-size stock editing: **Set Exact** quantities & sizes, or **Add Stock** increments.
6. **Order Management & Payment Verification (`/admin/orders`)**
   - Filter/search orders by status, `orderDecision` (`Pending`, `Accepted`, `Rejected`), payment method, or Order ID/customer.
   - **Bank Transfer Slip Review:** View uploaded `bankSlipImage`, mark slip inspected (`slipInspected: true`), and **Accept** or **Reject** the order:
     - Accepting sets `orderDecision = "Accepted"`, `paymentStatus = "Verified"`, advances `status` to `"Atelier Tailoring"`, and appends a timeline entry.
     - Rejecting sets `orderDecision = "Rejected"`, `paymentStatus = "Rejected"`, restores deducted stock atomically, and appends a timeline entry.
   - **5-Stage Fulfillment Pipeline:** Advance `status`, set `trackingCode`, update `estimatedDelivery`, and append `OrderTimelineEntry` notes. (Bank transfer orders cannot advance past `"Order Placed"` until `orderDecision === "Accepted"`.)
7. **Story Highlights Management (`/admin/stories`)**
   - Create, edit, delete story highlights (`label`, `title`, `caption`, `image`, `thumb`, `targetCategory`).
8. **App Management & Bank Accounts (`/admin/app-management`)**
   - Toggle Christmas snowfall theme (`christmasThemeEnabled`), `snowIntensity` (`gentle | festive | blizzard`), `showHolidayBanner`, `holidayBannerText`, default currency, and `enabledPaymentMethods` (at least 1 method must remain enabled).
   - Full CRUD for `BankAccountDetail` records (`bankName`, `branch`, `accountName`, `accountNumber`, `notes`, `active`).

---

## 2. Recommended Tech Stack

- **API Framework:** Next.js Route Handlers (`app/api/*`) or standalone Node.js (NestJS / Express / Fastify) matching `NEXT_PUBLIC_API_BASE_URL` in `utils/axios.ts`
- **Database:** PostgreSQL + **Prisma ORM** (or Drizzle ORM)
- **Media Storage:** Cloudinary, AWS S3, or Cloudflare R2 (replaces current client-side base64 `localStorage` uploads)
- **Authentication:** JWT with HTTP-only cookies (`ADMIN_COOKIE_NAME`, `CUSTOMER_COOKIE_NAME`) + `bcryptjs`/`argon2` password hashing
- **Validation:** Zod (matching existing `schemas/` and `types/dto/`)

---

## 3. Database Schema (Models, Fields & Enums)

### 3.1 Enums
- `OrderStatus`: `"Order Placed" | "Atelier Tailoring" | "Packaging & QC" | "Dispatched" | "Delivered"`
- `PaymentMethod`: `"Cash on Delivery" | "Online Bank Transfer" | "Card"`
- `PaymentStatus`: `"Pending Verification" | "Verified" | "Pay on Delivery" | "Paid" | "Rejected"`
- `OrderDecision`: `"Pending" | "Accepted" | "Rejected"`
- `SnowIntensity`: `"gentle" | "festive" | "blizzard"`
- `CurrencyCode`: `"USD" | "LKR"`
- `AdminRole`: `"Admin" | "Editor" | "Viewer"`
- `AdminStatus`: `"active" | "inactive" | "pending"`

### 3.2 Tables / Models

| Model | Key Fields |
|---|---|
| `Category` | `id` (UUID/CUID), `name` (unique), `slug` (unique), `tag`, `subtitle` (nullable), `image` (URL), `featured` (bool, default `true`), `createdAt`, `updatedAt` |
| `Product` | `id` (Int autoincrement PK), `name`, `mobileName` (nullable), `categoryId` (FK → `Category`), `category` (string denormalized or joined), `price` (Decimal), `priceLKR` (Int), `fabric`, `description` (Text), `image1` (URL), `image2` (URL), `galleryImages` (JSON `string[]`, max 4), `descriptionImages` (JSON `string[]`), `sizes` (JSON `string[]`), `stockBySize` (JSON `Record<string, number>`), `isActive` (bool, default `true`), `createdAt`, `updatedAt` |
| `StoryHighlight` | `id` (UUID), `label`, `title`, `caption`, `image` (URL), `thumb` (URL), `targetCategory` (`"All"` or category name), `createdAt`, `updatedAt` |
| `Customer` | `id` (UUID), `name`, `email` (unique, lowercase), `phone` (nullable), `address` (nullable), `passwordHash`, `wishlistProductIds` (JSON `number[]`), `createdAt`, `updatedAt` |
| `AdminUser` | `id` (UUID), `name`, `email` (unique, lowercase), `passwordHash`, `role` (`AdminRole`), `privileges` (JSON `string[]`), `status` (`AdminStatus`), `createdAt`, `updatedAt` |
| `Order` | `id` (String PK, e.g. `"OLV-2026-1042"`), `customerId` (nullable FK → `Customer`), `customerName`, `customerEmail`, `phone`, `shippingAddress`, `totalUSD` (Decimal), `totalLKR` (Int), `currency` (`CurrencyCode`), `paymentMethod` (`PaymentMethod`), `paymentStatus` (`PaymentStatus`), `orderDecision` (`OrderDecision`), `bankSlipImage` (nullable URL), `status` (`OrderStatus`), `trackingCode` (default `"Pending Atelier Dispatch"`), `estimatedDelivery` (default `"In 3–5 business days"`), `createdAt`, `updatedAt` |
| `OrderItem` | `id` (UUID), `orderId` (FK → `Order`), `productId` (FK → `Product`), `productName` (snapshot), `image1` (snapshot), `unitPriceUSD` (Decimal), `unitPriceLKR` (Int), `size` (string), `qty` (Int) |
| `OrderTimelineEntry` | `id` (UUID), `orderId` (FK → `Order`), `status` (`OrderStatus`), `note` (string), `timestamp` (DateTime) |
| `AppSettings` | `id` (singleton `"default"`), `christmasThemeEnabled` (bool), `snowIntensity` (`SnowIntensity`), `showHolidayBanner` (bool), `holidayBannerText` (string), `enabledPaymentMethods` (JSON `PaymentMethod[]`), `defaultCurrency` (`CurrencyCode`), `exchangeRateLKR` (Int, default `300`), `shippingThresholdUSD` (Decimal, default `150`), `updatedAt` |
| `BankAccountDetail` | `id` (UUID), `bankName`, `branch`, `accountName`, `accountNumber`, `notes` (nullable), `active` (bool, default `true`), `createdAt`, `updatedAt` |
| `NewsletterSubscriber` | `id` (UUID), `email` (unique, lowercase), `createdAt` |

---

## 4. Complete REST API Endpoints

> **Base URL:** `NEXT_PUBLIC_API_BASE_URL` (e.g. `http://localhost:3000/api`)  
> **Standard Error Format:** `{ "error": "Human-readable message", "code": "ERROR_CODE", "details"?: any }`

---

### 4.1 Public Storefront Endpoints

#### `GET /api/storefront/bootstrap`
Initial payload for hydrating the customer storefront.
- **Auth:** Public
- **Response `200 OK`:**
```json
{
  "categories": [
    {
      "id": "cat-1",
      "name": "Dresses",
      "slug": "dresses",
      "tag": "01 / Signature",
      "subtitle": "Flowing silhouettes",
      "image": "https://cdn.oleeviya.com/cat-dresses.jpg",
      "featured": true
    }
  ],
  "products": [ /* Product[] where isActive = true */ ],
  "stories": [ /* StoryHighlight[] */ ],
  "appSettings": {
    "christmasThemeEnabled": true,
    "snowIntensity": "festive",
    "showHolidayBanner": true,
    "holidayBannerText": "Merry Christmas & Season's Elegance...",
    "enabledPaymentMethods": ["Cash on Delivery", "Online Bank Transfer", "Card"],
    "bankAccounts": [ /* only active: true accounts */ ]
  }
}
```

#### `GET /api/products`
List active products with filtering and search.
- **Auth:** Public
- **Query Params:**
  - `category` (optional, `"All"` or category name/slug)
  - `search` (optional, matches `name`, `mobileName`, `fabric`, `description`, `category`)
  - `inStockOnly` (optional, `"true" | "false"`)
  - `page` (optional, default `1`), `limit` (optional, default `50`)
- **Response `200 OK`:** `{ "items": Product[], "total": 24, "page": 1, "limit": 50 }`

#### `GET /api/products/:id`
Get single product details + related products.
- **Auth:** Public
- **Response `200 OK`:** `{ "product": Product, "related": Product[] }`
- **Errors:** `404 Not Found`

#### `GET /api/categories`
List all categories with product counts.
- **Auth:** Public
- **Query Params:** `featured` (optional `"true"`)
- **Response `200 OK`:** `{ "items": (CategoryItem & { productCount: number })[] }`

#### `GET /api/stories`
List active story highlights.
- **Auth:** Public
- **Response `200 OK`:** `{ "items": StoryHighlight[] }`

#### `GET /api/settings`
Get public `AppSettings` and active `BankAccountDetail[]`.
- **Auth:** Public
- **Response `200 OK`:** `AppSettings`

#### `POST /api/newsletter`
Subscribe an email from the footer "Join the Inner Circle" form.
- **Auth:** Public (rate-limited)
- **Request Body:** `{ "email": "customer@example.com" }`
- **Response `201 Created`:** `{ "message": "Subscribed successfully", "email": "customer@example.com" }`
- **Errors:** `400 Bad Request` (invalid email), `409 Conflict` (already subscribed — or return `200` idempotently)

---

### 4.2 Checkout, Bank Slip Upload & Order Tracking

#### `POST /api/orders/upload-slip`
Upload bank transfer receipt image before/during order placement.
- **Auth:** Public / Customer (rate-limited)
- **Content-Type:** `multipart/form-data` (`file`: `image/jpeg | image/png | image/webp` or `application/pdf`, max `5MB`)
- **Response `201 Created`:** `{ "url": "https://cdn.oleeviya.com/slips/slip-123.jpg" }`
- **Errors:** `400 Bad Request`, `413 Payload Too Large`

#### `POST /api/orders`
Create an order from **Bag Checkout** or **Product Detail "Place Order Now"**.
- **Auth:** Public (Guest) or Customer JWT (attaches `customerId` if logged in)
- **Request Body:**
```json
{
  "customerName": "Amaya Perera",
  "customerEmail": "amaya@oleeviya.com",
  "phone": "+94 77 123 4567",
  "shippingAddress": "No. 24, Ward Place, Colombo 07",
  "paymentMethod": "Online Bank Transfer",
  "bankSlipImage": "https://cdn.oleeviya.com/slips/slip-123.jpg",
  "currency": "USD",
  "items": [
    { "productId": 1, "size": "M", "qty": 2 }
  ]
}
```
- **Response `201 Created`:** `{ "order": Order }`
- **Errors:**
  - `400 Bad Request` (invalid items, disabled `paymentMethod`, missing `bankSlipImage` when `paymentMethod === "Online Bank Transfer"`)
  - `404 Not Found` (product not found)
  - `409 Conflict` (insufficient stock for requested `size` and `qty`)

#### `GET /api/orders/track/:orderId`
Public guest order tracking lookup by Order ID (e.g. `OLV-2026-1042`).
- **Auth:** Public (rate-limited)
- **Response `200 OK`:** `{ "order": Order }` *(consider masking full `phone` / `shippingAddress` on public lookup)*
- **Errors:** `404 Not Found`

#### `GET /api/customer/orders`
Get all orders belonging to the authenticated customer.
- **Auth:** Customer JWT / Session Cookie required
- **Response `200 OK`:** `{ "items": Order[] }`

---

### 4.3 Customer Authentication & Wishlist

#### `POST /api/auth/customer/register`
- **Request Body:** `{ "name": "Amaya Perera", "email": "amaya@oleeviya.com", "phone": "+94771234567", "address": "Colombo 07", "password": "strongPassword123" }`
- **Response `201 Created`:** `{ "user": CustomerAccount, "token": "..." }` (+ sets HTTP-only cookie)
- **Errors:** `400 Bad Request`, `409 Conflict` (email exists)

#### `POST /api/auth/customer/login`
- **Request Body:** `{ "email": "amaya@oleeviya.com", "password": "strongPassword123" }`
- **Response `200 OK`:** `{ "user": CustomerAccount, "token": "..." }`
- **Errors:** `401 Unauthorized`

#### `POST /api/auth/customer/logout`
- **Auth:** Customer
- **Response `200 OK`:** `{ "message": "Signed out" }`

#### `GET /api/auth/customer/me`
- **Auth:** Customer
- **Response `200 OK`:** `{ "user": CustomerAccount }`

#### `PATCH /api/auth/customer/me`
- **Auth:** Customer
- **Request Body:** `{ "name"?: string, "phone"?: string, "address"?: string }`
- **Response `200 OK`:** `{ "user": CustomerAccount }`

#### `GET /api/customer/wishlist` & `PUT /api/customer/wishlist`
- **Auth:** Customer
- **PUT Body:** `{ "productIds": [1, 4, 7] }`
- **Response `200 OK`:** `{ "productIds": [1, 4, 7] }`

---

### 4.4 Admin Endpoints (Protected — Admin JWT + Role Check)

#### Admin Authentication (`types/dto/auth.dto.ts`)
| Method | Endpoint | Request Body | Response `200 OK` |
|---|---|---|---|
| `POST` | `/api/admin/auth/login` | `{ "email": string, "password": string, "rememberMe"?: boolean }` | `{ "message": string, "idToken": string, "refreshToken": string, "expiresIn": "3600", "user": AdminUser }` |
| `POST` | `/api/admin/auth/refresh` | `{ "refreshToken": string }` | `{ "idToken": string, "refreshToken": string, "expiresIn": "3600" }` |
| `POST` | `/api/admin/auth/logout` | — | `{ "message": "Logged out" }` |
| `GET` | `/api/admin/auth/me` | — | `{ "user": AdminUser }` |

#### `GET /api/admin/dashboard`
- **Response `200 OK`:**
```json
{
  "kpis": {
    "totalRevenueUSD": 12450.0,
    "totalOrders": 42,
    "activeOrders": 9,
    "pendingVerificationOrders": 3,
    "categoriesCount": 6,
    "productsCount": 28,
    "totalStockUnits": 412,
    "lowOrOutOfStockCount": 4
  },
  "recentOrders": [ /* latest 5–10 Order[] */ ]
}
```

#### `POST /api/admin/upload`
Upload product, category, or story images to cloud storage.
- **Content-Type:** `multipart/form-data` (`file`: `image/jpeg | image/png | image/webp`, max `5MB`)
- **Response `201 Created`:** `{ "url": "https://cdn.oleeviya.com/uploads/img-123.webp" }`

#### Categories CRUD
| Method | Endpoint | Request Body | Response |
|---|---|---|---|
| `GET` | `/api/admin/categories` | — | `200`: `{ "items": CategoryItem[] }` |
| `POST` | `/api/admin/categories` | `{ "name", "tag", "subtitle"?, "image", "featured" }` | `201`: `{ "category": CategoryItem }` |
| `PATCH` | `/api/admin/categories/:id` | Partial `{ "name", "tag", "subtitle", "image", "featured" }` | `200`: `{ "category": CategoryItem }` |
| `DELETE` | `/api/admin/categories/:id` | — | `200`: `{ "deleted": true }` (`409` if products exist unless reassigned) |

#### Products CRUD
| Method | Endpoint | Request Body | Response |
|---|---|---|---|
| `GET` | `/api/admin/products` | Query: `?category=&search=&includeInactive=true` | `200`: `{ "items": Product[], "total": number }` |
| `POST` | `/api/admin/products` | `{ "name", "mobileName"?, "category", "price", "priceLKR"?, "fabric", "description", "image1", "galleryImages"?, "descriptionImages"?, "sizes"?, "stockBySize"? }` | `201`: `{ "product": Product }` |
| `PATCH` | `/api/admin/products/:id` | Partial product fields | `200`: `{ "product": Product }` |
| `DELETE` | `/api/admin/products/:id` | — | `200`: `{ "deleted": true }` (soft-delete `isActive = false` recommended if referenced by orders) |

#### Stock / Inventory
| Method | Endpoint | Request Body / Query | Response |
|---|---|---|---|
| `GET` | `/api/admin/stock` | Query: `?status=in_stock\|low_stock\|out_of_stock&search=` | `200`: `{ "items": Product[], "summary": { "inStock": n, "lowStock": n, "outOfStock": n } }` |
| `PATCH` | `/api/admin/stock/:productId` | **Set Exact:** `{ "mode": "set", "sizes": ["XS","S","M","L"], "stockBySize": { "XS": 5, "S": 10, "M": 4, "L": 0 } }` <br>**Add Stock:** `{ "mode": "add", "deltaBySize": { "S": 5, "M": 5 } }` | `200`: `{ "product": Product }` |

#### Orders & Bank Slip Review
| Method | Endpoint | Request Body / Query | Response |
|---|---|---|---|
| `GET` | `/api/admin/orders` | Query: `?status=&decision=Pending\|Accepted\|Rejected&paymentMethod=&search=` | `200`: `{ "items": Order[], "total": number }` |
| `PATCH` | `/api/admin/orders/:id/review` | `{ "decision": "Accepted" \| "Rejected", "slipInspected": true, "note"?: string }` | `200`: `{ "order": Order }` |
| `PATCH` | `/api/admin/orders/:id/status` | `{ "status": OrderStatus, "trackingCode"?: string, "estimatedDelivery"?: string, "note"?: string }` | `200`: `{ "order": Order }` |

#### Stories CRUD
| Method | Endpoint | Request Body | Response |
|---|---|---|---|
| `GET` | `/api/admin/stories` | — | `200`: `{ "items": StoryHighlight[] }` |
| `POST` | `/api/admin/stories` | `{ "label", "title", "caption", "image", "thumb", "targetCategory" }` | `201`: `{ "story": StoryHighlight }` |
| `PATCH` | `/api/admin/stories/:id` | Partial story fields | `200`: `{ "story": StoryHighlight }` |
| `DELETE` | `/api/admin/stories/:id` | — | `200`: `{ "deleted": true }` |

#### App Management & Bank Accounts
| Method | Endpoint | Request Body | Response |
|---|---|---|---|
| `PATCH` | `/api/admin/settings` | Partial `{ "christmasThemeEnabled", "snowIntensity", "showHolidayBanner", "holidayBannerText", "enabledPaymentMethods", "defaultCurrency", "exchangeRateLKR", "shippingThresholdUSD" }` | `200`: `{ "appSettings": AppSettings }` |
| `GET` | `/api/admin/bank-accounts` | — | `200`: `{ "items": BankAccountDetail[] }` |
| `POST` | `/api/admin/bank-accounts` | `{ "bankName", "branch", "accountName", "accountNumber", "notes"?, "active": true }` | `201`: `{ "bankAccount": BankAccountDetail }` |
| `PATCH` | `/api/admin/bank-accounts/:id` | Partial `BankAccountDetail` | `200`: `{ "bankAccount": BankAccountDetail }` |
| `DELETE` | `/api/admin/bank-accounts/:id` | — | `200`: `{ "deleted": true }` |

#### Customers & Newsletter (Recommended Admin Views)
| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/admin/customers` | List registered customers with order count & total spend |
| `GET` | `/api/admin/newsletter` | List/export newsletter subscribers |

---

## 5. Key Business Logic & Validation Rules

1. **Server-Side Pricing & Currency:**
   - Never trust client-supplied totals. On `POST /api/orders`, fetch each `productId` from DB and compute `totalUSD = sum(product.price * item.qty)` and `totalLKR = sum(product.priceLKR * item.qty)`.
   - If `priceLKR` is omitted on product creation, default to `Math.round(price * settings.exchangeRateLKR)` (`300`).
2. **Atomic Stock Deduction & Restoration:**
   - Inside a DB transaction on `POST /api/orders`, verify `stockBySize[item.size] >= item.qty` for all items. Return `409 Conflict` if any item lacks stock.
   - Decrement `stockBySize[item.size]` atomically.
   - If an admin sets `orderDecision = "Rejected"`, restore `item.qty` back to `stockBySize[item.size]` inside a transaction.
   - Stock status thresholds (matching `lib/stock.ts`): `out_of_stock` (`<= 0`), `low_stock` (`1..5`), `in_stock` (`> 5`).
3. **Product Image Constraints:**
   - `image1` is required.
   - `galleryImages` max length is **4**.
   - `image2` defaults to `galleryImages[0] ?? image1` if omitted.
4. **Bank Transfer Verification & Order Pipeline:**
   - `enabledPaymentMethods` must always keep at least 1 method enabled.
   - If `paymentMethod === "Online Bank Transfer"`, `bankSlipImage` is **required** on `POST /api/orders`; initial state is `paymentStatus = "Pending Verification"`, `orderDecision = "Pending"`, `status = "Order Placed"`.
   - `PATCH /api/admin/orders/:id/review` requires `slipInspected: true` and an existing `bankSlipImage` before accepting a bank transfer order. Accepting sets `orderDecision = "Accepted"`, `paymentStatus = "Verified"`, `status = "Atelier Tailoring"`, and appends a timeline entry.
   - `PATCH /api/admin/orders/:id/status` must block advancing a bank transfer order past `"Order Placed"` while `orderDecision !== "Accepted"`.
   - Every status change appends an `OrderTimelineEntry` (`status`, `note`, `timestamp`).
5. **Order ID Generation:**
   - Generate unique human-readable IDs in the format `OLV-YYYY-XXXX` (e.g., `OLV-2026-1042`).
6. **Category Rename Cascade:**
   - When `PATCH /api/admin/categories/:id` changes `name`, regenerate `slug` and update `category` on all linked products (or resolve via `categoryId` FK).

---

## 6. Security, Environment & Migration Checklist

### Environment Variables (`.env`)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/oleeviya_db"
NEXT_PUBLIC_API_BASE_URL="http://localhost:3000/api"

JWT_SECRET="replace-with-strong-random-secret"
JWT_REFRESH_SECRET="replace-with-strong-refresh-secret"
ADMIN_COOKIE_NAME="oleeviya-admin-session"
CUSTOMER_COOKIE_NAME="oleeviya-customer-session"

CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

### Production Hardening
- **Middleware (`middleware.ts`):** Gate `/admin/*` and `/api/admin/*` behind valid Admin JWT verification.
- **Rate Limiting:** Apply rate limits to `POST /api/orders`, `GET /api/orders/track/:orderId`, `POST /api/orders/upload-slip`, `POST /api/newsletter`, and auth endpoints.
- **CORS & File Upload Safety:** Validate file magic bytes/MIME types (`image/jpeg`, `image/png`, `image/webp`) and enforce `5MB` max upload size.
- **Frontend Migration:** Replace `localStorage` persistence in `store/storefrontStore.ts` (keep only guest `cart`, `currency`, and UI state locally) with `@tanstack/react-query` + `utils/axios.ts` calls to the endpoints above.
