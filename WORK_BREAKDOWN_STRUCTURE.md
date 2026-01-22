# Work Breakdown Structure (WBS) - BluePOS

**Project:** BluePOS - Sistem POS untuk UMKM Kecil  
**Last Updated:** 19 Januari 2026  
**Version:** 1.0.0

---

## 📋 Panduan WBS

### Level Structure
```
Level 0: Epic/Backlog Item (MIG-001, AI-001, etc.)
  └── Level 1: Feature/Module
        └── Level 2: Task
              └── Level 3: Sub-task
```

### Estimasi Effort
| Symbol | Waktu | Deskripsi |
|:------:|:-----:|-----------|
| 🟢 XS | 1-2 jam | Task sangat kecil |
| 🔵 S | 2-4 jam | Task kecil |
| 🟡 M | 4-8 jam | Task medium (1 hari) |
| 🟠 L | 2-3 hari | Task besar |
| 🔴 XL | 4-5 hari | Task sangat besar |

---

## 🔴 MIG-001: Migrasi IndexedDB ke Backend/Supabase

### 1.1 Backend Infrastructure Setup
**Effort:** 🟠 L (2-3 hari)

#### 1.1.1 Project Initialization
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create NestJS project dengan CLI | 🟢 XS | ⬜ |
| 2 | Setup folder structure (modules, services, controllers) | 🟢 XS | ⬜ |
| 3 | Install dependencies (Prisma, JWT, class-validator, etc.) | 🟢 XS | ⬜ |
| 4 | Setup environment variables (.env) | 🟢 XS | ⬜ |
| 5 | Setup Prettier & ESLint config | 🟢 XS | ⬜ |

#### 1.1.2 Database Connection
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create Supabase project | 🟢 XS | ⬜ |
| 2 | Get connection string | 🟢 XS | ⬜ |
| 3 | Initialize Prisma (`prisma init`) | 🟢 XS | ⬜ |
| 4 | Configure DATABASE_URL | 🟢 XS | ⬜ |
| 5 | Test connection (`prisma db pull`) | 🟢 XS | ⬜ |

#### 1.1.3 Prisma Schema Design
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Define User model | 🔵 S | ⬜ |
| 2 | Define Product & Category models | 🔵 S | ⬜ |
| 3 | Define Sale & SaleItem models | 🔵 S | ⬜ |
| 4 | Define Purchase & PurchaseItem models | 🔵 S | ⬜ |
| 5 | Define Customer & Supplier models | 🔵 S | ⬜ |
| 6 | Define Expense & ExpenseCategory models | 🔵 S | ⬜ |
| 7 | Define Inventory model | 🔵 S | ⬜ |
| 8 | Define Settings model | 🟢 XS | ⬜ |
| 9 | Add relations & indexes | 🟡 M | ⬜ |
| 10 | Generate migration (`prisma migrate dev`) | 🟢 XS | ⬜ |
| 11 | Generate Prisma client | 🟢 XS | ⬜ |

---

### 1.2 Authentication Module
**Effort:** 🟠 L (2-3 hari)

#### 1.2.1 JWT Setup
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Install @nestjs/jwt, @nestjs/passport | 🟢 XS | ⬜ |
| 2 | Create AuthModule | 🟢 XS | ⬜ |
| 3 | Create JwtStrategy | 🔵 S | ⬜ |
| 4 | Create JwtAuthGuard | 🔵 S | ⬜ |
| 5 | Configure JWT secret & expiry | 🟢 XS | ⬜ |
| 6 | Create RefreshToken logic | 🟡 M | ⬜ |

#### 1.2.2 Auth Endpoints
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | POST /auth/register - Create new user | 🟡 M | ⬜ |
| 2 | POST /auth/login - Login with phone+password | 🟡 M | ⬜ |
| 3 | POST /auth/send-otp - Send OTP via WhatsApp | 🟡 M | ⬜ |
| 4 | POST /auth/verify-otp - Verify OTP | 🟡 M | ⬜ |
| 5 | POST /auth/refresh - Refresh access token | 🔵 S | ⬜ |
| 6 | POST /auth/logout - Invalidate token | 🔵 S | ⬜ |
| 7 | GET /auth/me - Get current user | 🔵 S | ⬜ |

#### 1.2.3 Password & Security
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Install bcrypt | 🟢 XS | ⬜ |
| 2 | Create password hashing utility | 🔵 S | ⬜ |
| 3 | Create password validation | 🔵 S | ⬜ |
| 4 | Implement rate limiting for login | 🔵 S | ⬜ |
| 5 | Add login attempt tracking | 🔵 S | ⬜ |

---

### 1.3 Product Module
**Effort:** 🟡 M (1 hari)

#### 1.3.1 Product CRUD
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create ProductModule | 🟢 XS | ⬜ |
| 2 | Create ProductService | 🔵 S | ⬜ |
| 3 | Create ProductController | 🔵 S | ⬜ |
| 4 | GET /products - List all products | 🔵 S | ⬜ |
| 5 | GET /products/:id - Get single product | 🟢 XS | ⬜ |
| 6 | POST /products - Create product | 🔵 S | ⬜ |
| 7 | PUT /products/:id - Update product | 🔵 S | ⬜ |
| 8 | DELETE /products/:id - Delete product | 🟢 XS | ⬜ |
| 9 | Add pagination & filters | 🔵 S | ⬜ |
| 10 | Add search by name/SKU | 🔵 S | ⬜ |

#### 1.3.2 Category CRUD
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create CategoryModule | 🟢 XS | ⬜ |
| 2 | GET /categories - List all | 🟢 XS | ⬜ |
| 3 | POST /categories - Create | 🟢 XS | ⬜ |
| 4 | PUT /categories/:id - Update | 🟢 XS | ⬜ |
| 5 | DELETE /categories/:id - Delete | 🟢 XS | ⬜ |

#### 1.3.3 Product Image Upload
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Setup Supabase Storage bucket | 🟢 XS | ⬜ |
| 2 | Install @supabase/storage-js | 🟢 XS | ⬜ |
| 3 | Create upload service | 🔵 S | ⬜ |
| 4 | POST /products/:id/image - Upload image | 🔵 S | ⬜ |
| 5 | Add image compression | 🔵 S | ⬜ |
| 6 | Generate thumbnail | 🔵 S | ⬜ |

---

### 1.4 Sales Module
**Effort:** 🟠 L (2 hari)

#### 1.4.1 Sale CRUD
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create SalesModule | 🟢 XS | ⬜ |
| 2 | Create SalesService | 🔵 S | ⬜ |
| 3 | Create SalesController | 🔵 S | ⬜ |
| 4 | GET /sales - List all sales | 🔵 S | ⬜ |
| 5 | GET /sales/:id - Get single sale with items | 🔵 S | ⬜ |
| 6 | POST /sales - Create new sale | 🟡 M | ⬜ |
| 7 | PUT /sales/:id - Update sale | 🔵 S | ⬜ |
| 8 | DELETE /sales/:id - Void sale | 🔵 S | ⬜ |

#### 1.4.2 Sale Items
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create SaleItem within sale creation | 🔵 S | ⬜ |
| 2 | Calculate subtotals & totals | 🔵 S | ⬜ |
| 3 | Apply discounts | 🔵 S | ⬜ |
| 4 | Deduct stock automatically | 🟡 M | ⬜ |

#### 1.4.3 Sale Filters & Reports
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Filter by date range | 🔵 S | ⬜ |
| 2 | Filter by payment method | 🟢 XS | ⬜ |
| 3 | Filter by customer | 🟢 XS | ⬜ |
| 4 | Get daily summary | 🔵 S | ⬜ |
| 5 | Get sales by product | 🔵 S | ⬜ |

---

### 1.5 Purchase Module
**Effort:** 🟡 M (1 hari)

#### 1.5.1 Purchase CRUD
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create PurchaseModule | 🟢 XS | ⬜ |
| 2 | Create PurchaseService | 🔵 S | ⬜ |
| 3 | Create PurchaseController | 🔵 S | ⬜ |
| 4 | GET /purchases - List all | 🔵 S | ⬜ |
| 5 | GET /purchases/:id - Get single with items | 🔵 S | ⬜ |
| 6 | POST /purchases - Create | 🟡 M | ⬜ |
| 7 | PUT /purchases/:id - Update | 🔵 S | ⬜ |
| 8 | DELETE /purchases/:id - Delete | 🟢 XS | ⬜ |

#### 1.5.2 Purchase Items & Stock
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create PurchaseItem within purchase | 🔵 S | ⬜ |
| 2 | Add stock automatically | 🟡 M | ⬜ |
| 3 | Update product cost price (HPP) | 🔵 S | ⬜ |

---

### 1.6 Customer & Supplier Module
**Effort:** 🔵 S (4 jam)

#### 1.6.1 Customer CRUD
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create CustomerModule | 🟢 XS | ⬜ |
| 2 | GET /customers - List all | 🟢 XS | ⬜ |
| 3 | GET /customers/:id - Get single | 🟢 XS | ⬜ |
| 4 | POST /customers - Create | 🟢 XS | ⬜ |
| 5 | PUT /customers/:id - Update | 🟢 XS | ⬜ |
| 6 | DELETE /customers/:id - Delete | 🟢 XS | ⬜ |

#### 1.6.2 Supplier CRUD
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create SupplierModule | 🟢 XS | ⬜ |
| 2 | GET /suppliers - List all | 🟢 XS | ⬜ |
| 3 | POST /suppliers - Create | 🟢 XS | ⬜ |
| 4 | PUT /suppliers/:id - Update | 🟢 XS | ⬜ |
| 5 | DELETE /suppliers/:id - Delete | 🟢 XS | ⬜ |

---

### 1.7 Expense Module
**Effort:** 🔵 S (4 jam)

#### 1.7.1 Expense CRUD
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create ExpenseModule | 🟢 XS | ⬜ |
| 2 | GET /expenses - List all | 🟢 XS | ⬜ |
| 3 | GET /expenses/:id - Get single | 🟢 XS | ⬜ |
| 4 | POST /expenses - Create | 🔵 S | ⬜ |
| 5 | PUT /expenses/:id - Update | 🟢 XS | ⬜ |
| 6 | DELETE /expenses/:id - Delete | 🟢 XS | ⬜ |

#### 1.7.2 Expense Categories
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | GET /expense-categories | 🟢 XS | ⬜ |
| 2 | POST /expense-categories | 🟢 XS | ⬜ |
| 3 | PUT /expense-categories/:id | 🟢 XS | ⬜ |
| 4 | DELETE /expense-categories/:id | 🟢 XS | ⬜ |

---

### 1.8 Inventory Module
**Effort:** 🟡 M (1 hari)

#### 1.8.1 Stock Management
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create InventoryModule | 🟢 XS | ⬜ |
| 2 | GET /inventory - List stock per product | 🔵 S | ⬜ |
| 3 | GET /inventory/low-stock - Products below minimum | 🔵 S | ⬜ |
| 4 | POST /inventory/adjust - Manual adjustment | 🔵 S | ⬜ |
| 5 | GET /inventory/history/:productId - Stock movement | 🔵 S | ⬜ |

#### 1.8.2 Stock Opname
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | POST /stock-opname - Create session | 🔵 S | ⬜ |
| 2 | PUT /stock-opname/:id/items - Update counts | 🔵 S | ⬜ |
| 3 | POST /stock-opname/:id/complete - Finalize | 🟡 M | ⬜ |

---

### 1.9 Reports Module
**Effort:** 🟡 M (1 hari)

#### 1.9.1 Sales Reports
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | GET /reports/sales/daily - Daily summary | 🔵 S | ⬜ |
| 2 | GET /reports/sales/period - By date range | 🔵 S | ⬜ |
| 3 | GET /reports/sales/by-product - Top products | 🔵 S | ⬜ |
| 4 | GET /reports/sales/by-category | 🔵 S | ⬜ |

#### 1.9.2 Financial Reports  
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | GET /reports/profit-loss - P&L report | 🟡 M | ⬜ |
| 2 | GET /reports/expenses - Expense summary | 🔵 S | ⬜ |

---

### 1.10 Frontend API Integration
**Effort:** 🔴 XL (4-5 hari)

#### 1.10.1 API Client Setup
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Install axios | 🟢 XS | ⬜ |
| 2 | Create api.ts base client | 🔵 S | ⬜ |
| 3 | Add request interceptor (auth header) | 🔵 S | ⬜ |
| 4 | Add response interceptor (error handling) | 🔵 S | ⬜ |
| 5 | Add token refresh logic | 🟡 M | ⬜ |
| 6 | Create API error types | 🔵 S | ⬜ |

#### 1.10.2 Service Migration
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Migrate ProductService to API | 🟡 M | ⬜ |
| 2 | Migrate CategoryService to API | 🔵 S | ⬜ |
| 3 | Migrate SalesService to API | 🟡 M | ⬜ |
| 4 | Migrate PurchaseService to API | 🟡 M | ⬜ |
| 5 | Migrate CustomerService to API | 🔵 S | ⬜ |
| 6 | Migrate SupplierService to API | 🔵 S | ⬜ |
| 7 | Migrate ExpenseService to API | 🔵 S | ⬜ |
| 8 | Migrate InventoryService to API | 🟡 M | ⬜ |
| 9 | Migrate ReportService to API | 🟡 M | ⬜ |
| 10 | Migrate SettingsService to API | 🔵 S | ⬜ |

#### 1.10.3 Auth State Management
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Update AuthContext for API | 🟡 M | ⬜ |
| 2 | Store tokens in localStorage | 🔵 S | ⬜ |
| 3 | Implement auto-logout on 401 | 🔵 S | ⬜ |
| 4 | Update Login component | 🔵 S | ⬜ |
| 5 | Update Register component | 🔵 S | ⬜ |

#### 1.10.4 Loading & Error States
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create global loading indicator | 🔵 S | ⬜ |
| 2 | Create toast notification system | 🔵 S | ⬜ |
| 3 | Add loading states to all pages | 🟡 M | ⬜ |
| 4 | Add error handling to all pages | 🟡 M | ⬜ |
| 5 | Create offline warning banner | 🔵 S | ⬜ |

---

### 1.11 Data Migration Tool
**Effort:** 🟠 L (2-3 hari)

#### 1.11.1 Export Tool (IndexedDB → JSON)
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create ExportService | 🔵 S | ⬜ |
| 2 | Export products to JSON | 🔵 S | ⬜ |
| 3 | Export categories to JSON | 🟢 XS | ⬜ |
| 4 | Export sales + items to JSON | 🔵 S | ⬜ |
| 5 | Export purchases + items to JSON | 🔵 S | ⬜ |
| 6 | Export customers to JSON | 🟢 XS | ⬜ |
| 7 | Export suppliers to JSON | 🟢 XS | ⬜ |
| 8 | Export expenses to JSON | 🟢 XS | ⬜ |
| 9 | Export settings to JSON | 🟢 XS | ⬜ |
| 10 | Combine all into single file | 🔵 S | ⬜ |
| 11 | Download as .json file | 🟢 XS | ⬜ |

#### 1.11.2 Import Tool (JSON → Supabase)
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create ImportService | 🔵 S | ⬜ |
| 2 | Parse JSON file | 🔵 S | ⬜ |
| 3 | Validate data structure | 🔵 S | ⬜ |
| 4 | Import in correct order (dependencies first) | 🟡 M | ⬜ |
| 5 | Handle duplicate detection | 🔵 S | ⬜ |
| 6 | Batch import (chunk by 100) | 🔵 S | ⬜ |
| 7 | Show progress indicator | 🔵 S | ⬜ |
| 8 | Error recovery & rollback | 🟡 M | ⬜ |

#### 1.11.3 Migration Wizard UI
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create MigrationWizard component | 🔵 S | ⬜ |
| 2 | Step 1: Welcome & backup reminder | 🟢 XS | ⬜ |
| 3 | Step 2: Export data button | 🔵 S | ⬜ |
| 4 | Step 3: Login/Register to cloud | 🔵 S | ⬜ |
| 5 | Step 4: Upload JSON file | 🔵 S | ⬜ |
| 6 | Step 5: Preview data to import | 🔵 S | ⬜ |
| 7 | Step 6: Confirm & import | 🔵 S | ⬜ |
| 8 | Step 7: Success & next steps | 🟢 XS | ⬜ |

---

## 🔴 AI-001: Vision - Scan Nota Pembelian

### 2.1 Gemini API Integration
**Effort:** 🟡 M (1 hari)

#### 2.1.1 Setup
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Install @google/genai package | 🟢 XS | ⬜ |
| 2 | Create GeminiModule | 🟢 XS | ⬜ |
| 3 | Create GeminiService | 🔵 S | ⬜ |
| 4 | Configure API key from env | 🟢 XS | ⬜ |
| 5 | Test basic text generation | 🔵 S | ⬜ |
| 6 | Test image understanding | 🔵 S | ⬜ |

#### 2.1.2 Receipt Processing
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create prompt for receipt extraction | 🔵 S | ⬜ |
| 2 | Define JSON output schema | 🔵 S | ⬜ |
| 3 | Handle Indonesian receipt formats | 🔵 S | ⬜ |
| 4 | Parse response JSON | 🔵 S | ⬜ |
| 5 | Add confidence scoring | 🔵 S | ⬜ |
| 6 | Error handling for unclear receipts | 🔵 S | ⬜ |

---

### 2.2 Receipt Scan Endpoints
**Effort:** 🟡 M (1 hari)

#### 2.2.1 API Endpoints
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create ReceiptScanModule | 🟢 XS | ⬜ |
| 2 | POST /ai/vision/scan-receipt - Upload & process | 🟡 M | ⬜ |
| 3 | GET /ai/receipt-scans - List all scans | 🔵 S | ⬜ |
| 4 | GET /ai/receipt-scans/:id - Get single scan | 🟢 XS | ⬜ |
| 5 | PUT /ai/receipt-scans/:id - Edit extracted data | 🔵 S | ⬜ |
| 6 | POST /ai/receipt-scans/:id/confirm - Create purchase | 🟡 M | ⬜ |
| 7 | DELETE /ai/receipt-scans/:id - Delete scan | 🟢 XS | ⬜ |

#### 2.2.2 Image Handling
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Accept multipart/form-data upload | 🔵 S | ⬜ |
| 2 | Compress image before processing | 🔵 S | ⬜ |
| 3 | Convert to base64 for Gemini | 🟢 XS | ⬜ |
| 4 | Store original in Supabase Storage | 🔵 S | ⬜ |

---

### 2.3 Frontend Receipt Scan UI
**Effort:** 🟠 L (2 hari)

#### 2.3.1 Camera/Upload Component
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create ReceiptScanner page | 🔵 S | ⬜ |
| 2 | Add camera capture button | 🔵 S | ⬜ |
| 3 | Add file upload option | 🔵 S | ⬜ |
| 4 | Image preview before send | 🔵 S | ⬜ |
| 5 | Loading state during AI process | 🔵 S | ⬜ |

#### 2.3.2 Results Preview & Edit
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Display extracted merchant name | 🟢 XS | ⬜ |
| 2 | Display extracted date | 🟢 XS | ⬜ |
| 3 | Display items table (editable) | 🟡 M | ⬜ |
| 4 | Add/remove items | 🔵 S | ⬜ |
| 5 | Edit price/qty inline | 🔵 S | ⬜ |
| 6 | Show total & validation | 🔵 S | ⬜ |
| 7 | Match items to existing products | 🟡 M | ⬜ |
| 8 | Confirm button → create purchase | 🔵 S | ⬜ |

---

## 🔴 AI-002: Vision - Auto-Detect Produk dari Foto

### 3.1 Product Detection
**Effort:** 🟡 M (1 hari)

#### 3.1.1 API Endpoint
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | POST /ai/vision/detect-product - Upload & detect | 🟡 M | ⬜ |
| 2 | Create prompt for product detection | 🔵 S | ⬜ |
| 3 | Return: name, category suggestion, price suggestion | 🔵 S | ⬜ |

#### 3.1.2 Frontend Integration
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Add AI button to AddProduct form | 🔵 S | ⬜ |
| 2 | Camera capture for product | 🔵 S | ⬜ |
| 3 | Auto-fill form fields from AI | 🔵 S | ⬜ |
| 4 | User can accept or modify | 🟢 XS | ⬜ |

---

## 🔴 AI-003: Text - Asisten Bisnis Natural Language

### 4.1 Business Assistant
**Effort:** 🟡 M (1 hari)

#### 4.1.1 API Endpoint
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | POST /ai/text/ask - Natural language query | 🟡 M | ⬜ |
| 2 | Gather business context (sales, inventory) | 🔵 S | ⬜ |
| 3 | Create system prompt for business assistant | 🔵 S | ⬜ |
| 4 | Parse and return response | 🔵 S | ⬜ |

#### 4.1.2 Frontend Chat UI
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create AskAI component | 🔵 S | ⬜ |
| 2 | Text input with send button | 🟢 XS | ⬜ |
| 3 | Display AI response | 🔵 S | ⬜ |
| 4 | Chat history (session only) | 🔵 S | ⬜ |
| 5 | Quick question suggestions | 🔵 S | ⬜ |

---

## 🔴 NOTIF-001: WhatsApp Alert Stok Habis

### 5.1 Low Stock Alert
**Effort:** 🔵 S (4 jam)

#### 5.1.1 Backend
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create scheduled job (cron) for morning | 🔵 S | ⬜ |
| 2 | Query products below minimum stock | 🔵 S | ⬜ |
| 3 | Format message for WhatsApp | 🔵 S | ⬜ |
| 4 | Send via WAHA API | 🔵 S | ⬜ |

#### 5.1.2 Settings
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Add alert time setting | 🟢 XS | ⬜ |
| 2 | Add enable/disable toggle | 🟢 XS | ⬜ |
| 3 | Add owner phone setting | 🟢 XS | ⬜ |

---

## 🔴 NOTIF-002: Laporan Harian Otomatis

### 6.1 Daily Report
**Effort:** 🔵 S (4 jam)

#### 6.1.1 Backend
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create scheduled job for 9 PM | 🔵 S | ⬜ |
| 2 | Calculate daily summary | 🔵 S | ⬜ |
| 3 | Format report message | 🔵 S | ⬜ |
| 4 | Send via WAHA API | 🔵 S | ⬜ |

---

## 🔴 KIT-001: Kitchen Display System

### 7.1 Kitchen Orders
**Effort:** 🟠 L (2-3 hari)

#### 7.1.1 Backend
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create KitchenOrderModule | 🟢 XS | ⬜ |
| 2 | GET /kitchen/orders - Active orders | 🔵 S | ⬜ |
| 3 | PUT /kitchen/orders/:id/status - Update status | 🔵 S | ⬜ |
| 4 | WebSocket for real-time updates | 🟡 M | ⬜ |

#### 7.1.2 Frontend Kitchen Display
| # | Sub-task | Effort | Status |
|:-:|----------|:------:|:------:|
| 1 | Create KitchenDisplay page | 🔵 S | ⬜ |
| 2 | Order cards grid layout | 🔵 S | ⬜ |
| 3 | Status: New (red) → Cooking (yellow) → Done (green) | 🔵 S | ⬜ |
| 4 | Tap to change status | 🔵 S | ⬜ |
| 5 | Timer per order | 🔵 S | ⬜ |
| 6 | Sound notification on new order | 🔵 S | ⬜ |
| 7 | Auto-notify cashier when done | 🔵 S | ⬜ |

---

## Summary Statistics

### By Epic

| Epic | Level 1 | Level 2 | Level 3 | Total Sub-tasks |
|------|:-------:|:-------:|:-------:|:---------------:|
| MIG-001 | 11 | 28 | 98 | 98 |
| AI-001 | 3 | 6 | 26 | 26 |
| AI-002 | 1 | 2 | 7 | 7 |
| AI-003 | 1 | 2 | 9 | 9 |
| NOTIF-001 | 1 | 2 | 7 | 7 |
| NOTIF-002 | 1 | 1 | 4 | 4 |
| KIT-001 | 1 | 2 | 11 | 11 |
| **TOTAL** | **19** | **43** | **162** | **162** |

### By Effort

| Effort | Count | Total Hours |
|--------|:-----:|:-----------:|
| 🟢 XS (1-2h) | 48 | 72h |
| 🔵 S (2-4h) | 78 | 234h |
| 🟡 M (4-8h) | 32 | 192h |
| 🟠 L (16-24h) | 4 | 80h |
| **TOTAL** | **162** | **578h (~72 days)** |

---

**Document Version:** 1.0.0  
**Created:** 19 Januari 2026  
**Author:** Tim Development BluePOS

---

*© 2026 BluePOS - POS untuk UMKM Indonesia*
