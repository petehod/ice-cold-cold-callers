# Quick Start Guide

Get your Cold Call Tracker up and running in 5 minutes!

## 1. Environment Setup

Create a `.env.local` file in your project root:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Database Connection (for Drizzle)
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
```

## 2. Database Setup

### Option A: Supabase Dashboard (Recommended for beginners)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `scripts/setup-db.sql`
4. Click **Run** to execute the script

### Option B: Drizzle Migrations (For advanced users)

```bash
npm run db:generate
npm run db:migrate
```

## 3. Start the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 4. Create Your First Account

1. Navigate to `/auth/sign-up`
2. Enter your email and password
3. Verify your email (check spam folder)
4. Sign in and start tracking calls!

## 5. First Call Log

1. Click **Log Call** in the navigation
2. Fill out the form with your call details
3. Submit and see it appear in your dashboard

## Troubleshooting

### Common Issues

**"Database connection failed"**

- Check your `DATABASE_URL` in `.env.local`
- Ensure your Supabase project is active
- Verify database password is correct

**"Table doesn't exist"**

- Run the database setup script in Supabase SQL Editor
- Check that the `calls` table was created successfully

**"Authentication error"**

- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Check that Supabase Auth is enabled in your project

### Need Help?

- Check the full [README.md](README.md) for detailed instructions
- Review the database schema in `lib/db/schema.ts`
- Check the API routes in `app/api/`

---

**You're all set!** 🎉 Start tracking your cold calls and improving your sales performance today.
