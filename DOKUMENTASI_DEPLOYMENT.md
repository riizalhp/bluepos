# Deployment Architecture - BluePOS

**Architecture:** Online-only, cloud-based application  
**Database:** PostgreSQL 15 (Supabase)  
**Last Updated:** January 14, 2026

## ⚠️ Important Architecture Notes

**BluePOS is an ONLINE-ONLY application:**

- ✅ Requires internet connection to function
- ✅ All data stored in cloud (PostgreSQL Supabase)
- ✅ No offline mode or local database
- ✅ Real-time synchronization via WebSocket
- ✅ Optimized with caching for performance

**Data Storage:**

- **Application Data:** PostgreSQL (Supabase) - cloud database
- **Sessions:** Redis (Upstash) - serverless cache
- **Files:** Supabase Storage - S3-compatible
- **Auth Tokens:** Browser LocalStorage only

**No IndexedDB or offline functionality.**

---

## Production Deployment Stack

### Architecture Overview

```mermaid
graph TB
    subgraph "Frontend Deployment - Vercel"
        VercelCDN["Vercel CDN
(Global Edge Network)"]
        VercelBuild["Build Pipeline
(Vite + React)"]
        VercelEnv["Environment Variables"]
    end

    subgraph "Backend Deployment - Railway"
        RailwayAPI["Railway Container
(NestJS API)"]
        RailwayBuild["Docker Build"]
        RailwayEnv["Environment Variables"]
        RailwayDomain["Railway Domain
(Custom Domain Support)"]
    end

    subgraph "Database - Supabase"
        SupabaseDB["PostgreSQL 15
(Managed Database)"]
        SupabaseAuth["Supabase Auth
(Optional)"]
        SupabaseStorage["Supabase Storage
(File Upload)"]
        SupabaseAPI["Supabase API
(Auto-generated REST)"]
        SupabaseBackup["Automated Backups"]
    end

    subgraph "External Services"
        Redis["Upstash Redis
(Serverless Redis)"]
        WAHA["WAHA Instance
(WhatsApp API)"]
        GoogleVision["Google Cloud Vision"]
        OpenAI["OpenAI API"]
        Replicate["Replicate API"]
    end

    subgraph "Monitoring & Analytics"
        Sentry["Sentry
(Error Tracking)"]
        VercelAnalytics["Vercel Analytics"]
        RailwayMetrics["Railway Metrics"]
        SupabaseMetrics["Supabase Dashboard"]
    end

    Users["Users/Clients"] --> VercelCDN
    VercelCDN --> VercelBuild
    VercelBuild --> RailwayDomain

    RailwayDomain --> RailwayAPI
    RailwayAPI --> SupabaseDB
    RailwayAPI --> Redis
    RailwayAPI --> WAHA
    RailwayAPI --> GoogleVision
    RailwayAPI --> OpenAI
    RailwayAPI --> Replicate
    RailwayAPI --> SupabaseStorage

    RailwayAPI --> Sentry
    VercelCDN --> VercelAnalytics
    RailwayAPI --> RailwayMetrics
    SupabaseDB --> SupabaseBackup
```

## Deployment Services Overview

### 1. Vercel (Frontend Hosting)

**Features:**

- ✅ Automatic CI/CD from GitHub
- ✅ Global CDN with edge caching
- ✅ Zero-config deployment
- ✅ Preview deployments for PRs
- ✅ Custom domain support (free SSL)
- ✅ Environment variables per environment
- ✅ Serverless functions (optional)
- ✅ Built-in analytics
- ✅ DDoS protection

**Pricing:**

- Free tier: Unlimited deployments, 100GB bandwidth
- Pro: $20/month (additional features)

**Best for:** Frontend static sites, React apps, Next.js

### 2. Railway (Backend Hosting)

**Features:**

- ✅ Docker container deployment
- ✅ Automatic GitHub integration
- ✅ Custom domains with SSL
- ✅ Environment variables
- ✅ Health checks & auto-restart
- ✅ Horizontal scaling
- ✅ Built-in metrics & logs
- ✅ PostgreSQL, Redis, MySQL support
- ✅ Private networking
- ✅ Zero-downtime deployments

**Pricing:**

- $5 free credit/month
- Pay-as-you-go: ~$5-20/month for small apps
- Pro: $20/month (priority support)

**Best for:** Node.js backends, NestJS, Express, Docker containers

### 3. Supabase (Database & Backend Services)

**Features:**

- ✅ Managed PostgreSQL 15
- ✅ Auto-generated REST API
- ✅ Real-time subscriptions
- ✅ Authentication (optional)
- ✅ File storage (S3-compatible)
- ✅ Database backups (daily)
- ✅ Connection pooling
- ✅ Point-in-time recovery
- ✅ Database extensions (pg_vector, PostGIS)
- ✅ SQL editor & table GUI

**Pricing:**

- Free tier: 500MB database, 1GB file storage, 2GB bandwidth
- Pro: $25/month (8GB database, 100GB storage)

**Best for:** PostgreSQL databases, file storage, real-time features

### 4. Upstash Redis (Serverless Redis)

**Features:**

- ✅ Serverless Redis (pay per request)
- ✅ Global edge caching
- ✅ REST API support
- ✅ Redis compatibility
- ✅ Zero-management

**Pricing:**

- Free tier: 10,000 commands/day
- Pay-as-you-go: $0.2 per 100K requests

**Best for:** Session storage, caching, rate limiting

## Deployment Workflow

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant Git as GitHub
    participant Vercel as Vercel
    participant Railway as Railway
    participant Supabase as Supabase

    Dev->>Git: Push code to main branch

    par Frontend Deployment
        Git->>Vercel: Trigger build
        Vercel->>Vercel: Install dependencies
        Vercel->>Vercel: Run build (vite build)
        Vercel->>Vercel: Deploy to CDN
        Vercel->>Git: Update deployment status
    and Backend Deployment
        Git->>Railway: Trigger build
        Railway->>Railway: Build Docker image
        Railway->>Railway: Run database migrations
        Railway->>Railway: Deploy new container
        Railway->>Railway: Health check
        Railway->>Git: Update deployment status
    end

    Note over Vercel,Railway: Both deployments complete

    Railway->>Supabase: Connect to database
    Vercel->>Railway: API requests via custom domain
    Railway->>Vercel: JSON responses
```

## Environment Configuration

### Vercel Environment Variables

```bash
# Frontend (.env.production)
VITE_API_URL=https://bluepos-api.railway.app
VITE_WS_URL=wss://bluepos-api.railway.app
VITE_APP_NAME=BluePOS
VITE_ENABLE_PWA=true
```

### Railway Environment Variables

```bash
# Backend
NODE_ENV=production
PORT=3000

# Database (Supabase)
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
DATABASE_DIRECT_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:6543/postgres?pgbouncer=true

# JWT
JWT_SECRET=[STRONG_SECRET]
JWT_REFRESH_SECRET=[STRONG_SECRET]
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

# Redis (Upstash)
REDIS_URL=rediss://default:[PASSWORD]@[ENDPOINT].upstash.io:6379

# WAHA
WAHA_API_URL=https://waha.yourdomain.com
WAHA_API_KEY=[YOUR_KEY]

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=[EMAIL]
SMTP_PASSWORD=[APP_PASSWORD]
SMTP_FROM=[EMAIL]

# AI Services
GOOGLE_CLOUD_PROJECT_ID=[PROJECT_ID]
GOOGLE_APPLICATION_CREDENTIALS=/app/google-credentials.json
OPENAI_API_KEY=[YOUR_KEY]
REPLICATE_API_TOKEN=[YOUR_TOKEN]

# Supabase Storage
SUPABASE_URL=https://[PROJECT-REF].supabase.co
SUPABASE_SERVICE_ROLE_KEY=[SERVICE_ROLE_KEY]

# Monitoring
SENTRY_DSN=[YOUR_SENTRY_DSN]
```

### Supabase Configuration

```sql
-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- Enable Row Level Security (RLS) if using Supabase Auth
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
-- Add RLS policies as needed
```

## Deployment Checklist

### Pre-Deployment

- [ ] Set up Supabase project
- [ ] Run Prisma migrations on Supabase
- [ ] Set up Upstash Redis
- [ ] Configure WAHA instance
- [ ] Set up Google Cloud Vision API
- [ ] Set up OpenAI API key
- [ ] Set up Replicate API token
- [ ] Configure Sentry project
- [ ] Prepare environment variables

### Vercel Setup

- [ ] Connect GitHub repository
- [ ] Set framework preset to "Vite"
- [ ] Set build command: `npm run build`
- [ ] Set output directory: `dist`
- [ ] Add environment variables
- [ ] Configure custom domain (optional)
- [ ] Enable Vercel Analytics

### Railway Setup

- [ ] Connect GitHub repository
- [ ] Create new project
- [ ] Add Dockerfile to root
- [ ] Set root directory (if monorepo)
- [ ] Add environment variables
- [ ] Configure health check endpoint
- [ ] Set up custom domain
- [ ] Configure auto-deploy on push

### Supabase Setup

- [ ] Create new project
- [ ] Copy connection strings
- [ ] Enable necessary extensions
- [ ] Configure storage buckets:
  - `products` (public)
  - `receipts` (private)
  - `ai-images` (public)
  - `documents` (private)
- [ ] Set up storage policies
- [ ] Configure daily backups
- [ ] Set up connection pooling

### Post-Deployment

- [ ] Test API endpoints
- [ ] Verify database connections
- [ ] Test file uploads to Supabase Storage
- [ ] Verify WebSocket connections
- [ ] Test WhatsApp notifications
- [ ] Test email sending
- [ ] Test AI features (OCR, image generation)
- [ ] Monitor error rates in Sentry
- [ ] Set up uptime monitoring
- [ ] Configure domain DNS
- [ ] Enable HTTPS/SSL
- [ ] Test mobile responsiveness

## Cost Estimation

### Monthly Costs (USD)

| Service                 | Plan                         | Cost   |
| ----------------------- | ---------------------------- | ------ |
| **Vercel**              | Hobby (Free)                 | $0     |
| **Railway**             | Pay-as-you-go                | $5-15  |
| **Supabase**            | Free tier                    | $0     |
| **Supabase Pro**        | (Optional)                   | $25    |
| **Upstash Redis**       | Free tier                    | $0     |
| **Google Cloud Vision** | Pay-per-use (~1000 requests) | $5-10  |
| **OpenAI API**          | Pay-per-use                  | $10-20 |
| **Replicate**           | Pay-per-use                  | $5-10  |
| **Sentry**              | Developer (Free)             | $0     |
| **Domain**              | Per year                     | $10-15 |

**Total Estimated Monthly Cost: $35-75** (depending on usage)

### Cost Optimization Tips

1. **Use Free Tiers First:**

   - Start with Vercel Free (unlimited deployments)
   - Use Supabase Free tier (500MB database)
   - Use Upstash Redis Free (10K commands/day)

2. **Monitor AI API Usage:**

   - Set usage limits on OpenAI dashboard
   - Cache AI responses to reduce API calls
   - Use Replicate for cheaper image generation

3. **Optimize Railway Usage:**

   - Use health checks to prevent unnecessary restarts
   - Enable auto-scaling only when needed
   - Monitor logs to prevent resource waste

4. **Database Optimization:**
   - Use connection pooling
   - Add proper indexes
   - Regular cleanup of old data

## Scaling Strategy

### Horizontal Scaling

**Frontend (Vercel):**

- Automatic global CDN distribution
- Edge caching for static assets
- No manual scaling needed

**Backend (Railway):**

- Manual horizontal scaling via Railway dashboard
- Add more replicas during high traffic
- Enable auto-scaling in Pro plan

**Database (Supabase):**

- Connection pooling (PgBouncer)
- Upgrade to larger instance
- Enable read replicas for heavy read operations

### Performance Optimization

**Frontend:**

- Code splitting & lazy loading
- Image optimization (WebP, lazy load)
- Service Workers for offline support
- Compress assets (gzip/brotli)

**Backend:**

- Redis caching for frequent queries
- Database query optimization
- Response compression
- Rate limiting & throttling

**Database:**

- Proper indexing
- Query optimization
- Regular VACUUM
- Connection pooling

## Monitoring & Logging

### Error Tracking (Sentry)

```typescript
// Install Sentry
npm install @sentry/node @sentry/nestjs

// Configure in main.ts
import * as Sentry from '@sentry/nestjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### Uptime Monitoring

**Free Tools:**

- UptimeRobot (https://uptimerobot.com)
- Better Uptime (https://betteruptime.com)
- Pingdom (https://www.pingdom.com)

**Monitor Endpoints:**

- Frontend: https://bluepos.vercel.app
- Backend Health: https://bluepos-api.railway.app/health
- Database: Check Supabase dashboard

### Log Management

**Railway Logs:**

```bash
# Via CLI
railway logs

# Via Dashboard
# Railway Dashboard > Deployments > Logs
```

**Vercel Logs:**

```bash
# Via CLI
vercel logs [deployment-url]

# Via Dashboard
# Vercel Dashboard > Deployments > Logs
```

**Supabase Logs:**

- Access via Supabase Dashboard > Logs
- Query logs, Error logs, Database logs

## Backup & Recovery

### Database Backups (Supabase)

**Automatic Backups:**

- Daily automated backups (Free tier: 7 days retention)
- Pro tier: 30 days retention + Point-in-time recovery

**Manual Backup:**

```bash
# Using pg_dump
pg_dump -h db.[PROJECT-REF].supabase.co -U postgres -d postgres > backup.sql

# Restore
psql -h db.[PROJECT-REF].supabase.co -U postgres -d postgres < backup.sql
```

### Code Backups

- **GitHub:** Automatic via Git commits
- **Vercel:** All deployments stored
- **Railway:** All builds stored

## Security Best Practices

### SSL/HTTPS

- ✅ Automatic SSL on Vercel
- ✅ Automatic SSL on Railway
- ✅ Automatic SSL on Supabase

### Environment Variables

- ✅ Never commit secrets to Git
- ✅ Use different keys for dev/staging/prod
- ✅ Rotate keys regularly
- ✅ Use strong JWT secrets (64+ characters)

### Database Security

- ✅ Use connection pooling
- ✅ Enable SSL connections
- ✅ Restrict database access by IP (if needed)
- ✅ Enable Row Level Security (RLS)
- ✅ Regular security updates

### API Security

- ✅ Enable rate limiting
- ✅ Use CORS properly
- ✅ Validate all inputs
- ✅ Implement authentication & authorization
- ✅ Log security events

## Troubleshooting

### Common Issues

**Build Failures on Vercel:**

- Check build logs
- Verify environment variables
- Test build locally: `npm run build`
- Check Node.js version

**Railway Deployment Fails:**

- Check Dockerfile syntax
- Verify all dependencies in package.json
- Check environment variables
- Review Railway logs

**Database Connection Issues:**

- Verify connection strings
- Check Supabase project status
- Test connection locally
- Check connection pooling settings

**Redis Connection Issues:**

- Verify Upstash Redis URL
- Check Redis endpoint status
- Test connection with redis-cli

### Support Resources

- **Vercel:** https://vercel.com/docs
- **Railway:** https://docs.railway.app
- **Supabase:** https://supabase.com/docs
- **Upstash:** https://docs.upstash.com
- **Community:** Join Discord/Slack communities

---

**Last Updated:** January 13, 2026  
**Version:** 1.0.0
