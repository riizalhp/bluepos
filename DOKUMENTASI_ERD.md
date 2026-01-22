# Entity Relationship Diagram (ERD) - BluePOS Admin

**Database:** PostgreSQL 15 (Supabase Cloud)  
**Architecture:** Online-only, cloud-based database  
**ORM:** Prisma  
**Last Updated:** January 14, 2026

## Important Notes

- ✅ All data stored in **PostgreSQL** (Supabase managed database)
- ✅ Cloud-based storage - no local database
- ✅ Real-time updates via WebSocket
- ✅ Requires internet connection
- ❌ No IndexedDB or offline storage

## Diagram ERD (Mermaid)

```mermaid
erDiagram
    CUSTOMER ||--o{ SALE : makes
    CUSTOMER ||--o{ BOOKING : has
    CUSTOMER ||--o{ CONTACT : has
    CUSTOMER }o--|| CUSTOMER_GROUP : belongs_to

    SUPPLIER ||--o{ PURCHASE : supplies
    SUPPLIER ||--o{ CONTACT : has

    PRODUCT ||--o{ SALE_ITEM : "is sold in"
    PRODUCT ||--o{ PURCHASE_ITEM : "is purchased in"
    PRODUCT ||--o{ INVENTORY : tracks
    PRODUCT ||--o{ PRODUCT_VARIATION : has
    PRODUCT ||--o{ ADDON_GROUP : has
    PRODUCT ||--o{ RECIPE_ITEM : contains
    PRODUCT }o--|| CATEGORY : belongs_to
    PRODUCT }o--|| BRAND : has
    PRODUCT }o--|| UNIT : uses

    CATEGORY ||--o{ PRODUCT : contains
    BRAND ||--o{ PRODUCT : manufactures
    UNIT ||--o{ PRODUCT : used_by

    SALE ||--o{ SALE_ITEM : contains
    SALE ||--o{ DISCOUNT : "uses"
    SALE }o--|| SYSTEM_USER : "sold by"

    PURCHASE ||--o{ PURCHASE_ITEM : contains
    PURCHASE }o--|| SYSTEM_USER : "purchased by"

    INGREDIENT ||--o{ RECIPE_ITEM : "used in"
    INGREDIENT ||--o{ INGREDIENT_STOCK : tracks

    PRODUCT_VARIATION ||--o{ VARIATION_OPTION : has
    ADDON_GROUP ||--o{ ADDON_OPTION : has

    BOOKING }o--|| KITCHEN_TABLE : reserves
    BOOKING }o--|| SYSTEM_USER : "assigned to"

    KITCHEN_ORDER ||--o{ KITCHEN_ITEM : contains
    KITCHEN_ITEM }o--|| PRODUCT : references

    SYSTEM_USER }o--|| ROLE : has
    SYSTEM_USER ||--o{ EXPENSE : creates

    EXPENSE }o--|| EXPENSE_CATEGORY : belongs_to

    STOCK_TRANSFER ||--o{ STOCK_TRANSFER_ITEM : contains

    DISCOUNT }o--|| CATEGORY : applies_to
    DISCOUNT }o--|| BRAND : applies_to
    DISCOUNT }o--|| PRODUCT : applies_to

    SALES_AGENT ||--o{ SALE : "commission from"
    SALES_COMMISSION }o--|| SALES_AGENT : "earned by"
    SALES_COMMISSION }o--|| SALE : "based on"

    SYSTEM_USER ||--o{ USER_SESSION : has
    SYSTEM_USER ||--o{ OTP_VERIFICATION : requests
    SYSTEM_USER ||--o{ NOTIFICATION : receives
    SYSTEM_USER ||--o{ ACTIVITY_LOG : generates

    CUSTOMER ||--o{ WHATSAPP_MESSAGE : receives
    SUPPLIER ||--o{ WHATSAPP_MESSAGE : receives

    SYSTEM_USER ||--o{ RECEIPT_SCAN : creates
    RECEIPT_SCAN ||--o{ RECEIPT_SCAN_ITEM : contains
    PURCHASE }o--o| RECEIPT_SCAN : "created from"
    EXPENSE }o--o| RECEIPT_SCAN : "created from"

    SYSTEM_USER ||--o{ STOCK_OPNAME : creates
    STOCK_OPNAME ||--o{ STOCK_OPNAME_ITEM : contains
    PRODUCT ||--o{ STOCK_OPNAME_ITEM : tracks

    PRODUCT ||--o{ AI_GENERATED_IMAGE : has
    SYSTEM_USER ||--o{ AI_GENERATED_IMAGE : requests

    %% Entities Definition
    CUSTOMER {
        string id PK
        string name
        string email
        string phone
        string businessName
        string taxNumber
        decimal creditLimit
        string payTerm
        decimal openingBalance
        decimal advanceBalance
        string addedOn
        string customerGroup FK
        string city
        string contactId FK
    }

    SUPPLIER {
        string id PK
        string contactId FK
        string businessName
        string name
        string email
        string phone
        string taxNumber
        string payTerm
        decimal openingBalance
        decimal advanceBalance
        string addedOn
        string address
        string[] suppliedItems
    }

    CONTACT {
        string id PK
        string name
        string email
        string phone
    }

    CUSTOMER_GROUP {
        string id PK
        string name
        decimal percentage
        string sellingPriceGroup
        string description
    }

    PRODUCT {
        string id PK
        string name
        string sku
        decimal price
        decimal stock
        string category FK
        string image
        string brand FK
        string businessLocation
        string productType
        decimal purchasePrice
        decimal taxAmount
        string taxName
        string unit FK
    }

    CATEGORY {
        string id PK
        string name
    }

    BRAND {
        string id PK
        string name
    }

    UNIT {
        string id PK
        string name
        string shortName
        boolean allowDecimal
    }

    PRODUCT_VARIATION {
        string id PK
        string name
        string productId FK
    }

    VARIATION_OPTION {
        string id PK
        string name
        decimal priceAdjustment
        string variationId FK
    }

    ADDON_GROUP {
        string id PK
        string name
        boolean allowMultiple
        boolean isRequired
        string productId FK
    }

    ADDON_OPTION {
        string id PK
        string name
        decimal price
        string addonGroupId FK
    }

    RECIPE_ITEM {
        string id PK
        string ingredientId FK
        string ingredientName
        decimal quantity
        string unit
        string productId FK
    }

    INGREDIENT {
        string id PK
        string name
        string sku
        decimal stock
        string unit FK
        decimal minStock
        string status
    }

    INGREDIENT_STOCK {
        string id PK
        string ingredientId FK
        decimal quantity
        string unit
        string lastUpdated
    }

    SALE {
        string id PK
        string ref
        string customer FK
        decimal total
        string status
        string date
        string[] discounts FK
        string soldBy FK
    }

    SALE_ITEM {
        string id PK
        string saleId FK
        string productId FK
        decimal quantity
        decimal unitPrice
        decimal subtotal
    }

    DISCOUNT {
        string id PK
        string name
        string startsAt
        string endsAt
        decimal amount
        decimal priority
        string brand FK
        string category FK
        string[] products FK
        string location
        boolean isActive
    }

    PURCHASE {
        string id PK
        string ref
        string supplier FK
        decimal total
        string status
        string date
        string purchasedBy FK
    }

    PURCHASE_ITEM {
        string id PK
        string purchaseId FK
        string productId FK
        decimal quantity
        decimal unitPrice
        decimal subtotal
    }

    BOOKING {
        string id PK
        string customerId FK
        string customerName
        string contactNo
        string tableId FK
        string tableName
        string staffId FK
        string staffName
        string startTime
        string endTime
        decimal guests
        string status
        string location
        string note
    }

    KITCHEN_TABLE {
        string id PK
        string name
        decimal capacity
        string location
        string status
    }

    KITCHEN_ORDER {
        string id PK
        string orderNumber
        string timestamp
        string status
        string source
        string table
        string customerName
        string platformId
    }

    KITCHEN_ITEM {
        string id PK
        string kitchenOrderId FK
        string name
        decimal quantity
        string[] modifiers
        string station
        string note
    }

    SYSTEM_USER {
        string id PK
        string username
        string name
        string email
        string role FK
        string status
        string branch
        string avatar
    }

    ROLE {
        string id PK
        string name
        string description
        decimal userCount
    }

    EXPENSE {
        string id PK
        string description
        decimal amount
        string date
        string categoryId FK
        string createdBy FK
        string location
    }

    EXPENSE_CATEGORY {
        string id PK
        string name
        string description
    }

    STOCK_TRANSFER {
        string id PK
        string ref
        string fromLocation
        string toLocation
        string status
        string date
    }

    STOCK_TRANSFER_ITEM {
        string id PK
        string transferId FK
        string productId FK
        decimal quantity
    }

    INVENTORY {
        string id PK
        string productId FK
        string location
        decimal quantity
        string lastUpdated
    }

    SALES_AGENT {
        string id PK
        string name
        string email
        string phone
        string address
        decimal commissionPercentage
    }

    SALES_COMMISSION {
        string id PK
        string saleId FK
        string agentId FK
        decimal amount
        string date
    }

    USER_SESSION {
        string id PK
        string userId FK
        string token
        string refreshToken
        string deviceInfo
        string ipAddress
        datetime createdAt
        datetime expiresAt
        boolean isActive
    }

    OTP_VERIFICATION {
        string id PK
        string userId FK
        string otpCode
        string purpose
        string sentTo
        string channel
        datetime createdAt
        datetime expiresAt
        boolean isVerified
        int attempts
    }

    NOTIFICATION {
        string id PK
        string userId FK
        string title
        string message
        string type
        string priority
        datetime createdAt
        boolean isRead
        string actionUrl
    }

    ACTIVITY_LOG {
        string id PK
        string userId FK
        string action
        string entity
        string entityId
        string oldValue
        string newValue
        string ipAddress
        string userAgent
        datetime timestamp
    }

    WHATSAPP_MESSAGE {
        string id PK
        string recipientId FK
        string recipientType
        string phoneNumber
        string message
        string templateId
        string status
        string wahaSessionId
        string wahaMessageId
        datetime sentAt
        datetime deliveredAt
        datetime readAt
        json metadata
    }

    RECEIPT_SCAN {
        string id PK
        string userId FK
        string receiptImage
        string receiptType
        string merchantName
        datetime receiptDate
        decimal totalAmount
        string currency
        string status
        json extractedData
        json rawOcrResult
        string linkedPurchaseId FK
        string linkedExpenseId FK
        datetime createdAt
        datetime updatedAt
    }

    RECEIPT_SCAN_ITEM {
        string id PK
        string receiptScanId FK
        string itemName
        decimal quantity
        decimal unitPrice
        decimal subtotal
        string productId FK
        boolean isMatched
        decimal confidence
    }

    STOCK_OPNAME {
        string id PK
        string opnameNumber
        string location
        string userId FK
        string status
        datetime startDate
        datetime endDate
        string notes
        json summary
        datetime createdAt
        datetime updatedAt
    }

    STOCK_OPNAME_ITEM {
        string id PK
        string stockOpnameId FK
        string productId FK
        decimal systemStock
        decimal physicalStock
        decimal difference
        string reason
        string notes
        datetime countedAt
    }

    AI_GENERATED_IMAGE {
        string id PK
        string productId FK
        string userId FK
        string prompt
        string imageUrl
        string thumbnailUrl
        string aiModel
        string style
        json parameters
        string status
        decimal generationTime
        datetime createdAt
    }
```

## Penjelasan Entitas Utama

### 1. **CUSTOMER** (Pelanggan)

- Menyimpan informasi pelanggan
- Terhubung dengan Customer Group untuk kategori pelanggan
- Terhubung dengan Sales untuk mencatat transaksi penjualan
- Terhubung dengan Booking untuk reservasi

### 2. **SUPPLIER** (Pemasok)

- Menyimpan informasi pemasok
- Terhubung dengan Purchase untuk mencatat pembelian
- Memiliki supplied items yang dijual

### 3. **PRODUCT** (Produk)

- Entitas utama yang merepresentasikan barang/layanan
- Terhubung dengan Category, Brand, Unit
- Memiliki variations (ukuran, warna, dll)
- Memiliki add-on groups (topping, opsi tambahan)
- Memiliki recipe items untuk restoran (resep produk)

### 4. **SALE** (Penjualan)

- Mencatat setiap transaksi penjualan
- Terhubung dengan Customer, Sale Items, Discount
- Menyimpan total, status, dan tanggal penjualan

### 5. **PURCHASE** (Pembelian)

- Mencatat setiap transaksi pembelian dari supplier
- Terhubung dengan Supplier, Purchase Items
- Menyimpan total, status, dan tanggal pembelian

### 6. **INGREDIENT** (Bahan Baku)

- Untuk sistem restoran
- Terhubung dengan Recipe Items
- Memiliki tracking stok

### 7. **BOOKING** (Reservasi)

- Untuk sistem restoran dengan meja
- Terhubung dengan Customer, Kitchen Table, User
- Menyimpan info waktu, jumlah tamu, status

### 8. **KITCHEN_ORDER** (Order Dapur)

- Untuk sistem dapur restoran
- Menyimpan items yang perlu disiapkan
- Terhubung dengan berbagai order sources (GrabFood, GoFood, dll)

### 9. **SYSTEM_USER** (Pengguna Sistem)

- Menyimpan informasi pengguna/karyawan
- Terhubung dengan Role untuk permission
- Terhubung dengan Sales dan Purchases untuk audit trail
- Terhubung dengan User Session untuk JWT authentication
- Terhubung dengan OTP Verification untuk autentikasi 2FA
- Terhubung dengan Notification untuk pemberitahuan real-time
- Terhubung dengan Activity Log untuk audit trail

### 10. **EXPENSE** (Pengeluaran)

- Mencatat pengeluaran operasional
- Terhubung dengan Expense Category
- Terhubung dengan System User untuk tracking siapa yang membuat

### 11. **USER_SESSION** (Sesi Pengguna)

- Menyimpan JWT token dan refresh token
- Mengelola sesi login pengguna
- Tracking device dan IP address untuk keamanan
- Mendukung multiple device login

### 12. **OTP_VERIFICATION** (Verifikasi OTP)

- Mengelola OTP untuk login dan reset password
- Mendukung multi-channel (Email, WhatsApp)
- Tracking attempts dan expiry time
- Mendukung berbagai purpose (login, reset, verification)

### 13. **NOTIFICATION** (Notifikasi)

- Mengelola notifikasi in-app untuk pengguna
- Mendukung berbagai tipe (info, warning, success, error)
- Priority management
- Action URL untuk redirect

### 14. **ACTIVITY_LOG** (Log Aktivitas)

- Audit trail semua aktivitas pengguna
- Tracking perubahan data (old value vs new value)
- Menyimpan IP address dan user agent
- Untuk compliance dan security monitoring

### 15. **WHATSAPP_MESSAGE** (Pesan WhatsApp)

- Integrasi dengan WAHA (WhatsApp HTTP API)
- Mengirim notifikasi ke customer/supplier
- Tracking status pengiriman (sent, delivered, read)
- Mendukung template message
- Menyimpan metadata untuk analytics

### 16. **RECEIPT_SCAN** (Scan Nota/Struk)

- Menggunakan AI OCR untuk extract data dari gambar nota
- Mendukung berbagai format receipt (printed, handwritten)
- Extract informasi merchant, tanggal, items, dan total
- Dapat otomatis membuat Purchase atau Expense entry
- Confidence scoring untuk akurasi data
- Support multi-language OCR
- Menyimpan raw OCR result untuk audit

### 17. **RECEIPT_SCAN_ITEM** (Item dari Scan Nota)

- Detail item yang di-extract dari nota
- Otomatis matching dengan product database
- Confidence level untuk setiap item
- Manual correction capability
- Link ke product master data

### 18. **STOCK_OPNAME** (Stok Opname/Stock Taking)

- Manajemen stock opname periodik
- Support multiple locations
- Track status (draft, in-progress, completed)
- Summary statistics (total differences, value impact)
- Historical tracking untuk compliance
- Notes dan dokumentasi proses opname

### 19. **STOCK_OPNAME_ITEM** (Item Stock Opname)

- Detail per-product dalam stock opname
- Compare system stock vs physical count
- Calculate differences dan variance
- Reason tracking untuk discrepancies
- Timestamp untuk accountability
- Otomatis update inventory setelah approval

### 20. **AI_GENERATED_IMAGE** (Gambar Produk dari AI)

- Generate product display images menggunakan AI
- Support berbagai style (realistic, cartoon, minimalist, etc.)
- Customizable prompts untuk specific requirements
- Thumbnail generation untuk performance
- Track generation parameters untuk reproducibility
- Multiple versions per product
- Model selection (DALL-E, Stable Diffusion, Midjourney-style)
- Generation time tracking untuk optimization

## Relasi Kunci

| From         | To                 | Tipe        | Deskripsi                                    |
| ------------ | ------------------ | ----------- | -------------------------------------------- | --- | ----------- | ------------ | ----------- | ------------------------------------- |
| CUSTOMER     | CUSTOMER_GROUP     | Many-to-One | Pelanggan termasuk dalam satu grup pelanggan |
| PRODUCT      | CATEGORY           | Many-to-One | Produk termasuk dalam satu kategori          |
| PRODUCT      | BRAND              | Many-to-One | Produk memiliki satu brand                   |
| SALE         | CUSTOMER           | Many-to-One | Banyak penjualan untuk satu pelanggan        |
| SALE         | SALE_ITEM          | One-to-Many | Satu penjualan terdiri dari banyak item      |
| PRODUCT      | SALE_ITEM          | One-to-Many | Satu produk dapat terjual berkali-kali       |
| PURCHASE     | SUPPLIER           | Many-to-One | Banyak pembelian dari satu supplier          |
| INGREDIENT   | RECIPE_ITEM        | One-to-Many | Satu bahan baku digunakan di banyak resep    |
| BOOKING      | CUSTOMER           | Many-to-One | Banyak reservasi untuk satu pelanggan        |
| SYSTEM_USER  | ROLE               | Many-to-One | Banyak user memiliki satu role               |
| SYSTEM_USER  | USER_SESSION       | One-to-Many | User dapat memiliki banyak sesi aktif        |
| SYSTEM_USER  | OTP_VERIFICATION   | One-to-Many | User dapat request banyak OTP                |
| SYSTEM_USER  | NOTIFICATION       | One-to-Many | User menerima banyak notifikasi              |
| SYSTEM_USER  | ACTIVITY_LOG       | One-to-Many | User menghasilkan banyak activity log        |
| CUSTOMER     | WHATSAPP_MESSAGE   | One-to-Many | Customer menerima banyak pesan WhatsApp      |
| SUPPLIER     | WHATSAPP_MESSAGE   | One-to-Many | Supplier menerima banyak pesan WhatsApp      |     | SYSTEM_USER | RECEIPT_SCAN | One-to-Many | User dapat create banyak receipt scan |
| RECEIPT_SCAN | RECEIPT_SCAN_ITEM  | One-to-Many | Satu receipt scan punya banyak items         |
| RECEIPT_SCAN | PURCHASE           | Many-to-One | Receipt scan dapat create purchase           |
| RECEIPT_SCAN | EXPENSE            | Many-to-One | Receipt scan dapat create expense            |
| SYSTEM_USER  | STOCK_OPNAME       | One-to-Many | User dapat create banyak stock opname        |
| STOCK_OPNAME | STOCK_OPNAME_ITEM  | One-to-Many | Satu opname punya banyak items               |
| PRODUCT      | STOCK_OPNAME_ITEM  | One-to-Many | Product dapat di-opname berkali-kali         |
| PRODUCT      | AI_GENERATED_IMAGE | One-to-Many | Product dapat punya banyak AI images         |
| SYSTEM_USER  | AI_GENERATED_IMAGE | One-to-Many | User dapat request banyak AI images          |

## Use Cases Integrasi

### **Autentikasi & Keamanan**

- User login menggunakan email/username dan password
- System generate JWT token dan refresh token
- Token disimpan di USER_SESSION dengan informasi device
- User dapat login dari multiple devices
- Setiap aktivitas tercatat di ACTIVITY_LOG untuk audit trail

### **OTP Verification Flow**

1. User request OTP untuk login/reset password
2. System generate OTP code dan simpan di OTP_VERIFICATION
3. OTP dikirim via email atau WhatsApp (WHATSAPP_MESSAGE)
4. User input OTP code
5. System verify dan update isVerified
6. Tracking attempts untuk prevent brute force

### **WhatsApp Notification via WAHA**

- System kirim notifikasi transaksi ke customer
- System kirim reminder booking ke customer
- System kirim payment reminder ke customer/supplier
- Tracking delivery status (sent, delivered, read)
- Support template message untuk personalisasi

### **Real-time Notification**

- User menerima notifikasi untuk order baru
- User menerima notifikasi untuk low stock
- User menerima notifikasi untuk payment due
- Push notification in-app dengan priority management

### **AI Receipt Scanning Flow**

1. User upload foto nota/struk melalui mobile app atau web
2. System send image ke AI OCR service (Google Vision API / Tesseract / Azure OCR)
3. AI extract data (merchant name, date, items, quantities, prices, total)
4. System matching items dengan product database
5. Display extracted data untuk review dan correction
6. User confirm atau edit data
7. System auto-create Purchase atau Expense entry
8. Receipt scan record disimpan untuk audit trail
9. Update inventory jika diperlukan

### **Stock Opname Management Flow**

1. Manager create new stock opname session
2. System generate list produk yang perlu di-count
3. Staff scan barcode atau manual input physical count
4. System calculate difference (system vs physical)
5. Staff input reason untuk discrepancies
6. Supervisor review dan approve
7. System auto-adjust inventory berdasarkan physical count
8. Generate stock opname report (PDF/Excel)
9. Archive untuk compliance dan audit

### **AI Product Image Generation Flow**

1. User input product name dan deskripsi
2. System generate prompt untuk AI image generator
3. User dapat customize style (realistic, cartoon, minimalist, etc.)
4. System call AI API (DALL-E, Stable Diffusion, atau Replicate API)
5. AI generate multiple variations (biasanya 2-4 images)
6. User select best image
7. System optimize dan create thumbnail
8. Save image dan associate dengan product
9. Image dapat digunakan untuk:
   - Online marketplace listings
   - Digital menu displays
   - Social media marketing
   - Print materials
   - Website product catalog
