# Product Backlog - BluePOS UMKM

**Last Updated:** 19 Januari 2026  
**Project:** BluePOS - Sistem POS untuk UMKM Kecil  
**Platform:** React 19 + TypeScript + Vite (Frontend) + NestJS + PostgreSQL (Backend)  
**AI Engine:** Google Gemini 2.0 Flash (Multimodal)  
**Architecture:** Online-only, cloud-based (Supabase)

---

## 📋 Table of Contents

1. [Product Vision](#product-vision)
2. [Target Users](#target-users)
3. [User Personas](#user-personas)
4. [Current Features (Completed)](#current-features-completed)
5. [Backlog (High Priority)](#backlog-high-priority)
6. [Backlog (Medium Priority)](#backlog-medium-priority)
7. [Backlog (Low Priority)](#backlog-low-priority)
8. [Technical Debt](#technical-debt)
9. [Release Roadmap](#release-roadmap)

---

## Product Vision

### Fokus UMKM Kecil

BluePOS adalah sistem POS **ringan dan terjangkau** yang dirancang khusus untuk **UMKM kecil** di Indonesia:

| Target Bisnis | Karakteristik |
|---------------|---------------|
| 🏪 Warung & Toko Kelontong | Penjualan harian sederhana |
| ☕ Café & Kedai Kopi | 1-5 meja, order management |
| 🍜 Warung Makan | Kasir + dapur sederhana |
| 👕 Toko Retail Kecil | < 500 SKU produk |

### Core Values

| Value | Deskripsi |
|-------|-----------|
| 💰 **Terjangkau** | Total biaya < Rp 200.000/bulan |
| 🎯 **Simpel** | Bisa dipakai tanpa training |
| 🤖 **AI Cerdas** | Gemini Flash Multimodal |
| 📱 **Mobile First** | Works on budget Android |
| 🇮🇩 **100% Indonesia** | Interface Bahasa Indonesia |

### AI Strategy: Gemini Flash Multimodal

BluePOS menggunakan **satu AI model saja** untuk semua kebutuhan:

```
┌─────────────────────────────────────────────────────┐
│           🤖 GEMINI 2.0 FLASH (MULTIMODAL)          │
├─────────────────────────────────────────────────────┤
│  📸 VISION                │  💬 TEXT                │
│  ────────────────────     │  ────────────────────   │
│  • Scan nota belanja      │  • Asisten bisnis       │
│  • Detect produk dari foto │  • Tanya jawab laporan  │
│  • Extract data gambar    │  • Kategorisasi otomatis│
└─────────────────────────────────────────────────────┘
```

**Keuntungan satu model:**
- ✅ Biaya murah (~$5/bulan)
- ✅ Satu API untuk manage
- ✅ Konsisten experience
- ✅ Tidak perlu OCR terpisah

---

## Target Users

### Primary: UMKM Mikro

| Kriteria | Spesifikasi |
|----------|-------------|
| Omzet | < Rp 50 juta/bulan |
| Karyawan | 1-3 orang |
| Produk | < 500 SKU |
| Lokasi | 1 outlet saja |
| Device | HP Android budget |

### NOT Target (Out of Scope)

- ❌ Enterprise dengan banyak cabang
- ❌ Bisnis yang butuh offline mode
- ❌ Toko dengan > 1000 SKU
- ❌ Butuh integrasi ERP kompleks

---

## User Personas

### 👤 Persona 1: Pemilik UMKM (Owner)

**Profile:**
| Field | Value |
|-------|-------|
| Nama | Pak Budi |
| Usaha | Warung Makan Padang |
| Umur | 45 tahun |
| HP | Android budget (RAM 3GB) |
| Tech Level | Rendah (WA & FB saja) |

**Pain Points:**
- 😫 Catatan manual sering hilang
- 😫 Tidak tahu profit asli
- 😫 Input nota belanja lama
- 😫 Tidak tahu stok tersisa

**Goals:**
- ✅ Lihat profit harian dari HP
- ✅ Terima notifikasi stok habis
- ✅ Foto nota langsung jadi data
- ✅ Laporan simple yang mudah dibaca

---

### 💰 Persona 2: Kasir

**Profile:**
| Field | Value |
|-------|-------|
| Nama | Dewi |
| Peran | Kasir + Anak Pemilik |
| Umur | 22 tahun |
| Device | HP/Tablet |
| Tech Level | Medium |

**Pain Points:**
- 😫 Antrian panjang saat ramai
- 😫 Salah hitung kembalian
- 😫 Tutup kasir lama

**Goals:**
- ✅ Input order dalam 15 detik
- ✅ Hitung kembalian otomatis
- ✅ Tutup kasir dalam 5 menit

---

### 👨‍🍳 Persona 3: Staff Dapur

**Profile:**
| Field | Value |
|-------|-------|
| Nama | Mas Ridwan |
| Peran | Koki Warung |
| Umur | 35 tahun |
| Device | Tablet di dapur |
| Tech Level | Rendah |

**Pain Points:**
- 😫 Order tidak jelas
- 😫 Harus teriak ke kasir
- 😫 Lupa urutan pesanan

**Goals:**
- ✅ Order muncul otomatis di layar
- ✅ Jelas apa yang harus dimasak
- ✅ Satu tap untuk tandai selesai

---

### 🙋 Persona 4: Customer

**Profile:**
| Field | Value |
|-------|-------|
| Nama | Mbak Sarah |
| Peran | Pelanggan tetap |
| Umur | 28 tahun |
| Device | Smartphone |
| Tech Level | Tinggi |

**Goals:**
- ✅ Pesan tanpa tunggu waiter
- ✅ Bayar dengan QRIS
- ✅ Pelayanan cepat

---

## Current Features (Completed) ✅

### Core POS
- [x] Interface POS dengan cart
- [x] Search produk cepat
- [x] Multiple payment (Cash, QRIS, Transfer)
- [x] Cetak struk thermal
- [x] Kirim struk via WhatsApp
- [x] Keyboard shortcuts

### Product Management
- [x] CRUD produk
- [x] Kategori produk
- [x] Upload foto produk
- [x] Stok tracking
- [x] Alert stok minimum
- [x] Harga jual & modal

### Sales Management
- [x] Daftar penjualan
- [x] Filter by tanggal
- [x] Detail transaksi
- [x] Void/cancel dengan alasan

### Inventory
- [x] Stok berkurang saat jual
- [x] Stok bertambah saat beli
- [x] History pergerakan
- [x] Stock opname sederhana

### Reports (Simple)
- [x] Ringkasan harian
- [x] Laporan penjualan
- [x] Laporan produk laris
- [x] Laporan stok
- [x] Export PDF

### WhatsApp Integration
- [x] OTP via WhatsApp
- [x] Kirim struk ke customer
- [x] Notifikasi ke owner

---

## Backlog (High Priority) 🔴

### MIG-001: Migrasi Data dari IndexedDB ke Backend/Supabase
**Priority:** 🔴 CRITICAL  
**Sprint:** 5-6  
**Effort:** X-Large

> ⚠️ **PREREQUISITE** - Harus selesai sebelum fitur lain bisa dikembangkan lebih lanjut

```
Sebagai Tim Development,
Kami ingin memigrasikan semua data dari IndexedDB (browser local storage) ke Backend NestJS + Supabase
Agar sistem bisa diakses dari berbagai device dan data tersimpan aman di cloud

Latar Belakang:
- Saat ini data tersimpan di IndexedDB (browser)
- Data hilang jika browser di-clear atau ganti device
- Tidak bisa sync antar device
- Tidak ada backup otomatis

Target:
- Semua data pindah ke PostgreSQL (Supabase)
- API endpoints tersedia untuk semua operasi CRUD
- Frontend menggunakan API bukan lagi IndexedDB
- Existing data user bisa di-export dan di-import ke cloud
```

#### Phase 1: Backend API Development
**Sprint 5 | Effort: Large**

```
Kriteria:
✓ Setup Prisma schema sesuai existing data model
✓ Generate migration files
✓ Create API endpoints untuk:
  - Auth (login, register, OTP)
  - Products (CRUD)
  - Sales (CRUD)
  - Purchases (CRUD)
  - Inventory (stok, transfer)
  - Customers & Suppliers (CRUD)
  - Expenses (CRUD)
  - Reports (read)
✓ API documentation (Swagger)
✓ Unit tests for all endpoints
✓ Deploy ke Railway

Tech Stack:
- NestJS 10.x
- Prisma ORM
- PostgreSQL 15 (Supabase)
- JWT Authentication
- Swagger/OpenAPI
```

#### Phase 2: Frontend API Integration
**Sprint 6 | Effort: Large**

```
Kriteria:
✓ Replace semua IndexedDB calls dengan API calls
✓ Setup Axios client dengan interceptors
✓ Handle authentication state
✓ Implement loading states
✓ Implement error handling
✓ Implement offline detection (show warning)
✓ Remove IndexedDB dependencies

Files to Update:
- services/*.ts (semua service files)
- contexts/AuthContext.tsx
- hooks/useProducts.ts, useSales.ts, etc.
- utils/api.ts (new)
```

#### Phase 3: Data Migration Tool
**Sprint 6 | Effort: Medium**

```
Kriteria:
✓ Export tool: IndexedDB → JSON file
✓ Import tool: JSON file → Supabase via API
✓ Data validation sebelum import
✓ Conflict resolution (duplicate handling)
✓ Progress indicator
✓ Rollback capability
✓ User-friendly UI untuk migration wizard

Flow:
1. User buka migration wizard
2. Export data lama ke JSON
3. Login ke akun cloud baru
4. Upload JSON untuk import
5. Validasi dan preview
6. Confirm import
7. Selesai - data ada di cloud
```

#### Migration Checklist

| Entity | IndexedDB | API Endpoint | Migration |
|--------|:---------:|:------------:|:---------:|
| Users | ✅ | 🚧 /auth/* | 📋 |
| Products | ✅ | 🚧 /products | 📋 |
| Categories | ✅ | 🚧 /categories | 📋 |
| Sales | ✅ | 🚧 /sales | 📋 |
| Sale Items | ✅ | 🚧 /sales/:id/items | 📋 |
| Purchases | ✅ | 🚧 /purchases | 📋 |
| Customers | ✅ | 🚧 /customers | 📋 |
| Suppliers | ✅ | 🚧 /suppliers | 📋 |
| Expenses | ✅ | 🚧 /expenses | 📋 |
| Inventory | ✅ | 🚧 /inventory | 📋 |
| Settings | ✅ | 🚧 /settings | 📋 |

#### Risks & Mitigation

| Risk | Impact | Mitigation |
|------|:------:|------------|
| Data loss during migration | 🔴 High | Mandatory backup sebelum migrate |
| API downtime | 🟡 Medium | Graceful fallback, retry mechanism |
| Large data volume | 🟡 Medium | Batch processing, progress bar |
| User confusion | 🟡 Medium | Step-by-step wizard dengan panduan |

---

### AI-001: Vision - Scan Nota Pembelian
**Priority:** 🔴 CRITICAL  
**Sprint:** 7  
**Effort:** Large

```
Sebagai Pemilik UMKM,
Saya ingin foto nota belanja dari pasar dan otomatis jadi data pembelian
Agar tidak perlu input manual satu per satu

Kriteria:
✓ Foto nota dengan kamera HP
✓ Gemini Flash langsung extract data (tanpa OCR terpisah)
✓ Tampil preview: toko, tanggal, items, total
✓ Bisa edit jika ada salah
✓ Simpan otomatis update stok
✓ Proses < 5 detik

Tech Stack:
- Gemini 2.0 Flash (Multimodal Vision)
- Supabase Storage (image)
```

---

### AI-002: Vision - Auto-Detect Produk dari Foto
**Priority:** 🔴 HIGH  
**Sprint:** 8  
**Effort:** Medium

```
Sebagai Pemilik UMKM,
Saya ingin foto produk baru dan sistem otomatis detect namanya
Agar tidak perlu ketik manual nama produk

Kriteria:
✓ Upload foto produk
✓ AI suggest nama produk
✓ AI suggest kategori
✓ AI suggest harga (berdasarkan produk serupa)
✓ Owner tinggal konfirmasi

Tech Stack:
- Gemini 2.0 Flash (Multimodal Vision)
```

---

### AI-003: Text - Asisten Bisnis Natural Language
**Priority:** 🔴 HIGH  
**Sprint:** 9  
**Effort:** Medium

```
Sebagai Pemilik UMKM,
Saya ingin tanya ke sistem dengan bahasa biasa
Agar tidak perlu navigasi menu yang rumit

Contoh Pertanyaan:
- "Berapa omzet minggu ini?"
- "Produk apa yang paling laris?"
- "Kapan terakhir beli beras?"
- "Stok apa yang hampir habis?"

Kriteria:
✓ Input teks atau voice
✓ Jawaban dalam Bahasa Indonesia
✓ Jawaban singkat dan jelas
✓ Bisa follow-up question

Tech Stack:
- Gemini 2.0 Flash (Text)
```

---

### NOTIF-001: WhatsApp Alert Stok Habis
**Priority:** 🔴 HIGH  
**Sprint:** 7  
**Effort:** Small

```
Sebagai Pemilik UMKM,
Saya ingin dapat WhatsApp otomatis jika ada stok yang hampir habis
Agar bisa beli sebelum kehabisan

Kriteria:
✓ Alert saat stok < minimum
✓ Kirim 1x sehari (pagi)
✓ List produk yang perlu dibeli
✓ Bisa langsung klik buat PO
```

---

### NOTIF-002: Laporan Harian Otomatis via WhatsApp
**Priority:** 🔴 HIGH  
**Sprint:** 8  
**Effort:** Small

```
Sebagai Pemilik UMKM,
Saya ingin dapat laporan harian otomatis via WhatsApp
Agar tidak perlu buka app untuk lihat hasil hari ini

Kriteria:
✓ Kirim jam 9 malam
✓ Isi: Omzet, Profit, Transaksi, Top Product
✓ Format simple dan readable
✓ Bisa reply untuk tanya detail
```

---

### KIT-001: Kitchen Display System
**Priority:** 🔴 HIGH  
**Sprint:** 10  
**Effort:** Large

```
Sebagai Koki,
Saya ingin order baru muncul di layar dapur
Agar tidak perlu teriak ke kasir

Kriteria:
✓ Order muncul real-time
✓ Sound notification
✓ Detail menu + catatan
✓ Tap untuk tandai "sedang masak"
✓ Tap untuk tandai "selesai"
✓ Notifikasi ke kasir saat selesai
```

---

## Backlog (Medium Priority) 🟡

### QR-001: Self-Order via QR Code
**Priority:** 🟡 MEDIUM  
**Sprint:** 11  
**Effort:** Large

```
Sebagai Customer,
Saya ingin scan QR di meja untuk order sendiri
Agar tidak perlu tunggu waiter

Kriteria:
✓ QR code per meja
✓ Menu digital dengan foto
✓ Pilih varian & add-ons
✓ Submit order langsung ke dapur
✓ Track status pesanan
```

---

### PAY-001: QRIS Payment Integration
**Priority:** 🟡 MEDIUM  
**Sprint:** 12  
**Effort:** Medium

```
Sebagai Kasir,
Saya ingin tampilkan QR QRIS untuk customer bayar
Agar tidak perlu tukar uang cash

Kriteria:
✓ Generate QRIS dinamis
✓ Amount terisi otomatis
✓ Konfirmasi pembayaran real-time
✓ Print struk otomatis setelah bayar
```

---

### REP-001: Export Laporan ke Excel
**Priority:** 🟡 MEDIUM  
**Sprint:** 9  
**Effort:** Small

```
Sebagai Owner,
Saya ingin export laporan ke Excel
Agar bisa diolah lebih lanjut atau kasih ke akuntan

Kriteria:
✓ Export penjualan
✓ Export pembelian
✓ Export stok
✓ Format Excel (.xlsx)
```

---

### PROD-001: Bundle/Paket Produk
**Priority:** 🟡 MEDIUM  
**Sprint:** 10  
**Effort:** Medium

```
Sebagai Owner,
Saya ingin buat paket hemat dari beberapa produk
Agar bisa kasih harga khusus untuk bundle

Kriteria:
✓ Gabungkan beberapa produk
✓ Set harga paket (lebih murah dari total)
✓ Stok berkurang otomatis per komponen
```

---

## Backlog (Low Priority) 🟢

### LOYALTY-001: Point Rewards Sederhana
**Priority:** 🟢 LOW  
**Sprint:** Future

```
Sebagai Owner,
Saya ingin kasih point ke customer langganan
Agar customer lebih loyal

Kriteria:
✓ Point per transaksi
✓ Redeem untuk diskon
✓ Simpel tanpa tier
```

---

### PROMO-001: Diskon & Promo Sederhana
**Priority:** 🟢 LOW  
**Sprint:** Future

```
Sebagai Owner,
Saya ingin buat promo harga khusus
Agar bisa tarik customer baru

Kriteria:
✓ Diskon persentase
✓ Diskon nominal
✓ Periode promo (mulai-selesai)
✓ Apply otomatis di POS
```

---

### MOBILE-001: Mobile App (React Native)
**Priority:** 🟢 LOW  
**Sprint:** Future

```
Sebagai Owner,
Saya ingin app khusus di HP (bukan browser)
Agar lebih cepat aksesnya

Kriteria:
✓ iOS & Android
✓ Push notification
✓ Offline view (read-only)
```

---

## Technical Debt

### TD-001: Optimize Image Upload
- Compress image sebelum upload
- Generate thumbnail
- Lazy loading

### TD-002: Caching Strategy
- Cache produk di browser
- Cache laporan yang sering diakses
- Reduce API calls

### TD-003: Error Handling
- Better error messages
- Retry mechanism
- Offline detection

### TD-004: Performance Monitoring
- Track page load time
- Track API response time
- Track error rate

---

## Release Roadmap

### Phase 0: Migration (Feb 2026) 🔴 CRITICAL
- [ ] **MIG-001:** Backend API Development
- [ ] **MIG-001:** Frontend API Integration  
- [ ] **MIG-001:** Data Migration Tool
- [ ] Deprecate IndexedDB

### Phase 1: MVP (Jan-Feb 2026) ✅
- [x] Core POS (with IndexedDB)
- [x] Product Management
- [x] Basic Reports
- [x] WhatsApp Integration

### Phase 2: AI Features (Mar-Apr 2026) 🚧
- [ ] AI Vision: Scan Nota
- [ ] AI Vision: Detect Produk
- [ ] AI Text: Asisten Bisnis
- [ ] WhatsApp Alerts

### Phase 3: Restaurant (May-Jun 2026) 📋
- [ ] Kitchen Display
- [ ] Self-Order QR
- [ ] Table Management

### Phase 4: Growth (Jul-Sep 2026) 📋
- [ ] QRIS Payment
- [ ] Point Rewards
- [ ] Promo & Diskon
- [ ] Advanced Reports

### Phase 5: Scale (Oct-Dec 2026) 🔮
- [ ] Mobile Apps
- [ ] Multi-outlet (basic)
- [ ] Marketplace Integration

---

## Sprint Planning

### Current Sprint: 5 (Feb 2026)
**Focus:** 🔴 MIG-001 Phase 1 - Backend API Development

| Task | Status | Assignee |
|------|--------|----------|
| Prisma schema setup | 🚧 In Progress | Backend |
| Auth endpoints (JWT + OTP) | 🚧 In Progress | Backend |
| Product CRUD endpoints | 📋 Todo | Backend |
| Sales CRUD endpoints | 📋 Todo | Backend |
| Purchase CRUD endpoints | 📋 Todo | Backend |
| Deploy to Railway | 📋 Todo | DevOps |
| Swagger documentation | 📋 Todo | Backend |

### Next Sprint: 6 (Feb-Mar 2026)
**Focus:** 🔴 MIG-001 Phase 2 & 3 - Frontend Integration + Migration Tool

| Task | Status | Assignee |
|------|--------|----------|
| Replace IndexedDB with API | 📋 Todo | Frontend |
| Axios client setup | 📋 Todo | Frontend |
| Auth state management | 📋 Todo | Frontend |
| Export IndexedDB to JSON | 📋 Todo | Frontend |
| Import JSON to Supabase | 📋 Todo | Backend |
| Migration wizard UI | 📋 Todo | Frontend |
| Testing & QA | 📋 Todo | QA |

### Sprint 7 (Mar 2026)
**Focus:** AI Vision - Scan Nota

### Sprint 8 (Apr 2026)
**Focus:** AI Vision - Detect Produk + WA Alerts

---

## Definition of Done

Sebuah feature dianggap DONE jika:
- [ ] Code sudah di-review
- [ ] Unit tests passing
- [ ] E2E tests passing
- [ ] Dokumentasi updated
- [ ] Demo ke stakeholder
- [ ] Deploy ke production
- [ ] No critical bugs

---

## Prioritization Criteria

| Kriteria | Weight |
|----------|--------|
| User Impact | 40% |
| Business Value | 30% |
| Effort | 20% |
| Technical Risk | 10% |

**Priority Levels:**
- 🔴 **CRITICAL:** Must have untuk bisnis jalan
- 🟡 **MEDIUM:** Nice to have, improve experience
- 🟢 **LOW:** Future enhancement

---

**Document Version:** 2.0.0  
**Last Updated:** 19 Januari 2026  
**Next Review:** 19 Februari 2026

---

*© 2026 BluePOS - POS untuk UMKM Indonesia*
