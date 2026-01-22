# Quick Start Guide - BluePOS Backend Development

**Last Updated:** January 14, 2026  
**Version:** 0.3.0  
**Tech Stack:** NestJS + TypeScript + Prisma + PostgreSQL + Redis + WAHA  
**Architecture:** Online-only application (Cloud-based database)  
**Database:** PostgreSQL 15 (Supabase)

---

## ⚠️ Important Note

**BluePOS is an ONLINE-ONLY application:**

- ✅ All data stored in PostgreSQL (Supabase cloud)
- ✅ Requires internet connection to function
- ✅ Real-time updates via WebSocket
- ❌ No offline mode or local database (IndexedDB not used)
- ❌ Cannot work without internet connection

For performance optimization, we use:

- Service Workers for static asset caching
- Redis for server-side caching
- Browser cache for API responses

---

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** 18+ (https://nodejs.org/)
- **npm** or **yarn** or **pnpm**
- **PostgreSQL** 14+ (https://www.postgresql.org/)
- **Redis** 7+ (https://redis.io/)
- **Docker** & **Docker Compose** (https://www.docker.com/)
- **Git** (https://git-scm.com/)
- **VS Code** (recommended) with extensions:
  - Prisma
  - ESLint
  - Prettier
  - Thunder Client (for API testing)

---

## 🚀 Step 1: Project Initialization

### 1.1 Create Backend Project

```bash
# Install NestJS CLI globally
npm install -g @nestjs/cli

# Create new project
nest new bluepos-backend

# Navigate to project
cd bluepos-backend

# Choose package manager (npm/yarn/pnpm)
```

### 1.2 Install Required Dependencies

```bash
# Prisma & Database
npm install @prisma/client
npm install -D prisma

# Authentication & Security
npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt
npm install @nestjs/throttler helmet
npm install -D @types/bcrypt @types/passport-jwt

# Configuration & Validation
npm install @nestjs/config class-validator class-transformer

# Redis
npm install @nestjs/cache-manager cache-manager cache-manager-redis-yet redis

# Email
npm install nodemailer
npm install -D @types/nodemailer

# WhatsApp (HTTP Client for WAHA)
npm install axios

# WebSocket
npm install @nestjs/websockets @nestjs/platform-socket.io socket.io

# File Upload
npm install multer
npm install -D @types/multer

# Reports (PDF & Excel)
npm install puppeteer xlsx
npm install -D @types/puppeteer

# API Documentation
npm install @nestjs/swagger swagger-ui-express

# Testing
npm install -D @nestjs/testing @types/jest @types/supertest supertest

# Logging
npm install winston nest-winston

# Utilities
npm install dayjs uuid
npm install -D @types/uuid

# AI Services
npm install @google-cloud/vision  # Google Vision API for OCR
npm install openai                 # OpenAI API for DALL-E
npm install replicate              # Replicate API for Stable Diffusion
npm install sharp                  # Image processing & optimization
npm install @types/sharp -D
```

---

## 🗄️ Step 2: Database Setup

### 2.1 Initialize Prisma

```bash
# Initialize Prisma
npx prisma init

# This creates:
# - prisma/schema.prisma
# - .env file
```

### 2.2 Configure Database Connection

Edit `.env` file:

```bash
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/bluepos_db"

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=1h
JWT_REFRESH_SECRET=your-refresh-token-secret-change-this
JWT_REFRESH_EXPIRATION=7d

# OTP
OTP_EXPIRATION=300
OTP_LENGTH=6
OTP_MAX_ATTEMPTS=3

# Email (Gmail SMTP example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-specific-password
EMAIL_FROM="BluePOS <noreply@bluepos.com>"

# WhatsApp (WAHA)
WAHA_URL=http://localhost:3001
WAHA_SESSION_ID=default
WAHA_API_KEY=your-waha-api-key

# File Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
ALLOWED_MIME_TYPES=image/jpeg,image/png,image/webp

# App
PORT=3000
NODE_ENV=development
API_VERSION=v1

# AI Services
GOOGLE_VISION_API_KEY=your-google-vision-api-key
GOOGLE_VISION_PROJECT_ID=your-google-cloud-project-id
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=dall-e-3
REPLICATE_API_TOKEN=your-replicate-api-token
STABLE_DIFFUSION_MODEL=stability-ai/stable-diffusion

# AI Image Settings
AI_IMAGE_MAX_SIZE=1024
AI_IMAGE_QUALITY=standard
AI_IMAGE_STYLE=vivid
AI_THUMBNAIL_SIZE=256
```

### 2.3 Define Prisma Schema

Edit `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// User & Authentication Models
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  username  String   @unique
  password  String   // hashed with bcrypt
  name      String
  roleId    String
  role      Role     @relation(fields: [roleId], references: [id])
  status    UserStatus @default(ACTIVE)
  branch    String?
  avatar    String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  sessions         UserSession[]
  otpVerifications OtpVerification[]
  notifications    Notification[]
  activityLogs     ActivityLog[]
  sales            Sale[]
  purchases        Purchase[]
  expenses         Expense[]
  bookings         Booking[]

  @@index([email])
  @@index([username])
}

model Role {
  id          String @id @default(uuid())
  name        String @unique
  description String?
  permissions Json?  // Store permissions as JSON
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  users User[]
}

model UserSession {
  id           String   @id @default(uuid())
  userId       String
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  token        String   @unique
  refreshToken String   @unique
  deviceInfo   String?
  ipAddress    String?
  createdAt    DateTime @default(now())
  expiresAt    DateTime
  isActive     Boolean  @default(true)

  @@index([userId])
  @@index([token])
}

model OtpVerification {
  id         String     @id @default(uuid())
  userId     String?
  user       User?      @relation(fields: [userId], references: [id], onDelete: Cascade)
  email      String?    // For non-registered users
  otpCode    String
  purpose    OtpPurpose
  sentTo     String
  channel    OtpChannel
  createdAt  DateTime   @default(now())
  expiresAt  DateTime
  isVerified Boolean    @default(false)
  attempts   Int        @default(0)

  @@index([userId])
  @@index([email])
  @@index([otpCode])
}

model Notification {
  id        String   @id @default(uuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  title     String
  message   String
  type      NotificationType
  priority  NotificationPriority @default(NORMAL)
  isRead    Boolean  @default(false)
  actionUrl String?
  createdAt DateTime @default(now())

  @@index([userId])
  @@index([isRead])
}

model ActivityLog {
  id        String   @id @default(uuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  action    String
  entity    String
  entityId  String
  oldValue  Json?
  newValue  Json?
  ipAddress String?
  userAgent String?
  timestamp DateTime @default(now())

  @@index([userId])
  @@index([entity, entityId])
  @@index([timestamp])
}

model WhatsAppMessage {
  id            String        @id @default(uuid())
  recipientId   String
  recipientType RecipientType
  phoneNumber   String
  message       String        @db.Text
  templateId    String?
  status        MessageStatus @default(PENDING)
  wahaSessionId String
  wahaMessageId String?
  sentAt        DateTime?
  deliveredAt   DateTime?
  readAt        DateTime?
  metadata      Json?
  createdAt     DateTime      @default(now())

  @@index([recipientId])
  @@index([status])
  @@index([createdAt])
}

// Business Models
model Customer {
  id             String   @id @default(uuid())
  name           String
  email          String?
  phone          String
  businessName   String?
  taxNumber      String?
  creditLimit    Decimal? @db.Decimal(10, 2)
  payTerm        String?
  openingBalance Decimal  @default(0) @db.Decimal(10, 2)
  advanceBalance Decimal  @default(0) @db.Decimal(10, 2)
  customerGroupId String?
  customerGroup  CustomerGroup? @relation(fields: [customerGroupId], references: [id])
  city           String?
  address        String?  @db.Text
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  sales    Sale[]
  bookings Booking[]

  @@index([email])
  @@index([phone])
}

model CustomerGroup {
  id                String @id @default(uuid())
  name              String @unique
  percentage        Decimal @db.Decimal(5, 2)
  sellingPriceGroup String?
  description       String?
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  customers Customer[]
}

model Supplier {
  id             String   @id @default(uuid())
  businessName   String
  name           String
  email          String?
  phone          String
  taxNumber      String?
  payTerm        String?
  openingBalance Decimal  @default(0) @db.Decimal(10, 2)
  advanceBalance Decimal  @default(0) @db.Decimal(10, 2)
  address        String?  @db.Text
  suppliedItems  String[] // Array of product IDs
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  purchases Purchase[]

  @@index([email])
  @@index([phone])
}

model Category {
  id        String    @id @default(uuid())
  name      String    @unique
  description String?
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt

  products Product[]
}

model Brand {
  id        String    @id @default(uuid())
  name      String    @unique
  description String?
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt

  products Product[]
}

model Unit {
  id          String  @id @default(uuid())
  name        String  @unique
  shortName   String
  allowDecimal Boolean @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  products Product[]
}

model Product {
  id            String      @id @default(uuid())
  name          String
  sku           String      @unique
  price         Decimal     @db.Decimal(10, 2)
  purchasePrice Decimal?    @db.Decimal(10, 2)
  stock         Decimal     @default(0) @db.Decimal(10, 2)
  minStock      Decimal     @default(0) @db.Decimal(10, 2)
  categoryId    String
  category      Category    @relation(fields: [categoryId], references: [id])
  brandId       String?
  brand         Brand?      @relation(fields: [brandId], references: [id])
  unitId        String
  unit          Unit        @relation(fields: [unitId], references: [id])
  productType   ProductType @default(SINGLE)
  image         String?
  taxAmount     Decimal?    @db.Decimal(10, 2)
  taxName       String?
  channelPrices Json?       // { "gofood": 25000, "grabfood": 26000 }
  businessLocation String?
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  variations    ProductVariation[]
  addOnGroups   AddOnGroup[]
  recipe        RecipeItem[]
  saleItems     SaleItem[]
  purchaseItems PurchaseItem[]
  inventories   Inventory[]

  @@index([sku])
  @@index([categoryId])
  @@index([brandId])
}

model ProductVariation {
  id        String   @id @default(uuid())
  productId String
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  name      String   // e.g., "Size", "Color"
  options   Json     // [{ id, name, priceAdjustment }]
  createdAt DateTime @default(now())

  @@index([productId])
}

model AddOnGroup {
  id            String   @id @default(uuid())
  productId     String
  product       Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  name          String   // e.g., "Toppings", "Extras"
  allowMultiple Boolean  @default(false)
  isRequired    Boolean  @default(false)
  options       Json     // [{ id, name, price, recipe }]
  createdAt     DateTime @default(now())

  @@index([productId])
}

model Ingredient {
  id        String   @id @default(uuid())
  name      String   @unique
  sku       String   @unique
  stock     Decimal  @db.Decimal(10, 2)
  unit      String
  minStock  Decimal  @db.Decimal(10, 2)
  status    IngredientStatus @default(ACTIVE)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  recipeItems RecipeItem[]

  @@index([sku])
}

model RecipeItem {
  id           String     @id @default(uuid())
  productId    String
  product      Product    @relation(fields: [productId], references: [id], onDelete: Cascade)
  ingredientId String
  ingredient   Ingredient @relation(fields: [ingredientId], references: [id])
  quantity     Decimal    @db.Decimal(10, 3)
  unit         String
  createdAt    DateTime   @default(now())

  @@unique([productId, ingredientId])
  @@index([productId])
  @@index([ingredientId])
}

model Sale {
  id         String     @id @default(uuid())
  ref        String     @unique
  customerId String?
  customer   Customer?  @relation(fields: [customerId], references: [id])
  total      Decimal    @db.Decimal(10, 2)
  status     SaleStatus @default(COMPLETED)
  soldById   String
  soldBy     User       @relation(fields: [soldById], references: [id])
  discounts  String[]   // Array of discount IDs
  notes      String?    @db.Text
  channel    OrderSource @default(DINE_IN)
  createdAt  DateTime   @default(now())
  updatedAt  DateTime   @updatedAt

  items SaleItem[]

  @@index([ref])
  @@index([customerId])
  @@index([createdAt])
}

model SaleItem {
  id        String  @id @default(uuid())
  saleId    String
  sale      Sale    @relation(fields: [saleId], references: [id], onDelete: Cascade)
  productId String
  product   Product @relation(fields: [productId], references: [id])
  quantity  Decimal @db.Decimal(10, 2)
  unitPrice Decimal @db.Decimal(10, 2)
  subtotal  Decimal @db.Decimal(10, 2)
  selectedVariations Json? // Variation selections
  selectedAddOns Json?     // Add-on selections

  @@index([saleId])
  @@index([productId])
}

model Purchase {
  id           String         @id @default(uuid())
  ref          String         @unique
  supplierId   String
  supplier     Supplier       @relation(fields: [supplierId], references: [id])
  total        Decimal        @db.Decimal(10, 2)
  status       PurchaseStatus @default(PENDING)
  purchasedById String
  purchasedBy  User           @relation(fields: [purchasedById], references: [id])
  notes        String?        @db.Text
  createdAt    DateTime       @default(now())
  updatedAt    DateTime       @updatedAt

  items PurchaseItem[]

  @@index([ref])
  @@index([supplierId])
  @@index([createdAt])
}

model PurchaseItem {
  id         String   @id @default(uuid())
  purchaseId String
  purchase   Purchase @relation(fields: [purchaseId], references: [id], onDelete: Cascade)
  productId  String
  product    Product  @relation(fields: [productId], references: [id])
  quantity   Decimal  @db.Decimal(10, 2)
  unitPrice  Decimal  @db.Decimal(10, 2)
  subtotal   Decimal  @db.Decimal(10, 2)

  @@index([purchaseId])
  @@index([productId])
}

model Inventory {
  id          String   @id @default(uuid())
  productId   String
  product     Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  location    String
  quantity    Decimal  @db.Decimal(10, 2)
  lastUpdated DateTime @default(now())

  @@unique([productId, location])
  @@index([productId])
  @@index([location])
}

model Expense {
  id          String          @id @default(uuid())
  description String
  amount      Decimal         @db.Decimal(10, 2)
  categoryId  String
  category    ExpenseCategory @relation(fields: [categoryId], references: [id])
  createdById String
  createdBy   User            @relation(fields: [createdById], references: [id])
  location    String?
  receiptUrl  String?
  notes       String?         @db.Text
  date        DateTime        @default(now())
  createdAt   DateTime        @default(now())

  @@index([categoryId])
  @@index([date])
}

model ExpenseCategory {
  id          String    @id @default(uuid())
  name        String    @unique
  description String?
  createdAt   DateTime  @default(now())

  expenses Expense[]
}

model Booking {
  id           String        @id @default(uuid())
  customerId   String
  customer     Customer      @relation(fields: [customerId], references: [id])
  customerName String
  contactNo    String
  tableId      String
  tableName    String
  staffId      String
  staff        User          @relation(fields: [staffId], references: [id])
  startTime    DateTime
  endTime      DateTime
  guests       Int
  status       BookingStatus @default(WAITING)
  location     String
  notes        String?       @db.Text
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  @@index([customerId])
  @@index([status])
  @@index([startTime])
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

enum NotificationType {
  INFO
  WARNING
  SUCCESS
  ERROR
}

enum NotificationPriority {
  LOW
  NORMAL
  HIGH
  URGENT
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

enum ProductType {
  SINGLE
  VARIABLE
}

enum IngredientStatus {
  ACTIVE
  PENDING
}

enum SaleStatus {
  COMPLETED
  PENDING
  DRAFT
  CANCELLED
}

enum PurchaseStatus {
  PENDING
  RECEIVED
  CANCELLED
}

enum BookingStatus {
  WAITING
  BOOKED
  COMPLETED
  CANCELLED
}

enum OrderSource {
  DINE_IN
  GO_FOOD
  GRAB_FOOD
  SHOPEE_FOOD
  DELIVERY
}
```

### 2.4 Run Migrations

```bash
# Generate Prisma Client
npx prisma generate

# Create and run migration
npx prisma migrate dev --name init

# Seed database (optional)
npx prisma db seed
```

---

## 📦 Step 3: Docker Setup

### 3.1 Create docker-compose.yml

```yaml
version: "3.8"

services:
  postgres:
    image: postgres:14-alpine
    container_name: bluepos_postgres
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: bluepos_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    container_name: bluepos_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    restart: unless-stopped

  waha:
    image: devlikeapro/waha:latest
    container_name: bluepos_waha
    environment:
      WAHA_API_KEY: your-waha-api-key
    ports:
      - "3001:3000"
    volumes:
      - waha_data:/app/.sessions
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
  waha_data:
```

### 3.2 Start Services

```bash
# Start all services
docker-compose up -d

# Check if services are running
docker-compose ps

# View logs
docker-compose logs -f
```

---

## 🛠️ Step 4: Create Core Modules

### 4.1 Generate Modules

```bash
# Generate Auth Module
nest g module auth
nest g controller auth
nest g service auth

# Generate Users Module
nest g module users
nest g controller users
nest g service users

# Generate Products Module
nest g module products
nest g controller products
nest g service products

# Generate Sales Module
nest g module sales
nest g controller sales
nest g service sales

# Generate AI Module
nest g module ai
nest g controller ai
nest g service ai

# Generate Stock Opname Module
nest g module stock-opname
nest g controller stock-opname
nest g service stock-opname

# And so on for other modules...
```

### 4.2 Create Prisma Service

```bash
# Generate Prisma module
nest g module prisma
nest g service prisma
```

Edit `src/prisma/prisma.service.ts`:

```typescript
import { Injectable, OnModuleInit, OnModuleDestroy } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
```

Make it global in `prisma.module.ts`:

```typescript
import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service";

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
```

---

## 🔐 Step 5: Implement Authentication

See detailed implementation in:

- `src/auth/auth.controller.ts`
- `src/auth/auth.service.ts`
- `src/auth/strategies/jwt.strategy.ts`
- `src/auth/guards/jwt-auth.guard.ts`
- `src/auth/guards/roles.guard.ts`

**Key endpoints:**

- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/verify-otp
- POST /api/v1/auth/refresh
- POST /api/v1/auth/logout

---

## 🧪 Step 6: Testing

### 6.1 Unit Tests

```bash
# Run all tests
npm run test

# Run tests with coverage
npm run test:cov

# Run tests in watch mode
npm run test:watch
```

### 6.2 E2E Tests

```bash
# Run E2E tests
npm run test:e2e
```

---

## 📚 Step 7: API Documentation

### 7.1 Setup Swagger

Edit `src/main.ts`:

```typescript
import { NestFactory } from "@nestjs/core";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle("BluePOS API")
    .setDescription("BluePOS Backend API Documentation")
    .setVersion("1.0")
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  await app.listen(3000);
}
bootstrap();
```

### 7.2 Access Documentation

Open browser: http://localhost:3000/api/docs

---

## 🚀 Step 8: Run Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

---

## 🤖 Step 9: Setup AI Services

### 9.1 Google Vision API Setup (OCR)

```bash
# 1. Go to Google Cloud Console: https://console.cloud.google.com/
# 2. Create new project or select existing
# 3. Enable Vision API
# 4. Create service account
# 5. Download service account key JSON
# 6. Set environment variable
export GOOGLE_APPLICATION_CREDENTIALS="/path/to/service-account-key.json"

# Or add to .env
GOOGLE_VISION_API_KEY=your-api-key
GOOGLE_VISION_PROJECT_ID=your-project-id
```

**Create OCR Service:**

```typescript
// src/shared/services/ocr.service.ts
import { Injectable } from "@nestjs/common";
import vision from "@google-cloud/vision";

@Injectable()
export class OCRService {
  private client = new vision.ImageAnnotatorClient();

  async extractTextFromImage(imageBuffer: Buffer): Promise<string> {
    const [result] = await this.client.textDetection(imageBuffer);
    const detections = result.textAnnotations;
    return detections[0]?.description || "";
  }

  async detectDocument(imageBuffer: Buffer) {
    const [result] = await this.client.documentTextDetection(imageBuffer);
    return result.fullTextAnnotation;
  }
}
```

### 9.2 OpenAI API Setup (DALL-E)

```bash
# 1. Go to OpenAI Platform: https://platform.openai.com/
# 2. Create account or login
# 3. Go to API Keys section
# 4. Create new secret key
# 5. Add to .env
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=dall-e-3
```

**Create Image Generation Service:**

```typescript
// src/shared/services/image-gen.service.ts
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import OpenAI from "openai";

@Injectable()
export class ImageGenService {
  private openai: OpenAI;

  constructor(private config: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.config.get("OPENAI_API_KEY"),
    });
  }

  async generateImage(prompt: string, style: string = "vivid") {
    const response = await this.openai.images.generate({
      model: "dall-e-3",
      prompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      style: style as "vivid" | "natural",
    });

    return response.data[0].url;
  }
}
```

### 9.3 Replicate API Setup (Stable Diffusion)

```bash
# 1. Go to Replicate: https://replicate.com/
# 2. Sign up / Login
# 3. Get API token from account settings
# 4. Add to .env
REPLICATE_API_TOKEN=your-replicate-token
```

**Alternative Image Generation:**

```typescript
// src/shared/services/image-gen.service.ts (continued)
import Replicate from 'replicate';

async generateImageStableDiffusion(prompt: string) {
  const replicate = new Replicate({
    auth: this.config.get('REPLICATE_API_TOKEN'),
  });

  const output = await replicate.run(
    'stability-ai/stable-diffusion:db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf',
    {
      input: {
        prompt,
        width: 1024,
        height: 1024,
        num_outputs: 1,
      },
    }
  );

  return output[0];
}
```

### 9.4 Image Processing with Sharp

```bash
# Already installed in Step 1.2
```

**Create Image Optimization Service:**

```typescript
// src/shared/services/image-optimization.service.ts
import { Injectable } from "@nestjs/common";
import sharp from "sharp";
import { ConfigService } from "@nestjs/config";
import axios from "axios";

@Injectable()
export class ImageOptimizationService {
  constructor(private config: ConfigService) {}

  async downloadImage(url: string): Promise<Buffer> {
    const response = await axios.get(url, { responseType: "arraybuffer" });
    return Buffer.from(response.data);
  }

  async optimizeImage(buffer: Buffer): Promise<Buffer> {
    return sharp(buffer)
      .resize(1024, 1024, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 90, progressive: true })
      .toBuffer();
  }

  async createThumbnail(buffer: Buffer, size: number = 256): Promise<Buffer> {
    return sharp(buffer)
      .resize(size, size, { fit: "cover" })
      .jpeg({ quality: 80 })
      .toBuffer();
  }

  async addWatermark(
    imageBuffer: Buffer,
    watermarkBuffer: Buffer
  ): Promise<Buffer> {
    return sharp(imageBuffer)
      .composite([
        {
          input: watermarkBuffer,
          gravity: "southeast",
        },
      ])
      .toBuffer();
  }
}
```

### 9.5 Test AI Services

```bash
# Test OCR
curl -X POST http://localhost:3000/api/v1/ai/receipt-scan \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "image=@/path/to/receipt.jpg"

# Test Image Generation
curl -X POST http://localhost:3000/api/v1/ai/generate-image \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "product-uuid",
    "prompt": "A delicious burger with cheese and lettuce",
    "style": "vivid"
  }'
```

---

## ✅ Verification Checklist

- [ ] PostgreSQL is running (docker-compose ps)
- [ ] Redis is running
- [ ] WAHA is running
- [ ] Prisma migrations completed
- [ ] NestJS app starts without errors
- [ ] Can access Swagger docs at /api/docs
- [ ] Can register new user
- [ ] Can login and receive JWT token
- [ ] Can verify OTP
- [ ] Protected endpoints require authentication
- [ ] Google Vision API credentials configured
- [ ] OpenAI API key working
- [ ] Can upload and scan receipt
- [ ] Can generate product images with AI
- [ ] Can create stock opname session
- [ ] Image optimization working

---

## 🆘 Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

### Prisma Issues

```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Regenerate Prisma Client
npx prisma generate
```

### Port Already in Use

```bash
# Windows: Find process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Change port in .env
PORT=3001
```

---

## 📖 Next Steps

1. ✅ Implement AI Receipt Scanning Module
2. ✅ Implement Stock Opname Module
3. ✅ Implement AI Image Generation Module
4. Implement remaining modules (Products, Sales, Purchases, etc.)
5. Add comprehensive tests
6. Implement WhatsApp integration
7. Setup CI/CD pipeline
8. Deploy to staging/production

---

## 🤖 AI Features Usage Examples

### Receipt Scanning Example

```typescript
// Example usage in controller
@Post('receipt-scan')
@UseInterceptors(FileInterceptor('image'))
async scanReceipt(@UploadedFile() file: Express.Multer.File) {
  // Extract text using OCR
  const ocrText = await this.ocrService.extractTextFromImage(file.buffer);

  // Parse receipt data
  const receiptData = await this.aiService.parseReceipt(ocrText);

  // Match products from database
  const matchedItems = await this.aiService.matchProducts(receiptData.items);

  // Save receipt scan
  const receiptScan = await this.prisma.receiptScan.create({
    data: {
      userId: user.id,
      receiptImage: file.filename,
      receiptType: 'PURCHASE',
      merchantName: receiptData.merchant,
      receiptDate: receiptData.date,
      totalAmount: receiptData.total,
      extractedData: receiptData,
      rawOcrResult: ocrText,
      status: 'PENDING',
      items: {
        create: matchedItems,
      },
    },
  });

  return receiptScan;
}
```

### Stock Opname Example

```typescript
// Create opname session
@Post('stock-opname')
async createOpname(@Body() dto: CreateOpnameDto) {
  const opname = await this.prisma.stockOpname.create({
    data: {
      opnameNumber: `OPN-${Date.now()}`,
      location: dto.location,
      userId: user.id,
      status: 'DRAFT',
      startDate: new Date(),
    },
  });

  // Generate product list
  const products = await this.prisma.product.findMany({
    where: { location: dto.location },
  });

  await this.prisma.stockOpnameItem.createMany({
    data: products.map(p => ({
      stockOpnameId: opname.id,
      productId: p.id,
      systemStock: p.stock,
      physicalStock: 0,
      difference: 0,
    })),
  });

  return opname;
}

// Record physical count
@Post('stock-opname/:id/count')
async recordCount(@Param('id') id: string, @Body() dto: CountDto) {
  const item = await this.prisma.stockOpnameItem.update({
    where: { id: dto.itemId },
    data: {
      physicalStock: dto.quantity,
      difference: dto.quantity - item.systemStock,
      countedAt: new Date(),
    },
  });

  return item;
}
```

### AI Image Generation Example

```typescript
// Generate product image
@Post('generate-image')
async generateImage(@Body() dto: GenerateImageDto) {
  // Get product details
  const product = await this.prisma.product.findUnique({
    where: { id: dto.productId },
  });

  // Build AI prompt
  const prompt = `Professional product photo of ${product.name}, ${dto.style} style, high quality, product photography, white background`;

  // Generate image
  const imageUrl = await this.imageGenService.generateImage(prompt, dto.style);

  // Download and optimize
  const imageBuffer = await this.imageOptimizationService.downloadImage(imageUrl);
  const optimized = await this.imageOptimizationService.optimizeImage(imageBuffer);
  const thumbnail = await this.imageOptimizationService.createThumbnail(imageBuffer);

  // Upload to cloud storage
  const uploadedUrl = await this.cloudStorage.upload(optimized);
  const thumbnailUrl = await this.cloudStorage.upload(thumbnail);

  // Save to database
  const aiImage = await this.prisma.aIGeneratedImage.create({
    data: {
      productId: dto.productId,
      userId: user.id,
      prompt,
      imageUrl: uploadedUrl,
      thumbnailUrl,
      aiModel: 'dall-e-3',
      style: dto.style,
      status: 'COMPLETED',
    },
  });

  return aiImage;
}
```

---

## � Step 10: Production Deployment

### 10.1 Deploy ke Supabase (Database)

#### **Setup Supabase Project**

1. **Buat Supabase Account:**

   - Kunjungi https://supabase.com
   - Sign up dengan GitHub

2. **Buat Project Baru:**

   - Klik "New Project"
   - Pilih Organization
   - Project Name: `bluepos`
   - Database Password: [Simpan password yang kuat]
   - Region: Southeast Asia (Singapore)
   - Klik "Create new project"

3. **Copy Connection Strings:**

   ```bash
   # Settings > Database > Connection string

   # Direct Connection (for migrations)
   DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"

   # Pooled Connection (for app)
   DATABASE_DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:6543/postgres?pgbouncer=true"
   ```

4. **Update Prisma Schema:**

   ```prisma
   // prisma/schema.prisma
   datasource db {
     provider  = "postgresql"
     url       = env("DATABASE_URL")
     directUrl = env("DATABASE_DIRECT_URL")
   }
   ```

5. **Jalankan Migrations:**

   ```bash
   # Set environment variables
   set DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   set DATABASE_DIRECT_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:6543/postgres?pgbouncer=true

   # Run migrations
   npx prisma migrate deploy

   # Generate Prisma Client
   npx prisma generate

   # Seed data (optional)
   npx prisma db seed
   ```

6. **Setup Storage Buckets:**

   ```bash
   # Di Supabase Dashboard > Storage > Create bucket

   Buckets:
   - products (Public)
   - receipts (Private)
   - ai-images (Public)
   - documents (Private)
   ```

7. **Configure Storage Policies (RLS):**

   ```sql
   -- Enable RLS on storage.objects
   ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

   -- Policy: Allow authenticated users to upload
   CREATE POLICY "Allow authenticated uploads"
   ON storage.objects FOR INSERT
   TO authenticated
   WITH CHECK (bucket_id IN ('products', 'receipts', 'ai-images', 'documents'));

   -- Policy: Allow public read for products and ai-images
   CREATE POLICY "Allow public read"
   ON storage.objects FOR SELECT
   TO public
   USING (bucket_id IN ('products', 'ai-images'));
   ```

### 10.2 Deploy ke Railway (Backend)

#### **Setup Railway Project**

1. **Buat Railway Account:**

   - Kunjungi https://railway.app
   - Sign up dengan GitHub

2. **Buat Dockerfile:**

   ```dockerfile
   # Dockerfile
   FROM node:18-alpine AS builder

   WORKDIR /app

   COPY package*.json ./
   COPY prisma ./prisma/

   RUN npm ci

   COPY . .

   RUN npx prisma generate
   RUN npm run build

   FROM node:18-alpine

   WORKDIR /app

   COPY --from=builder /app/dist ./dist
   COPY --from=builder /app/node_modules ./node_modules
   COPY --from=builder /app/prisma ./prisma
   COPY --from=builder /app/package*.json ./

   EXPOSE 3000

   CMD ["npm", "run", "start:prod"]
   ```

3. **Buat .dockerignore:**

   ```bash
   # .dockerignore
   node_modules
   dist
   .env
   .env.local
   .git
   .gitignore
   README.md
   npm-debug.log
   ```

4. **Deploy ke Railway:**

   ```bash
   # Install Railway CLI
   npm install -g @railway/cli

   # Login
   railway login

   # Initialize project
   railway init

   # Deploy
   railway up
   ```

5. **Configure Environment Variables di Railway:**

   ```bash
   # Di Railway Dashboard > Variables

   NODE_ENV=production
   PORT=3000

   # Database
   DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   DATABASE_DIRECT_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:6543/postgres?pgbouncer=true

   # JWT
   JWT_SECRET=your-super-secret-jwt-key-change-this
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this
   JWT_EXPIRES_IN=1h
   JWT_REFRESH_EXPIRES_IN=7d

   # Redis (Upstash)
   REDIS_URL=rediss://default:[PASSWORD]@[ENDPOINT].upstash.io:6379

   # WAHA
   WAHA_API_URL=https://waha.yourdomain.com
   WAHA_API_KEY=your-waha-api-key

   # Email
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   SMTP_FROM=BluePOS <noreply@bluepos.com>

   # AI Services
   GOOGLE_CLOUD_PROJECT_ID=your-project-id
   GOOGLE_APPLICATION_CREDENTIALS=/app/google-credentials.json
   OPENAI_API_KEY=sk-your-openai-api-key
   REPLICATE_API_TOKEN=your-replicate-token

   # Supabase Storage
   SUPABASE_URL=https://[PROJECT-REF].supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

   # Monitoring
   SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
   ```

6. **Setup Custom Domain:**

   ```bash
   # Di Railway Dashboard > Settings > Domains
   # Add custom domain: api.bluepos.com
   # Update DNS records:
   # CNAME api -> [railway-domain].railway.app
   ```

7. **Configure Health Check:**

   ```typescript
   // src/health/health.controller.ts
   import { Controller, Get } from "@nestjs/common";
   import {
     HealthCheck,
     HealthCheckService,
     PrismaHealthIndicator,
   } from "@nestjs/terminus";

   @Controller("health")
   export class HealthController {
     constructor(
       private health: HealthCheckService,
       private db: PrismaHealthIndicator
     ) {}

     @Get()
     @HealthCheck()
     check() {
       return this.health.check([() => this.db.pingCheck("database")]);
     }
   }
   ```

### 10.3 Setup Upstash Redis

1. **Buat Upstash Account:**

   - Kunjungi https://upstash.com
   - Sign up dengan GitHub

2. **Buat Redis Database:**

   - Klik "Create Database"
   - Name: `bluepos-cache`
   - Region: Asia Pacific (Singapore)
   - Type: Regional
   - Klik "Create"

3. **Copy Redis URL:**

   ```bash
   # Copy "UPSTASH_REDIS_REST_URL"
   REDIS_URL=rediss://default:[PASSWORD]@[ENDPOINT].upstash.io:6379
   ```

4. **Add ke Railway Environment Variables**

### 10.4 Deploy ke Vercel (Frontend)

#### **Setup Vercel Project**

1. **Buat Vercel Account:**

   - Kunjungi https://vercel.com
   - Sign up dengan GitHub

2. **Import Project:**

   - Klik "Add New" > "Project"
   - Import GitHub repository
   - Framework Preset: Vite
   - Root Directory: `./` (atau folder frontend jika monorepo)

3. **Configure Build Settings:**

   ```bash
   # Build Command
   npm run build

   # Output Directory
   dist

   # Install Command
   npm install
   ```

4. **Add Environment Variables:**

   ```bash
   # Di Vercel > Project Settings > Environment Variables

   VITE_API_URL=https://bluepos-api.railway.app
   VITE_WS_URL=wss://bluepos-api.railway.app
   VITE_APP_NAME=BluePOS
   VITE_ENABLE_PWA=true
   ```

5. **Deploy:**

   - Klik "Deploy"
   - Wait for build to complete
   - Visit deployment URL

6. **Setup Custom Domain:**
   ```bash
   # Di Vercel > Project Settings > Domains
   # Add custom domain: bluepos.com
   # Update DNS records:
   # CNAME www -> cname.vercel-dns.com
   # A @ -> 76.76.21.21
   ```

### 10.5 Setup External Services

#### **Google Cloud Vision API**

```bash
# 1. Create GCP Project
https://console.cloud.google.com

# 2. Enable Vision API
https://console.cloud.google.com/apis/library/vision.googleapis.com

# 3. Create Service Account
https://console.cloud.google.com/iam-admin/serviceaccounts
- Name: bluepos-vision
- Role: Cloud Vision API User
- Create Key (JSON)

# 4. Upload credentials ke Railway
# Railway Dashboard > Variables > Add Variable
# Key: GOOGLE_APPLICATION_CREDENTIALS
# Value: /app/google-credentials.json

# Upload JSON file via Railway CLI or paste as RAW variable
```

#### **OpenAI API**

```bash
# 1. Create account at https://platform.openai.com
# 2. Add payment method
# 3. Generate API Key
# 4. Add to Railway: OPENAI_API_KEY=sk-...
```

#### **Replicate API**

```bash
# 1. Create account at https://replicate.com
# 2. Add payment method
# 3. Get API token from https://replicate.com/account/api-tokens
# 4. Add to Railway: REPLICATE_API_TOKEN=r8_...
```

#### **Sentry (Error Tracking)**

```bash
# 1. Create account at https://sentry.io
# 2. Create new project (NestJS)
# 3. Copy DSN
# 4. Add to Railway and Vercel: SENTRY_DSN=https://...@sentry.io/...

# Install Sentry
npm install @sentry/node @sentry/nestjs

# Configure in main.ts
import * as Sentry from '@sentry/nestjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### 10.6 Testing Deployment

```bash
# Test API
curl https://bluepos-api.railway.app/api/health

# Test WebSocket
wscat -c wss://bluepos-api.railway.app

# Test Frontend
open https://bluepos.vercel.app

# Test Database
psql postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres

# Test Redis
redis-cli -u rediss://default:[PASSWORD]@[ENDPOINT].upstash.io:6379
```

### 10.7 Monitoring & Maintenance

**Setup Uptime Monitoring:**

```bash
# Free options:
# 1. UptimeRobot (https://uptimerobot.com)
# 2. Better Uptime (https://betteruptime.com)
# 3. Pingdom (https://www.pingdom.com)

# Monitor endpoints:
# - https://bluepos.vercel.app (Frontend)
# - https://bluepos-api.railway.app/health (Backend)
```

**Database Backups:**

```bash
# Supabase automatically backs up daily
# For manual backup:
pg_dump -h db.[PROJECT-REF].supabase.co -U postgres -d postgres > backup.sql

# Restore:
psql -h db.[PROJECT-REF].supabase.co -U postgres -d postgres < backup.sql
```

**Log Monitoring:**

```bash
# Railway logs
railway logs

# Vercel logs
vercel logs [deployment-url]

# Supabase logs
# Dashboard > Logs
```

### 10.8 Deployment Checklist

**Pre-Deployment:**

- [x] Database schema finalized
- [x] All environment variables documented
- [x] Dockerfile created and tested
- [x] API endpoints tested locally
- [x] Frontend build tested locally
- [x] External services configured

**Supabase:**

- [ ] Project created
- [ ] Migrations deployed
- [ ] Storage buckets created
- [ ] RLS policies configured
- [ ] Connection strings copied

**Railway:**

- [ ] Project created
- [ ] GitHub connected
- [ ] Environment variables added
- [ ] Dockerfile configured
- [ ] Health check working
- [ ] Custom domain configured
- [ ] SSL certificate active

**Vercel:**

- [ ] Project imported
- [ ] Build settings configured
- [ ] Environment variables added
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Analytics enabled

**External Services:**

- [ ] Upstash Redis configured
- [ ] Google Cloud Vision enabled
- [ ] OpenAI API key obtained
- [ ] Replicate API token obtained
- [ ] WAHA instance deployed
- [ ] Email SMTP configured
- [ ] Sentry error tracking active

**Post-Deployment:**

- [ ] All API endpoints tested
- [ ] Frontend fully functional
- [ ] Database connections verified
- [ ] File uploads working
- [ ] WebSocket connections working
- [ ] WhatsApp notifications working
- [ ] Email notifications working
- [ ] AI features tested
- [ ] Uptime monitoring configured
- [ ] Error tracking verified
- [ ] Documentation updated

### 10.9 Deployment Costs

**Monthly Estimated Costs:**

| Service             | Plan                   | Cost   |
| ------------------- | ---------------------- | ------ |
| Vercel              | Hobby (Free)           | $0     |
| Railway             | Pay-as-you-go          | $5-15  |
| Supabase            | Free tier              | $0     |
| Supabase            | Pro (if needed)        | $25    |
| Upstash Redis       | Free tier              | $0     |
| Google Cloud Vision | Pay-per-use (1000 req) | $5-10  |
| OpenAI API          | Pay-per-use            | $10-20 |
| Replicate           | Pay-per-use            | $5-10  |
| Sentry              | Developer (Free)       | $0     |
| Domain              | per year               | $10-15 |

**Total: $35-75/month** (depending on usage)

---

## �📖 Next Steps

---

## 📞 Support

For questions or issues:

- Check DOKUMENTASI_ERD.md for database schema
- Check DOKUMENTASI_ARD.md for architecture
- Check DOKUMENTASI_BACKLOG.md for task list
- GitHub Issues: [Your repository]

---

**Happy Coding! 🎉**
