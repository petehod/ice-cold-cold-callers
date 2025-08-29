# Cold Call Tracker

A comprehensive web application for tracking cold calls, monitoring performance, and visualizing sales metrics. Built with Next.js, Supabase, and Drizzle ORM.

## Features

- **Authentication**: Secure user authentication with Supabase Auth
- **Call Logging**: Comprehensive form to log cold call details including:
  - Contact information (phone, company, contact name)
  - Call outcomes (gatekeeper interactions, decision maker contact, meetings booked)
  - Notes and callback scheduling
- **Dashboard Analytics**: Visual charts and metrics including:
  - Calls per day (bar chart)
  - Outcome breakdown (doughnut chart)
  - Meetings booked over time (line chart)
  - Gatekeeper pass rate and success metrics
- **Responsive Design**: Modern UI built with Tailwind CSS and shadcn/ui components

## Tech Stack

- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Backend**: Next.js API routes
- **Database**: Supabase (PostgreSQL)
- **ORM**: Drizzle ORM for type-safe database queries
- **Authentication**: Supabase Auth
- **Charts**: Chart.js with react-chartjs-2
- **UI Components**: shadcn/ui component library

## Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account and project

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd ice-cold-cold-callers
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Database Connection (for Drizzle)
DATABASE_URL=your_supabase_database_connection_string
```

### 3. Database Setup

#### Option A: Using Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the following SQL to create the calls table:

```sql
-- Create the call_outcome enum
CREATE TYPE call_outcome AS ENUM (
  'NoAnswer',
  'Voicemail',
  'GatekeeperNoPass',
  'GatekeeperPass',
  'SpokeToDM',
  'MeetingBooked',
  'CallbackScheduled',
  'NotInterested',
  'WrongNumber'
);

-- Create the calls table
CREATE TABLE calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  timestamp TIMESTAMP DEFAULT NOW() NOT NULL,
  phone TEXT,
  company TEXT,
  contact_name TEXT,
  hit_gatekeeper BOOLEAN DEFAULT FALSE NOT NULL,
  passed_gatekeeper BOOLEAN DEFAULT FALSE NOT NULL,
  spoke_to_decision_maker BOOLEAN DEFAULT FALSE NOT NULL,
  booked_meeting BOOLEAN DEFAULT FALSE NOT NULL,
  left_voicemail BOOLEAN DEFAULT FALSE NOT NULL,
  callback_scheduled_at TIMESTAMP,
  outcome call_outcome NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Create indexes for better performance
CREATE INDEX idx_calls_user_id ON calls(user_id);
CREATE INDEX idx_calls_timestamp ON calls(timestamp);
CREATE INDEX idx_calls_outcome ON calls(outcome);

-- Enable Row Level Security
ALTER TABLE calls ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own calls" ON calls
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own calls" ON calls
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own calls" ON calls
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own calls" ON calls
  FOR DELETE USING (auth.uid() = user_id);
```

#### Option B: Using Drizzle Migrations

1. Generate migration files:

```bash
npm run db:generate
```

2. Apply migrations:

```bash
npm run db:migrate
```

### 4. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. First Time Setup

1. Navigate to `/auth/sign-up` to create your first account
2. Sign in with your credentials
3. Start logging your cold calls!

## Usage

### Logging Calls

1. Navigate to the "Log Call" page
2. Fill out the comprehensive form including:
   - Contact details
   - Call outcomes
   - Gatekeeper interactions
   - Meeting bookings
   - Notes and follow-ups

### Dashboard Analytics

The dashboard provides:

- **Summary Cards**: Total calls, meetings booked, gatekeeper pass rate, success rate
- **Charts**: Visual representation of your performance over time
- **Date Range Selection**: View data for 7, 30, or 90 days
- **Recent Activity**: Quick overview of recent call activity

## API Endpoints

- `POST /api/calls` - Create a new call log
- `GET /api/calls` - Retrieve calls with pagination
- `GET /api/analytics` - Get analytics data for charts

## Database Schema

The application uses a single `calls` table with the following structure:

- `id`: Unique identifier (UUID)
- `user_id`: Foreign key to authenticated user
- `timestamp`: When the call was made
- `phone`, `company`, `contact_name`: Contact information
- `hit_gatekeeper`, `passed_gatekeeper`: Gatekeeper interaction flags
- `spoke_to_decision_maker`: Decision maker contact flag
- `booked_meeting`: Meeting booking flag
- `left_voicemail`: Voicemail flag
- `callback_scheduled_at`: Scheduled callback timestamp
- `outcome`: Call outcome enum
- `notes`: Additional notes
- `created_at`, `updated_at`: Timestamps

## Development

### Database Commands

```bash
# Generate migration files
npm run db:generate

# Apply migrations
npm run db:migrate

# Open Drizzle Studio
npm run db:studio
```

### Adding New Features

1. Update the database schema in `lib/db/schema.ts`
2. Generate and apply migrations
3. Update API routes as needed
4. Modify UI components
5. Test thoroughly

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:

1. Check the existing issues
2. Create a new issue with detailed information
3. Include steps to reproduce and expected behavior

---

Built with ❤️ using Next.js, Supabase, and Drizzle ORM
