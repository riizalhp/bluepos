<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# BluePOS - Point of Sale System

Modern POS system with AI capabilities for retail and restaurant businesses.

## Documentation

- **[Entity Relationship Diagram (ERD)](DOKUMENTASI_ERD.md)** - Database schema and relationships
- **[Architecture Reference (ARD)](DOKUMENTASI_ARD.md)** - System architecture and API documentation
- **[Product Backlog](DOKUMENTASI_BACKLOG.md)** - Development tasks and sprint planning
- **[Quick Start Guide](DOKUMENTASI_QUICKSTART.md)** - Step-by-step development setup
- **[Deployment Guide](DOKUMENTASI_DEPLOYMENT.md)** - Production deployment with Vercel, Railway & Supabase

## Tech Stack

### Frontend

- React 19 + TypeScript
- Vite (Build tool)
- TailwindCSS (Styling)

### Backend

- NestJS + TypeScript
- Prisma ORM
- PostgreSQL 15
- Redis (Caching)
- JWT Authentication

### AI Features

- Google Cloud Vision API (OCR receipt scanning)
- OpenAI DALL-E 3 (AI image generation)
- Replicate Stable Diffusion (Alternative image generation)

### Deployment

- **Frontend:** Vercel (Global CDN)
- **Backend:** Railway (Docker containers)
- **Database:** Supabase (PostgreSQL managed)
- **Cache:** Upstash Redis (Serverless)

## Run Locally

**Prerequisites:** Node.js 18+, PostgreSQL 14+, Redis 7+

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run database migrations
npx prisma migrate dev

# Run the app
npm run dev
```

## Deploy to Production

Deploy your BluePOS application to production using:

- **Vercel** for frontend (Free tier available)
- **Railway** for backend ($5-20/month)
- **Supabase** for database (Free tier: 500MB)
  **Architecture:** Online-only application (requires internet connection) **Total estimated cost: $35-75/month**

See complete deployment instructions: **[DOKUMENTASI_DEPLOYMENT.md](DOKUMENTASI_DEPLOYMENT.md)**

## Key Features

- Complete POS system (sales, purchases, inventory)
- AI receipt scanning (OCR)
- AI product image generation
- Stock opname management
- WhatsApp notifications (WAHA integration)
- Email notifications
- Multi-user with role-based access
- Comprehensive reporting
- Accounting integration
- Multi-location support
- ☁️ Cloud-based storage (PostgreSQL Supabase)
- 🌐 Real-time updates via WebSocket

**Note:** This is an **online-only** application. Internet connection required.

## Development

For detailed development setup and backend implementation, see:

- [Quick Start Guide](DOKUMENTASI_QUICKSTART.md)
- [Architecture Documentation](DOKUMENTASI_ARD.md)
- [Product Backlog](DOKUMENTASI_BACKLOG.md)

## License

MIT License
