# Task Cards - BluePOS Development

**Project:** BluePOS - Sistem POS untuk UMKM  
**Format:** Task Cards untuk Trello/Jira/Notion  
**Last Updated:** 19 Januari 2026

---

## 🏷️ Legend

| Label | Effort | Waktu |
|:-----:|--------|:-----:|
| 🟢 | XS | 1-2 jam |
| 🔵 | S | 2-4 jam |
| 🟡 | M | 4-8 jam |
| 🟠 | L | 2-3 hari |
| 🔴 | XL | 4-5 hari |

---

# 🔴 EPIC: MIG-001 - Migrasi ke Backend

## Sprint 5: Backend API Development

---

### 📋 MIG-001-01: Setup Project NestJS
🟢 XS | Sprint 5

Inisialisasi project NestJS baru dengan struktur folder, dependencies, dan konfigurasi dasar untuk memulai development backend API.

- [ ] Create project dengan `nest new`
- [ ] Setup folder structure
- [ ] Install dependencies
- [ ] Setup .env
- [ ] Configure linter

---

### 📋 MIG-001-02: Setup Database Supabase
🟢 XS | Sprint 5

Koneksi ke database Supabase dan inisialisasi Prisma ORM untuk akses database cloud.

- [ ] Create project di Supabase
- [ ] Get connection string
- [ ] Initialize Prisma
- [ ] Test connection

---

### 📋 MIG-001-03: Design Prisma Schema
🟡 M | Sprint 5

Definisi semua model database (User, Product, Sale, Purchase, dll) dengan relasi dan index yang tepat.

- [ ] Define semua models
- [ ] Add relations & indexes
- [ ] Run migration
- [ ] Generate client

---

### 📋 MIG-001-04: Auth - JWT Setup
🔵 S | Sprint 5

Setup JWT authentication dengan NestJS Passport untuk mengamankan semua API endpoints.

- [ ] Install JWT packages
- [ ] Create AuthModule
- [ ] Create JwtStrategy & Guard
- [ ] Configure secrets

---

### 📋 MIG-001-05: Auth - Register Endpoint
🟡 M | Sprint 5

Endpoint untuk registrasi user baru dengan validasi input dan password hashing.

**POST /auth/register**
- [ ] Create RegisterDto
- [ ] Validate input
- [ ] Hash password
- [ ] Create user

---

### 📋 MIG-001-06: Auth - Login Endpoint
🟡 M | Sprint 5

Endpoint login dengan phone & password, return JWT tokens.

**POST /auth/login**
- [ ] Find user by phone
- [ ] Verify password
- [ ] Generate tokens
- [ ] Return user data

---

### 📋 MIG-001-07: Auth - OTP WhatsApp
🟡 M | Sprint 5

Verifikasi OTP via WhatsApp untuk keamanan tambahan saat login.

**POST /auth/send-otp, /auth/verify-otp**
- [ ] Generate OTP
- [ ] Send via WAHA
- [ ] Verify & return tokens

---

### 📋 MIG-001-08: Products - CRUD API
🟡 M | Sprint 5

Full CRUD endpoints untuk manajemen produk dengan pagination dan search.

**GET/POST/PUT/DELETE /products**
- [ ] Create ProductModule
- [ ] Implement CRUD
- [ ] Add pagination & search
- [ ] Filter by category

---

### 📋 MIG-001-09: Categories - CRUD API
🔵 S | Sprint 5

CRUD endpoints untuk kategori produk.

**GET/POST/PUT/DELETE /categories**
- [ ] Create CategoryModule
- [ ] Implement CRUD

---

### 📋 MIG-001-10: Product Image Upload
🔵 S | Sprint 5

Upload foto produk ke Supabase Storage dengan kompresi otomatis.

**POST /products/:id/image**
- [ ] Setup Storage bucket
- [ ] Compress image
- [ ] Upload & return URL

---

### 📋 MIG-001-11: Sales - CRUD API
🟠 L | Sprint 5

CRUD endpoints untuk transaksi penjualan termasuk auto-deduct stok.

**GET/POST/DELETE /sales**
- [ ] Create with items
- [ ] Calculate totals
- [ ] Deduct stock
- [ ] Filter & summary

---

### 📋 MIG-001-12: Purchases - CRUD API
🟡 M | Sprint 5

CRUD endpoints untuk pembelian dengan auto-add stok dan update HPP.

**GET/POST/DELETE /purchases**
- [ ] Create with items
- [ ] Add stock
- [ ] Update HPP

---

### 📋 MIG-001-13: Customers & Suppliers API
🔵 S | Sprint 5

CRUD endpoints untuk data pelanggan dan supplier.

**CRUD /customers, /suppliers**
- [ ] Create modules
- [ ] Implement CRUD

---

### 📋 MIG-001-14: Expenses API
🔵 S | Sprint 5

CRUD endpoints untuk pencatatan pengeluaran operasional.

**CRUD /expenses, /expense-categories**
- [ ] Create ExpenseModule
- [ ] Implement CRUD
- [ ] Filter by date

---

### 📋 MIG-001-15: Inventory API
🟡 M | Sprint 5

Endpoints untuk melihat stok, stok rendah, dan adjustment manual.

**GET /inventory, /inventory/low-stock**
- [ ] Create module
- [ ] Stock per product
- [ ] Low stock alerts
- [ ] Manual adjustment

---

### 📋 MIG-001-16: Reports API
🟡 M | Sprint 5

Endpoints untuk laporan penjualan dan profit/loss.

**GET /reports/sales/daily, /reports/profit-loss**
- [ ] Daily summary
- [ ] Period comparison
- [ ] P&L calculation

---

### 📋 MIG-001-17: Deploy Backend ke Railway
🔵 S | Sprint 5

Deploy backend ke Railway untuk production environment.

- [ ] Create Railway project
- [ ] Connect GitHub
- [ ] Set env variables
- [ ] Test endpoints

---

### 📋 MIG-001-18: API Documentation (Swagger)
🔵 S | Sprint 5

Setup Swagger UI untuk dokumentasi API otomatis.

- [ ] Install Swagger
- [ ] Add decorators
- [ ] Setup /api/docs

---

## Sprint 6: Frontend Integration

---

### 📋 MIG-001-19: Setup Axios Client
🔵 S | Sprint 6

Setup HTTP client dengan interceptors untuk auth dan error handling.

- [ ] Create api.ts
- [ ] Request interceptor
- [ ] Response interceptor

---

### 📋 MIG-001-20: Token Management
🟡 M | Sprint 6

Implementasi penyimpanan token, auto-refresh, dan auto-logout saat expired.

- [ ] Store in localStorage
- [ ] Token refresh
- [ ] Auto-logout on 401

---

### 📋 MIG-001-21: Migrate ProductService
🟡 M | Sprint 6

Ganti semua IndexedDB calls dengan API calls untuk produk.

- [ ] Update methods
- [ ] Add loading states
- [ ] Handle errors

---

### 📋 MIG-001-22: Migrate SalesService
🟡 M | Sprint 6

Ganti IndexedDB dengan API untuk penjualan, update POS component.

- [ ] Update methods
- [ ] Update POS
- [ ] Test flow

---

### 📋 MIG-001-23: Migrate Remaining Services
🟡 M | Sprint 6

Migrate semua service tersisa ke API calls.

- [ ] Category, Customer, Supplier
- [ ] Purchase, Expense
- [ ] Inventory, Report

---

### 📋 MIG-001-24: Update Auth Components
🟡 M | Sprint 6

Update Login dan Register untuk menggunakan API baru.

- [ ] Update AuthContext
- [ ] Update Login
- [ ] Update Register
- [ ] Test OTP flow

---

### 📋 MIG-001-25: Loading & Error States
🟡 M | Sprint 6

Implementasi loading indicators, toast notifications, dan offline warning.

- [ ] Global loading
- [ ] Toast system
- [ ] Error handling
- [ ] Offline warning

---

### 📋 MIG-001-26: Export Tool (IndexedDB → JSON)
🟡 M | Sprint 6

Tool untuk export semua data dari IndexedDB ke file JSON.

- [ ] Export all tables
- [ ] Combine to JSON
- [ ] Download file

---

### 📋 MIG-001-27: Import Tool (JSON → Supabase)
🟡 M | Sprint 6

Tool untuk import data JSON ke database cloud via API.

- [ ] Parse JSON
- [ ] Validate data
- [ ] Import with progress
- [ ] Handle duplicates

---

### 📋 MIG-001-28: Migration Wizard UI
🟡 M | Sprint 6

Step-by-step wizard untuk memandu user migrasi data ke cloud.

- [ ] Create wizard component
- [ ] Export step
- [ ] Login/Register step
- [ ] Import step
- [ ] Success message

---

# 🔴 EPIC: AI-001 - Scan Nota Pembelian

## Sprint 7

---

### 📋 AI-001-01: Gemini API Setup
🔵 S | Sprint 7

Integrasi Gemini Flash API untuk fitur AI multimodal.

- [ ] Install @google/genai
- [ ] Create GeminiModule
- [ ] Configure API key
- [ ] Test generation

---

### 📋 AI-001-02: Receipt Extraction Logic
🟡 M | Sprint 7

Logic untuk extract data (toko, tanggal, items, total) dari foto nota.

- [ ] Create prompt
- [ ] Define JSON schema
- [ ] Parse response
- [ ] Add confidence score

---

### 📋 AI-001-03: Scan Receipt API
🟡 M | Sprint 7

Endpoint untuk upload foto nota dan return data hasil extraction.

**POST /ai/vision/scan-receipt**
- [ ] Accept image upload
- [ ] Compress & process
- [ ] Store result

---

### 📋 AI-001-04: Scanner UI - Camera
🔵 S | Sprint 7

UI untuk capture foto nota dari kamera atau upload file.

- [ ] Camera capture
- [ ] File upload
- [ ] Image preview
- [ ] Loading state

---

### 📋 AI-001-05: Scanner UI - Results
🟡 M | Sprint 7

UI untuk review, edit, dan konfirmasi hasil scan sebelum simpan.

- [ ] Display data
- [ ] Editable table
- [ ] Match products
- [ ] Confirm & save

---

# 🔴 EPIC: AI-002 - Auto-Detect Produk

## Sprint 8

---

### 📋 AI-002-01: Product Detection API
🔵 S | Sprint 8

Endpoint untuk detect nama dan kategori produk dari foto.

**POST /ai/vision/detect-product**
- [ ] Create prompt
- [ ] Return name, category, price

---

### 📋 AI-002-02: Add Product with AI
🔵 S | Sprint 8

Integrasi AI detection ke form tambah produk untuk auto-fill.

- [ ] Add AI button
- [ ] Camera capture
- [ ] Auto-fill form

---

# 🔴 EPIC: AI-003 - Asisten Bisnis

## Sprint 9

---

### 📋 AI-003-01: Business Assistant API
🟡 M | Sprint 9

Endpoint untuk tanya jawab bisnis dengan natural language Indonesia.

**POST /ai/text/ask**
- [ ] Gather context
- [ ] Create prompt
- [ ] Return answer

---

### 📋 AI-003-02: Ask AI UI
🔵 S | Sprint 9

UI chat sederhana untuk bertanya ke AI assistant.

- [ ] Text input
- [ ] Display response
- [ ] Quick suggestions

---

# 🔴 EPIC: NOTIF-001 - WhatsApp Alerts

## Sprint 7

---

### 📋 NOTIF-001-01: Low Stock Alert
🔵 S | Sprint 7

Scheduled job untuk kirim WA alert jika ada produk stok rendah.

- [ ] Cron job (pagi)
- [ ] Query low stock
- [ ] Send via WAHA

---

### 📋 NOTIF-001-02: Alert Settings
🟢 XS | Sprint 7

Setting untuk mengatur waktu dan toggle alert stok.

- [ ] Time setting
- [ ] Enable/disable toggle

---

# 🔴 EPIC: NOTIF-002 - Laporan Harian

## Sprint 8

---

### 📋 NOTIF-002-01: Daily Report via WA
🔵 S | Sprint 8

Scheduled job untuk kirim laporan harian otomatis jam 9 malam.

- [ ] Cron job (21:00)
- [ ] Calculate summary
- [ ] Format & send

---

# 🔴 EPIC: KIT-001 - Kitchen Display

## Sprint 10

---

### 📋 KIT-001-01: Kitchen Orders API
🔵 S | Sprint 10

Endpoints untuk get active orders dan update status.

**GET /kitchen/orders, PUT .../status**
- [ ] Create module
- [ ] Get active orders
- [ ] Update status

---

### 📋 KIT-001-02: Real-time Updates
🟡 M | Sprint 10

WebSocket untuk push updates saat ada order baru atau status change.

- [ ] Setup WebSocket
- [ ] Emit on new order
- [ ] Emit on status change

---

### 📋 KIT-001-03: Kitchen Display UI
🟡 M | Sprint 10

UI layar dapur dengan order cards, status colors, dan sound notification.

- [ ] Order cards grid
- [ ] Status colors
- [ ] Tap to change
- [ ] Timer & sound

---

# 📊 Summary

**Total: 43 Task Cards**

| Sprint | Focus | Cards |
|:------:|-------|:-----:|
| 5 | Backend API | 18 |
| 6 | Frontend Integration | 10 |
| 7 | AI Scan + Alerts | 7 |
| 8 | AI Detect + Report | 3 |
| 9 | AI Assistant | 2 |
| 10 | Kitchen Display | 3 |

**Estimated: ~23 hari kerja**

---

*© 2026 BluePOS*
