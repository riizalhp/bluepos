# Architecture Reference Diagram (ARD) - BluePOS Admin

## 1. System Architecture Overview (Full Stack)

```mermaid
graph TB
    subgraph "Frontend Layer (Online-Only)"
        UI["React 19 + TypeScript Components"]
        Pages["Pages/Screens"]
        Navigation["Navigation System"]
        StateManagement["State Management\n(React Hooks + Context)"]
        APIClient["Axios API Client"]
    end

    subgraph "API Layer"
        APIGateway["API Gateway\n(CORS, Rate Limiting)"]
        RestAPI["RESTful API Endpoints"]
        WebSocket["WebSocket Server\n(Real-time notifications)"]
    end

    subgraph "Backend Layer - NestJS"
        AuthModule["Auth Module\n(JWT + OTP)"]
        UserModule["User Module"]
        ProductModule["Product Module"]
        SalesModule["Sales Module"]
        PurchaseModule["Purchase Module"]
        InventoryModule["Inventory Module"]
        NotificationModule["Notification Module"]
        WhatsAppModule["WhatsApp Module\n(WAHA Integration)"]
        ReportModule["Report Module"]
        AccountingModule["Accounting Module"]
        AIModule["AI Module\n(OCR, Image Gen, Analysis)"]
        StockOpnameModule["Stock Opname Module"]
    end

    subgraph "Middleware & Guards"
        JWTGuard["JWT Guard"]
        RoleGuard["Role-based Access Guard"]
        RateLimiter["Rate Limiter"]
        Logger["Request Logger"]
    end

    subgraph "Data Layer (Cloud-Based)"
        Prisma["Prisma ORM"]
        PostgreSQL["PostgreSQL 15 Database\n(Supabase)"]
        Redis["Redis Cache\n(Sessions, OTP)"]
        FileStorage["Supabase Storage\n(Images & Files)"]
    end

    subgraph "External Services"
        WAHA["WAHA API\n(WhatsApp Gateway)"]
        EmailService["Email Service\n(OTP, Notifications)"]
        CloudStorage["Cloud Storage\n(Optional)"]
        PaymentGateway["Payment Gateway"]
        GoogleVisionAPI["Google Vision API\n(OCR)"]
        OpenAIAPI["OpenAI API\n(DALL-E Image Gen)"]
        StableDiffusionAPI["Replicate API\n(Stable Diffusion)"]
    end

    UI --> APIGateway
    Navigation --> Pages
    Pages --> StateManagement
    APIGateway --> RestAPI
    APIGateway --> WebSocket

    RestAPI --> JWTGuard
    RestAPI --> RoleGuard
    RestAPI --> RateLimiter
    RestAPI --> Logger

    JWTGuard --> AuthModule
    RoleGuard --> UserModule

    AuthModule --> Prisma
    UserModule --> Prisma
    ProductModule --> Prisma
    SalesModule --> Prisma
    PurchaseModule --> Prisma
    InventoryModule --> Prisma
    NotificationModule --> Prisma
    WhatsAppModule --> Prisma
    ReportModule --> Prisma
    AccountingModule --> Prisma
    AIModule --> Prisma
    StockOpnameModule --> Prisma

    Prisma --> PostgreSQL
    AuthModule --> Redis
    NotificationModule --> Redis

    WhatsAppModule --> WAHA
    AuthModule --> EmailService
    NotificationModule --> EmailService
    ProductModule --> FileStorage
    SalesModule --> PaymentGateway
    AIModule --> GoogleVisionAPI
    AIModule --> OpenAIAPI
    AIModule --> StableDiffusionAPI
    AIModule --> CloudStorage
```

## 2. Backend Architecture (NestJS + Prisma)

```mermaid
graph TB
    subgraph "NestJS Application"
        subgraph "Core Modules"
            AppModule["App Module\n(Root)"]
            ConfigModule["Config Module\n(Environment Variables)"]
            DatabaseModule["Database Module\n(Prisma)"]
        end

        subgraph "Feature Modules"
            AuthModule["Auth Module"]
            UsersModule["Users Module"]
            ProductsModule["Products Module"]
            SalesModule["Sales Module"]
            PurchasesModule["Purchases Module"]
            CustomersModule["Customers Module"]
            SuppliersModule["Suppliers Module"]
            InventoryModule["Inventory Module"]
            ExpensesModule["Expenses Module"]
            ReportsModule["Reports Module"]
            BookingsModule["Bookings Module"]
            KitchenModule["Kitchen Module"]
            NotificationsModule["Notifications Module"]
            WhatsAppModule["WhatsApp Module"]
            AccountingModule["Accounting Module"]
            HRISModule["HRIS Module"]
            AIModule["AI Module"]
            StockOpnameModule["Stock Opname Module"]
        end

        subgraph "Shared Services"
            PrismaService["Prisma Service"]
            JWTService["JWT Service"]
            OTPService["OTP Service"]
            MailService["Mail Service"]
            WhatsAppService["WhatsApp Service\n(WAHA Client)"]
            FileUploadService["File Upload Service"]
            CacheService["Cache Service\n(Redis)"]
            LoggerService["Logger Service"]
            EventEmitter["Event Emitter"]
            OCRService["OCR Service\n(Google Vision)"]
            ImageGenService["Image Generation Service\n(OpenAI/Replicate)"]
            ImageOptimizationService["Image Optimization\n(Sharp)"]
        end

        subgraph "Guards & Interceptors"
            JWTAuthGuard["JWT Auth Guard"]
            RolesGuard["Roles Guard"]
            ThrottlerGuard["Throttler Guard"]
            LoggingInterceptor["Logging Interceptor"]
            TransformInterceptor["Transform Interceptor"]
        end
    end

    AppModule --> ConfigModule
    AppModule --> DatabaseModule
    AppModule --> AuthModule

    AuthModule --> UsersModule
    AuthModule --> JWTService
    AuthModule --> OTPService
    AuthModule --> MailService
    AuthModule --> WhatsAppService

    UsersModule --> PrismaService
    ProductsModule --> PrismaService
    SalesModule --> PrismaService
    PurchasesModule --> PrismaService

    NotificationsModule --> EventEmitter
    NotificationsModule --> WhatsAppService
    NotificationsModule --> MailService

    AIModule --> OCRService
    AIModule --> ImageGenService
    AIModule --> ImageOptimizationService
    AIModule --> PrismaService

    StockOpnameModule --> PrismaService
    StockOpnameModule --> InventoryModule

    JWTAuthGuard --> JWTService
    RolesGuard --> UsersModule
```

## 3. Authentication & Authorization Flow

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant AuthModule
    participant JWTService
    participant OTPService
    participant EmailService
    participant WhatsAppService
    participant Redis
    participant Database

    %% Login Flow
    Client->>API: POST /auth/login (email, password)
    API->>AuthModule: Validate credentials
    AuthModule->>Database: Find user by email
    Database-->>AuthModule: User data
    AuthModule->>AuthModule: Verify password hash

    alt Password valid
        AuthModule->>OTPService: Generate OTP
        OTPService->>Redis: Store OTP (5 min TTL)
        OTPService->>Database: Save OTP record

        alt Email OTP
            OTPService->>EmailService: Send OTP email
            EmailService-->>Client: OTP sent
        else WhatsApp OTP
            OTPService->>WhatsAppService: Send OTP via WhatsApp
            WhatsAppService-->>Client: OTP sent
        end

        API-->>Client: OTP sent successfully
    else Password invalid
        API-->>Client: 401 Unauthorized
    end

    %% OTP Verification
    Client->>API: POST /auth/verify-otp (email, otp)
    API->>AuthModule: Verify OTP
    AuthModule->>Redis: Get stored OTP
    Redis-->>AuthModule: OTP data
    AuthModule->>AuthModule: Compare OTP

    alt OTP valid
        AuthModule->>JWTService: Generate tokens
        JWTService-->>AuthModule: access_token, refresh_token
        AuthModule->>Database: Create user session
        AuthModule->>Database: Mark OTP as verified
        API-->>Client: Tokens + User data
    else OTP invalid
        AuthModule->>Database: Increment attempt count
        API-->>Client: 401 Invalid OTP
    end

    %% Protected Request
    Client->>API: GET /products (Authorization: Bearer token)
    API->>JWTAuthGuard: Validate token
    JWTAuthGuard->>JWTService: Verify token
    JWTService-->>JWTAuthGuard: Token valid
    JWTAuthGuard->>RolesGuard: Check permissions
    RolesGuard-->>API: Access granted
    API->>ProductsModule: Get products
    ProductsModule->>Database: Query products
    Database-->>ProductsModule: Products data
    API-->>Client: Products response
```

## 4. WhatsApp Integration (WAHA) Architecture

```mermaid
graph LR
    subgraph "BluePOS Backend"
        NotifService["Notification Service"]
        WhatsAppModule["WhatsApp Module"]
        QueueService["Message Queue\n(Bull/Redis)"]
        Database["PostgreSQL"]
    end

    subgraph "WAHA Server"
        WAHAApi["WAHA REST API"]
        WAHAWebhook["WAHA Webhooks"]
        WAHASession["WhatsApp Sessions"]
    end

    subgraph "WhatsApp"
        WABusiness["WhatsApp Business"]
    end

    NotifService -->|1. Create Message| WhatsAppModule
    WhatsAppModule -->|2. Add to Queue| QueueService
    QueueService -->|3. Process| WhatsAppModule
    WhatsAppModule -->|4. Send Message| WAHAApi
    WAHAApi -->|5. Send to| WABusiness
    WABusiness -->|6. Status Updates| WAHAWebhook
    WAHAWebhook -->|7. Update Status| WhatsAppModule
    WhatsAppModule -->|8. Update DB| Database
```

## 5. AI Receipt Scanning Architecture

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant AIModule
    participant OCRService
    participant Database
    participant PurchaseModule

    User->>Frontend: Upload receipt image
    Frontend->>API: POST /ai/receipt-scan (image file)
    API->>AIModule: Process receipt
    AIModule->>OCRService: Extract text (Google Vision API)
    OCRService-->>AIModule: Raw OCR result
    AIModule->>AIModule: Parse data (merchant, date, items, total)
    AIModule->>Database: Find matching products
    Database-->>AIModule: Matched products
    AIModule->>Database: Save ReceiptScan record
    AIModule-->>API: Extracted data + confidence scores
    API-->>Frontend: Display extracted data

    User->>Frontend: Review & confirm data
    Frontend->>API: POST /ai/receipt-scan/:id/confirm
    API->>PurchaseModule: Create purchase from receipt
    PurchaseModule->>Database: Save purchase & items
    PurchaseModule->>Database: Update inventory
    Database-->>PurchaseModule: Success
    PurchaseModule-->>API: Purchase created
    API-->>Frontend: Success response
    Frontend-->>User: Show success message
```

## 6. Stock Opname Flow Architecture

```mermaid
sequenceDiagram
    participant Manager
    participant Staff
    participant API
    participant StockOpnameModule
    participant Database
    participant InventoryModule

    Manager->>API: POST /stock-opname (create session)
    API->>StockOpnameModule: Create opname
    StockOpnameModule->>Database: Save opname record
    StockOpnameModule->>Database: Generate product list
    Database-->>StockOpnameModule: Products for counting
    StockOpnameModule-->>API: Opname created
    API-->>Manager: Session ready

    loop For each product
        Staff->>API: POST /stock-opname/:id/count (barcode scan)
        API->>StockOpnameModule: Record physical count
        StockOpnameModule->>Database: Get system stock
        Database-->>StockOpnameModule: System quantity
        StockOpnameModule->>StockOpnameModule: Calculate difference
        StockOpnameModule->>Database: Save opname item
        StockOpnameModule-->>API: Count recorded
        API-->>Staff: Show difference
    end

    Manager->>API: PUT /stock-opname/:id/approve
    API->>StockOpnameModule: Approve opname
    StockOpnameModule->>InventoryModule: Update inventory
    InventoryModule->>Database: Adjust stock quantities
    StockOpnameModule->>Database: Update opname status
    StockOpnameModule->>StockOpnameModule: Generate report (PDF)
    StockOpnameModule-->>API: Report generated
    API-->>Manager: Opname completed
```

## 7. AI Image Generation Architecture

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant AIModule
    participant ImageGenService
    participant CloudStorage
    participant Database

    User->>Frontend: Request AI image for product
    Frontend->>API: POST /ai/generate-image
    API->>AIModule: Generate image request
    AIModule->>Database: Get product details
    Database-->>AIModule: Product data
    AIModule->>AIModule: Build AI prompt
    AIModule->>ImageGenService: Call AI API

    ImageGenService-->>AIModule: Generated image URL
    AIModule->>AIModule: Download & optimize image
    AIModule->>AIModule: Create thumbnail
    AIModule->>CloudStorage: Upload images
    CloudStorage-->>AIModule: Storage URLs
    AIModule->>Database: Save record
    AIModule-->>API: Image URLs
    API-->>Frontend: Generated images
    Frontend-->>User: Display options

    User->>Frontend: Select best image
    Frontend->>API: PUT /products/:id/set-image
    API->>Database: Update product image
    Database-->>API: Success
    API-->>Frontend: Image set
```

## 8. Database Schema (Prisma)

```prisma
// Example Prisma Schema Structure

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  username      String    @unique
  password      String    // hashed
  name          String
  role          Role      @relation(fields: [roleId], references: [id])
  roleId        String
  status        UserStatus @default(ACTIVE)
  branch        String?
  avatar        String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  sessions      UserSession[]
  otpVerifications OtpVerification[]
  notifications Notification[]
  activityLogs  ActivityLog[]
  sales         Sale[]
  purchases     Purchase[]
  expenses      Expense[]
}

model UserSession {
  id            String    @id @default(uuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id])
  token         String    @unique
  refreshToken  String    @unique
  deviceInfo    String?
  ipAddress     String?
  createdAt     DateTime  @default(now())
  expiresAt     DateTime
  isActive      Boolean   @default(true)

  @@index([userId])
  @@index([token])
}

model OtpVerification {
  id            String    @id @default(uuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id])
  otpCode       String
  purpose       OtpPurpose
  sentTo        String
  channel       OtpChannel
  createdAt     DateTime  @default(now())
  expiresAt     DateTime
  isVerified    Boolean   @default(false)
  attempts      Int       @default(0)

  @@index([userId])
  @@index([otpCode])
}

model WhatsAppMessage {
  id              String    @id @default(uuid())
  recipientId     String
  recipientType   RecipientType
  phoneNumber     String
  message         String
  templateId      String?
  status          MessageStatus @default(PENDING)
  wahaSessionId   String
  wahaMessageId   String?
  sentAt          DateTime?
  deliveredAt     DateTime?
  readAt          DateTime?
  metadata        Json?
  createdAt       DateTime  @default(now())

  @@index([recipientId])
  @@index([status])
}

model ActivityLog {
  id            String    @id @default(uuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id])
  action        String
  entity        String
  entityId      String
  oldValue      Json?
  newValue      Json?
  ipAddress     String?
  userAgent     String?
  timestamp     DateTime  @default(now())

  @@index([userId])
  @@index([entity, entityId])
}

// Enums
enum UserStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
}

enum OtpPurpose {
  LOGIN
  RESET_PASSWORD
  VERIFY_EMAIL
  TWO_FACTOR
}

enum OtpChannel {
  EMAIL
  WHATSAPP
}

enum MessageStatus {
  PENDING
  SENT
  DELIVERED
  READ
  FAILED
}

enum RecipientType {
  CUSTOMER
  SUPPLIER
  USER
}
```

## 6. API Endpoints Structure

### Authentication Endpoints

```
POST   /api/v1/auth/register         - Register new user
POST   /api/v1/auth/login            - Login with credentials
POST   /api/v1/auth/verify-otp       - Verify OTP code
POST   /api/v1/auth/resend-otp       - Resend OTP
POST   /api/v1/auth/refresh          - Refresh access token
POST   /api/v1/auth/logout           - Logout user
POST   /api/v1/auth/forgot-password  - Request password reset
POST   /api/v1/auth/reset-password   - Reset password with OTP
```

### User Management

```
GET    /api/v1/users                 - List all users (Admin only)
GET    /api/v1/users/:id             - Get user by ID
POST   /api/v1/users                 - Create new user (Admin only)
PUT    /api/v1/users/:id             - Update user
DELETE /api/v1/users/:id             - Delete user (Admin only)
GET    /api/v1/users/me              - Get current user profile
PUT    /api/v1/users/me              - Update current user profile
```

### Products

```
GET    /api/v1/products              - List products (with filters)
GET    /api/v1/products/:id          - Get product details
POST   /api/v1/products              - Create product
PUT    /api/v1/products/:id          - Update product
DELETE /api/v1/products/:id          - Delete product
POST   /api/v1/products/bulk-import  - Import products (CSV/Excel)
GET    /api/v1/products/categories   - List categories
GET    /api/v1/products/brands       - List brands
POST   /api/v1/products/upload-image - Upload product image
```

### Sales

```
GET    /api/v1/sales                 - List sales (with filters)
GET    /api/v1/sales/:id             - Get sale details
POST   /api/v1/sales                 - Create sale (POS transaction)
PUT    /api/v1/sales/:id             - Update sale
DELETE /api/v1/sales/:id             - Delete sale
POST   /api/v1/sales/:id/payment     - Process payment
GET    /api/v1/sales/:id/invoice     - Generate invoice PDF
POST   /api/v1/sales/quotations      - Create quotation
GET    /api/v1/sales/quotations      - List quotations
```

### Purchases

```
GET    /api/v1/purchases             - List purchases
GET    /api/v1/purchases/:id         - Get purchase details
POST   /api/v1/purchases             - Create purchase
PUT    /api/v1/purchases/:id         - Update purchase
DELETE /api/v1/purchases/:id         - Delete purchase
POST   /api/v1/purchases/:id/receive - Receive purchase & update stock
```

### Inventory

```
GET    /api/v1/inventory             - List inventory (all locations)
GET    /api/v1/inventory/:id         - Get inventory details
POST   /api/v1/inventory/transfer    - Create stock transfer
POST   /api/v1/inventory/adjustment  - Create stock adjustment
GET    /api/v1/inventory/low-stock   - Get low stock items alert
GET    /api/v1/inventory/movements   - Get stock movement history
```

### Customers & Suppliers

```
GET    /api/v1/customers             - List customers
GET    /api/v1/customers/:id         - Get customer details
POST   /api/v1/customers             - Create customer
PUT    /api/v1/customers/:id         - Update customer
DELETE /api/v1/customers/:id         - Delete customer
GET    /api/v1/customers/:id/transactions - Get customer transactions

GET    /api/v1/suppliers             - List suppliers
GET    /api/v1/suppliers/:id         - Get supplier details
POST   /api/v1/suppliers             - Create supplier
PUT    /api/v1/suppliers/:id         - Update supplier
DELETE /api/v1/suppliers/:id         - Delete supplier
```

### Notifications

```
GET    /api/v1/notifications         - List user notifications
GET    /api/v1/notifications/:id     - Get notification details
PUT    /api/v1/notifications/:id/read - Mark notification as read
DELETE /api/v1/notifications/:id    - Delete notification
POST   /api/v1/notifications/send    - Send notification (System)
GET    /api/v1/notifications/unread  - Count unread notifications
```

### WhatsApp (WAHA Integration)

```
POST   /api/v1/whatsapp/send         - Send WhatsApp message
GET    /api/v1/whatsapp/messages     - List sent messages
GET    /api/v1/whatsapp/status/:id   - Get message delivery status
POST   /api/v1/whatsapp/webhook      - WAHA webhook endpoint
GET    /api/v1/whatsapp/sessions     - List active WAHA sessions
POST   /api/v1/whatsapp/template     - Send template message
POST   /api/v1/whatsapp/bulk-send    - Send bulk messages
```

### Reports

```
GET    /api/v1/reports/sales         - Sales report (with date range)
GET    /api/v1/reports/purchases     - Purchase report
GET    /api/v1/reports/profit-loss   - Profit & Loss statement
GET    /api/v1/reports/inventory     - Inventory valuation report
GET    /api/v1/reports/customers     - Customer transaction report
GET    /api/v1/reports/suppliers     - Supplier transaction report
GET    /api/v1/reports/activity-log  - System activity log report
GET    /api/v1/reports/trending      - Trending products report
GET    /api/v1/reports/export        - Export report (PDF/Excel)
```

### Kitchen & Bookings (Restaurant Features)

```
GET    /api/v1/kitchen/orders        - List kitchen orders
POST   /api/v1/kitchen/orders        - Create kitchen order
PUT    /api/v1/kitchen/orders/:id/status - Update order status
GET    /api/v1/kitchen/orders/active - Get active orders

GET    /api/v1/bookings              - List table bookings
POST   /api/v1/bookings              - Create booking
PUT    /api/v1/bookings/:id          - Update booking
DELETE /api/v1/bookings/:id          - Cancel booking
GET    /api/v1/bookings/calendar     - Get booking calendar
```

### Expenses

```
GET    /api/v1/expenses              - List expenses
POST   /api/v1/expenses              - Create expense
PUT    /api/v1/expenses/:id          - Update expense
DELETE /api/v1/expenses/:id          - Delete expense
GET    /api/v1/expenses/categories   - List expense categories
```

### AI Features

```
POST   /api/v1/ai/receipt-scan       - Upload & scan receipt image
GET    /api/v1/ai/receipt-scans      - List receipt scans
GET    /api/v1/ai/receipt-scans/:id  - Get receipt scan details
PUT    /api/v1/ai/receipt-scans/:id/edit - Edit extracted data
POST   /api/v1/ai/receipt-scans/:id/confirm - Confirm & create purchase/expense
DELETE /api/v1/ai/receipt-scans/:id  - Delete receipt scan

POST   /api/v1/ai/generate-image     - Generate product image with AI
GET    /api/v1/ai/generated-images   - List generated images
GET    /api/v1/ai/generated-images/:id - Get generated image details
DELETE /api/v1/ai/generated-images/:id - Delete generated image
POST   /api/v1/ai/regenerate-image/:id - Regenerate with new parameters
GET    /api/v1/ai/image-styles       - List available image styles
```

### Stock Opname

```
GET    /api/v1/stock-opname          - List stock opname sessions
GET    /api/v1/stock-opname/:id      - Get opname details
POST   /api/v1/stock-opname          - Create new opname session
PUT    /api/v1/stock-opname/:id      - Update opname session
DELETE /api/v1/stock-opname/:id      - Delete opname session (draft only)

POST   /api/v1/stock-opname/:id/count - Record physical count for product
PUT    /api/v1/stock-opname/:id/item/:itemId - Update opname item
GET    /api/v1/stock-opname/:id/items - List items in opname
POST   /api/v1/stock-opname/:id/approve - Approve & update inventory
POST   /api/v1/stock-opname/:id/generate-report - Generate opname report (PDF)
GET    /api/v1/stock-opname/:id/summary - Get opname summary statistics
POST   /api/v1/stock-opname/:id/barcode-scan - Scan barcode for counting
```

## 7. Component Architecture (Frontend)

    subgraph "Core Components"
        App["App.tsx\n(Main App Component)"]
        Layout["Layout\n(Wrapper)"]
        Navigation["Navigation\n(Sidebar)"]
    end

    subgraph "Feature Modules"
        Dashboard["Dashboard Module"]
        POS["POS Module"]
        Products["Products Module"]
        Sales["Sales Module"]
        Purchases["Purchases Module"]
        Contacts["Contacts Module"]
        Inventory["Inventory Module"]
        Reports["Reports Module"]
        Accounting["Accounting Module"]
        HRIS["HRIS Module"]
        Kitchen["Kitchen Module"]
        Settings["Settings Module"]
    end

    subgraph "Sub-Components"
        subgraph "Product Sub-Module"
            ProductList["ProductList"]
            AddProduct["AddProduct"]
            Categories["Categories"]
            Brands["Brands"]
            UpdatePrice["UpdatePrice"]
        end

        subgraph "Sales Sub-Module"
            SalesList["SalesList"]
            AddSale["AddSale"]
            ListQuotations["ListQuotations"]
            AddQuotation["AddQuotation"]
        end

        subgraph "Contact Sub-Module"
            CustomerList["CustomerList"]
            SupplierList["SupplierList"]
            AddContact["AddContact"]
            CustomerGroups["CustomerGroups"]
        end
    end

    App --> Layout
    Layout --> Navigation
    Navigation --> Dashboard
    Navigation --> POS
    Navigation --> Products
    Navigation --> Sales
    Navigation --> Purchases
    Navigation --> Contacts
    Navigation --> Inventory
    Navigation --> Reports
    Navigation --> Accounting
    Navigation --> HRIS
    Navigation --> Kitchen
    Navigation --> Settings

    Products --> ProductList
    Products --> AddProduct
    Products --> Categories
    Products --> Brands
    Products --> UpdatePrice

    Sales --> SalesList
    Sales --> AddSale
    Sales --> ListQuotations
    Sales --> AddQuotation

    Contacts --> CustomerList
    Contacts --> SupplierList
    Contacts --> AddContact
    Contacts --> CustomerGroups

````

## 3. Data Flow Architecture (Online-Only)

```mermaid
graph LR
    User["User\n(UI Interaction)"]
    Component["React Component"]
    Handler["Event Handler\n(Hook/Function)"]
    APIClient["Axios API Client"]
    Backend["NestJS Backend"]
    Database["PostgreSQL\n(Supabase)"]
    State["React State\n(useState)"]
    Render["Re-render\nComponent"]

    User -->|Click/Input| Component
    Component -->|Event| Handler
    Handler -->|HTTP Request| APIClient
    APIClient -->|REST/WebSocket| Backend
    Backend -->|Query/Update| Database
    Database -->|Return Data| Backend
    Backend -->|JSON Response| APIClient
    APIClient -->|Update| State
    State -->|Props| Component
    Component -->|Render| Render
    Render -->|Display| User
````

## 4. Module-Based Architecture

### **Dashboard Module**

- Displays KPIs and metrics
- Shows sales, purchases, stock summaries
- Real-time analytics

### **POS Module**

- Point of Sale transactions
- Cart management
- Multiple payment methods
- Receipt printing

### **Products Module**

- Product CRUD operations
- Categories, Brands, Units management
- Product variations and add-ons
- Recipe management for restaurants
- Inventory tracking
- Price management

### **Sales Module**

- Sales transactions (Sales, Quotations, Drafts)
- Sell returns and shipments
- Discount management
- Sales commission tracking
- Marketplace integration (GoFood, GrabFood)

### **Purchases Module**

- Purchase orders
- Supplier management
- Purchase returns
- Payment tracking

### **Contacts Module**

- Customer management
- Supplier management
- Customer groups
- Contact information

### **Inventory Module**

- Stock transfers
- Stock adjustments
- Opening stock import
- Inventory list view

### **Reports Module**

- 15+ report types
- Sales, Purchase, Profit/Loss reports
- Tax, Payment, and Trend reports
- Export capabilities

### **Kitchen Module**

- Kitchen Display System (KDS)
- Order management
- Multiple order sources
- Modifier/add-on tracking
- Station-based workflow

### **Accounting Module**

- Chart of Accounts
- Journal entries
- Balance sheet
- Trial balance
- Cash flow

### **HRIS Module**

- Payroll management
- Attendance tracking
- Leave management
- Holiday management

### **Settings Module**

- Business configurations
- Location management
- Tax settings
- Prefix settings
- Printer settings
- User and role management

## 5. Technology Stack

```
┌─────────────────────────────────────────┐
│        PRESENTATION LAYER               │
│  React 19 + TypeScript + Vite          │
│  Lucide React (Icons)                   │
│  Recharts (Charts & Analytics)          │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│      APPLICATION LAYER                  │
│  React Hooks (useState, useEffect)      │
│  Custom Hooks & Utilities               │
│  Type Safety (TypeScript Interfaces)    │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│        API CLIENT LAYER                 │
│  Axios HTTP Client                      │
│  WebSocket Client (Socket.IO)           │
│  API Request/Response Handlers          │
│  Authentication Token Management        │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│        BACKEND LAYER                    │
│  NestJS API (RESTful + WebSocket)       │
│  PostgreSQL Database (Supabase)         │
│  Redis Cache (Upstash)                  │
│  Prisma ORM (Data Access)               │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│      EXTERNAL SERVICES                  │
│  Google Vision API (OCR)                │
│  OpenAI API (Image Generation)          │
│  WAHA API (WhatsApp)                    │
│  Email Service (SMTP)                   │
└─────────────────────────────────────────┘
```

## 6. Data Persistence Strategy (Cloud-Based)

```mermaid
graph TD
    A["User Action"]
    B["Component State\n(React State)"]
    C["Backend API\n(NestJS)"]
    D["PostgreSQL\n(Supabase)"]
    E["Redis Cache\n(Upstash)"]
    F["LocalStorage\n(Auth Tokens Only)"]

    A -->|Immediate| B
    B -->|HTTP Request| C
    C -->|Persist| D
    C -->|Cache| E
    A -->|JWT Token| F

    G["App Restart"]
    G -->|Load Token| F
    G -->|Fetch Data| C
    C -->|Return Data| D
```

**Note:** Application requires internet connection. No offline data storage (no IndexedDB). F["App Restart"]
F -->|Load| D
F -->|Fetch| C
D -->|Restore Session| B
C -->|Restore Data| B

```

## 7. Navigation Structure

```

├── Dashboard
├── Profile
├── Contacts
│ ├── Customers
│ ├── Suppliers
│ └── Customer Groups
├── Products
│ ├── List Products
│ ├── Add Product
│ ├── Categories
│ ├── Brands
│ ├── Units
│ ├── Variations
│ ├── Recipe Management
│ └── Inventory List
├── Sales
│ ├── POS
│ ├── List Sales
│ ├── Add Sale
│ ├── Quotations
│ ├── Drafts
│ ├── Discounts
│ └── Shipments
├── Purchases
│ ├── List Purchases
│ └── Add Purchase
├── Inventory
│ ├── Stock Transfers
│ └── Stock Adjustments
├── Expenses
│ ├── List Expenses
│ └── Expense Categories
├── Reports (15+ types)
├── Kitchen (For Restaurants)
├── Bookings (For Restaurants)
├── Accounting
├── HRIS
├── Users & Roles
├── Settings
│ ├── Business Settings
│ ├── Location Settings
│ ├── Tax Settings
│ ├── Prefix Settings
│ ├── Printer Settings
│ ├── Communication Settings
│ └── Technical Settings
└── Logout

````

## 8. User Authentication Flow

```mermaid
graph TD
    A["Login Screen"]
    B["Enter Credentials"]
    C["Validate User"]
    D["Store in LocalStorage"]
    E["Set Current User\n(App State)"]
    F["Check User Role"]
    G["Set User Mode\nCustomer/Admin"]
    H["Navigate to Dashboard"]
    I["Show Relevant Modules\nbased on Role"]

    A --> B
    B --> C
    C -->|Valid| D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    C -->|Invalid| A
````

## 9. Business Process Workflows

### **Sales Workflow**

```
New Sale → Select Customer → Add Products → Apply Discount
→ Review Order → Process Payment → Generate Receipt → Complete
```

### **Purchase Workflow**

```
New Purchase → Select Supplier → Add Products → Review →
Confirm Purchase → Receive Stock → Update Inventory → Close
```

### **Kitchen Order Workflow** (Restaurant)

```
Order Received → Display on KDS → Mark as Cooking → Mark as Ready
→ Notify Service Staff → Complete Order
```

### **Inventory Management**

```
Stock Transfer/Adjustment → Approve → Update Inventory
→ Generate Report → Archive
```

## 10. Technology Stack (Full Stack)

### **Frontend**

```yaml
Framework: React 19 with TypeScript
Build Tool: Vite
UI Library: Custom components with Lucide React icons
Charts: Recharts
State Management: React Hooks (useState, useEffect, useContext)
HTTP Client: Axios / Fetch API
WebSocket: Socket.IO Client (for real-time features)
Form Validation: Yup / Zod
Date Handling: date-fns / dayjs
PDF Generation: jsPDF / react-pdf
```

### **Backend**

```yaml
Framework: NestJS (TypeScript)
Runtime: Node.js 18+
ORM: Prisma
Database: PostgreSQL 14+
Cache: Redis
Authentication: JWT (jsonwebtoken, @nestjs/jwt)
Password Hashing: bcrypt
API Documentation: Swagger (OpenAPI)
Validation: class-validator, class-transformer
File Upload: Multer
Environment Config: @nestjs/config (dotenv)
Rate Limiting: @nestjs/throttler
Logging: Winston / Pino
Testing: Jest
```

### **External Services**

```yaml
WhatsApp API: WAHA (WhatsApp HTTP API)
Email Service: Nodemailer (SMTP) or SendGrid
Cloud Storage: AWS S3 / Google Cloud Storage
Payment Gateway: Midtrans / Xendit (Indonesia)
AI Services:
  - Google Vision API (OCR for receipt scanning)
  - OpenAI API (DALL-E 3 for image generation)
  - Replicate API (Stable Diffusion for image generation)
  - Azure Computer Vision (Alternative OCR)
Image Processing: Sharp (resize, optimize, thumbnail generation)
```

### **DevOps & Infrastructure**

```yaml
Version Control: Git + GitHub/GitLab
CI/CD: GitHub Actions / GitLab CI
Containerization: Docker + Docker Compose
Process Manager: PM2
Web Server: Nginx (Reverse Proxy)
SSL: Let's Encrypt
Monitoring: Prometheus + Grafana
Error Tracking: Sentry
```

## 11. Environment Variables (.env)

```bash
# Application
NODE_ENV=production
PORT=3000
API_VERSION=v1

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/bluepos_db"
POSTGRES_USER=bluepos
POSTGRES_PASSWORD=strongpassword
POSTGRES_DB=bluepos_db

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redispassword
REDIS_TTL=3600

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRATION=1h
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRATION=7d

# OTP
OTP_EXPIRATION=300
OTP_LENGTH=6
OTP_MAX_ATTEMPTS=3

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
EMAIL_FROM=BluePOS <noreply@bluepos.com>

# WhatsApp (WAHA)
WAHA_URL=http://localhost:3001
WAHA_SESSION_ID=default
WAHA_API_KEY=your-waha-api-key

# File Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
ALLOWED_MIME_TYPES=image/jpeg,image/png,image/webp

# Cors
CORS_ORIGIN=http://localhost:5173,https://yourfrontend.com

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10

# Payment Gateway (Midtrans)
MIDTRANS_SERVER_KEY=your-midtrans-server-key
MIDTRANS_CLIENT_KEY=your-midtrans-client-key
MIDTRANS_IS_PRODUCTION=false

# Sentry (Error Tracking)
SENTRY_DSN=your-sentry-dsn

# AI Services
GOOGLE_VISION_API_KEY=your-google-vision-api-key
GOOGLE_VISION_PROJECT_ID=your-project-id
OPENAI_API_KEY=your-openai-api-key
OPENAI_MODEL=dall-e-3
REPLICATE_API_TOKEN=your-replicate-token
STABLE_DIFFUSION_MODEL=stability-ai/stable-diffusion

# Image Generation Settings
AI_IMAGE_MAX_SIZE=1024
AI_IMAGE_QUALITY=standard
AI_IMAGE_STYLE=vivid
AI_THUMBNAIL_SIZE=256
```

## 12. Docker Compose Configuration

```yaml
version: "3.8"

services:
  # PostgreSQL Database
  postgres:
    image: postgres:14-alpine
    container_name: bluepos_postgres
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    restart: unless-stopped

  # Redis Cache
  redis:
    image: redis:7-alpine
    container_name: bluepos_redis
    command: redis-server --requirepass ${REDIS_PASSWORD}
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    restart: unless-stopped

  # WAHA (WhatsApp HTTP API)
  waha:
    image: devlikeapro/waha:latest
    container_name: bluepos_waha
    environment:
      WAHA_API_KEY: ${WAHA_API_KEY}
    ports:
      - "3001:3000"
    volumes:
      - waha_data:/app/.sessions
    restart: unless-stopped

  # Backend API (NestJS)
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: bluepos_backend
    environment:
      DATABASE_URL: postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB}
      REDIS_HOST: redis
      WAHA_URL: http://waha:3000
    ports:
      - "3000:3000"
    depends_on:
      - postgres
      - redis
      - waha
    volumes:
      - ./backend:/app
      - /app/node_modules
      - uploads_data:/app/uploads
    restart: unless-stopped

  # Frontend (React + Vite)
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: bluepos_frontend
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      VITE_API_URL: http://localhost:3000/api/v1
    restart: unless-stopped

  # Nginx Reverse Proxy
  nginx:
    image: nginx:alpine
    container_name: bluepos_nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - backend
      - frontend
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
  waha_data:
  uploads_data:
```

## 13. Deployment Strategy

```mermaid
graph TB
    subgraph "Development Environment"
        DevFE["Frontend Dev Server\n(Vite)"]
        DevBE["Backend Dev Server\n(NestJS)"]
        DevDB["PostgreSQL Local"]
        DevRedis["Redis Local"]
    end

    subgraph "Staging Environment"
        StagingDocker["Docker Compose\n(All Services)"]
    end

    subgraph "Production Environment"
        ProdNginx["Nginx\n(Load Balancer)"]
        ProdFE["Frontend\n(Static Build)"]
        ProdBE["Backend API\n(PM2 Cluster)"]
        ProdDB["PostgreSQL\n(Master-Slave)"]
        ProdRedis["Redis\n(Sentinel)"]
        ProdWAHA["WAHA"]
    end

    subgraph "Monitoring & Logging"
        Prometheus["Prometheus"]
        Grafana["Grafana"]
        Sentry["Sentry"]
    end

    DevFE -->|Push Code| GitHub
    DevBE -->|Push Code| GitHub
    GitHub -->|CI/CD Pipeline| StagingDocker
    StagingDocker -->|Tests Pass| ProdNginx

    ProdNginx --> ProdFE
    ProdNginx --> ProdBE
    ProdBE --> ProdDB
    ProdBE --> ProdRedis
    ProdBE --> ProdWAHA

    ProdBE --> Prometheus
    Prometheus --> Grafana
    ProdBE --> Sentry
```

## 14. Security Considerations

### **Authentication & Authorization**

- ✅ JWT-based authentication with refresh tokens
- ✅ OTP verification for sensitive operations
- ✅ Role-based access control (RBAC)
- ✅ Password hashing with bcrypt
- ✅ Session management with Redis
- ✅ Multi-device login support

### **API Security**

- ✅ Rate limiting to prevent DDoS
- ✅ CORS configuration
- ✅ Input validation and sanitization
- ✅ SQL injection prevention (Prisma ORM)
- ✅ XSS protection
- ✅ CSRF tokens for state-changing operations

### **Data Protection**

- ✅ HTTPS/TLS encryption
- ✅ Environment variables for secrets
- ✅ Database encryption at rest
- ✅ Secure file upload validation
- ✅ Activity logging for audit trail

### **Infrastructure Security**

- ✅ Firewall rules
- ✅ Regular security updates
- ✅ Database backup strategy
- ✅ Error handling without exposing sensitive info
- ✅ Container security (Docker)

## 15. Performance Optimization

### **Frontend**

- Code splitting and lazy loading
- Image optimization (WebP format)
- Caching strategies (Service Workers)
- Minification and bundling (Vite)
- Virtual scrolling for large lists

### **Backend**

- Database indexing (Prisma)
- Query optimization
- Redis caching for frequent queries
- Connection pooling
- Compression middleware (gzip)

### **Database**

- Proper indexing on foreign keys
- Query optimization
- Connection pooling
- Regular vacuum and analyze (PostgreSQL)
- Read replicas for scaling

## 16. Production Deployment

**Complete deployment documentation available in:** [DOKUMENTASI_DEPLOYMENT.md](DOKUMENTASI_DEPLOYMENT.md)

### Deployment Stack Summary

- **Frontend:** Vercel (Global CDN, Auto CI/CD, Free tier available)
- **Backend:** Railway (Docker containers, $5-20/month)
- **Database:** Supabase (PostgreSQL 15, Free tier with 500MB)
- **Cache:** Upstash Redis (Serverless, Free tier 10K commands/day)
- **File Storage:** Supabase Storage (S3-compatible)
- **Monitoring:** Sentry (Error tracking, Free tier)

### Quick Setup

1. **Supabase:** Create project Run Prisma migrations Setup storage buckets
2. **Railway:** Connect GitHub Add Dockerfile Configure env vars Deploy
3. **Vercel:** Import repo Set build command Add env vars Deploy
4. **External Services:** Setup WAHA, Google Vision, OpenAI, Replicate APIs

### Estimated Monthly Cost

**Total: $35-75/month** (depending on usage)

For detailed deployment instructions, see [DOKUMENTASI_DEPLOYMENT.md](DOKUMENTASI_DEPLOYMENT.md)
