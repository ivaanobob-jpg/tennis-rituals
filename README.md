# Tennis Rituals Blog

A clean, minimal blog focused on the habits, routines, superstitions, and mental preparation of tennis players.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase
- **Language**: TypeScript

## Getting Started

### 1. Prerequisites

- Node.js installed
- A Supabase project created at [supabase.com](https://supabase.com)

### 2. Setup Environment Variables

Copy the example environment variables file and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

### 3. Database Schema

Run the SQL migration found in `supabase/migrations/20240518000000_create_posts_table.sql` in your Supabase SQL Editor to create the `posts` table and set up RLS policies.

### 4. Install Dependencies

```bash
npm install
```

### 5. Seed Data (Optional)

You can seed the database with some mock posts for development:

```bash
node scripts/seed.js
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Folder Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components.
- `src/lib`: Utility functions and library configurations (e.g., Supabase client).
- `src/types`: TypeScript type definitions.
- `supabase`: Database migrations and schema definitions.
