-- Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  category TEXT NOT NULL,
  thumbnail_url TEXT,
  excerpt TEXT,
  author TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  published BOOLEAN DEFAULT FALSE NOT NULL
);

-- Set up Row Level Security (RLS)
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published posts
CREATE POLICY "Allow public read access to published posts"
  ON posts FOR SELECT
  USING (published = true);

-- Allow authenticated users (admin) full access to all posts
-- Note: In a real app, we would use a more specific policy for admin
CREATE POLICY "Allow full access to authenticated users"
  ON posts FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
