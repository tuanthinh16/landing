This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Database Setup

### Environment Variables

Create a `.env.local` file in the root directory with your MongoDB Atlas connection details and email configuration:

```env
# Database
MONGODB_USERNAME=your_username
MONGODB_PASSWORD=your_password
MONGODB_CLUSTER=your_cluster.mongodb.net
MONGODB_DATABASE=your_database_name
JWT_SECRET=your_jwt_secret

# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
BUSINESS_EMAIL=contact@scansolution.vn
```

### Seeding Data

To seed the database with initial data:

1. **Users**: Use the existing `scripts/seed.js` for user data
2. **Products**: Use the provided `scripts/seed-products.js` for product data
3. **Newsletter Subscribers**: Use the provided `scripts/seed-newsletter.js` for newsletter data

```bash
# Install dependencies if needed
npm install dotenv

# Seed users
node scripts/seed.js

# Seed products
node scripts/seed-products.js

# Seed newsletter subscribers
node scripts/seed-newsletter.js
```

Alternatively, you can manually import the JSON files directly into MongoDB:

- `sample-users.json` for users collection
- `products.json` for products collection

## Product Detail Page Features

The product detail page (`/products/[id]`) includes:

### Core Features
- **Image Gallery**: Multiple product images with thumbnail navigation
- **Product Information**: Name, price, rating, description, and features
- **Related Products**: Automatically shows similar products
- **Customer Reviews**: Mock customer comments with ratings
- **Responsive Design**: Optimized for desktop and mobile

### Consultation System
- **Consultation Form**: Contact form for product inquiries
- **Email Notifications**: Automatic emails sent to both business and customer
- **Mobile Fixed Button**: Always-visible consultation button on mobile devices

### Email Configuration
The consultation system requires SMTP configuration in your `.env.local` file:

```env
BUSINESS_EMAIL=your-business@email.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### API Endpoints
- **GET `/api/products/[id]`**: Fetch individual product details
- **POST `/api/consultation`**: Handle consultation form submissions

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
