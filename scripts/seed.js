const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const mockPosts = [
  {
    title: 'The 15-Second Reset: How Top Players Handle Double Faults',
    body: '<h2>The Psychology of the Reset</h2><p>In the high-pressure environment of professional tennis, a double fault can be more than just a lost point; it can be a mental fracture. Top players have developed specific "failure rituals" to reset their focus within the 15-20 seconds before the next point.</p><blockquote>"I touch my towel, look at my strings, and take three deep breaths. It’s not about the mistake; it’s about the next serve."</blockquote><p>Research shows that athletes who employ a consistent post-error routine recovery 24% faster than those who do not.</p>',
    category: 'Failure Rituals',
    author: 'Elena Rossi',
    excerpt: 'Explore the specific mental reset techniques used by elite players to recover from critical errors on court.',
    thumbnail_url: 'https://images.unsplash.com/photo-1595435064214-0d0bc6d8884d?q=80&w=1000&auto=format&fit=crop',
    published: true,
  },
  {
    title: 'Cold Plunges and Clay: Pre-Match Recovery in the Modern Era',
    body: '<h2>The Science of Cold</h2><p>Modern tennis demands extreme physical output, especially on slow surfaces like clay. We take a deep dive into why cold water immersion has become a non-negotiable ritual for semi-pro players during the tournament season.</p><p>Dr. Marcus Thorne explains the physiological impact of 11-degree Celsius water on muscle inflammation and cognitive alertness.</p>',
    category: 'Body & Prep',
    author: 'Julian Vane',
    excerpt: 'Why cold water immersion has become a mandatory ritual for endurance on the professional clay court circuit.',
    thumbnail_url: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=1000&auto=format&fit=crop',
    published: true,
  },
  {
    title: 'Strings, Tension, and Superstition',
    body: '<h2>More Than Equipment</h2><p>For many players, the sound of the ball hitting the strings is the ultimate grounding ritual. But how much of string tension is science, and how much is mental security?</p><p>We interviewed three ATP challengers about their specific restringing rituals before every match.</p>',
    category: 'Science',
    author: 'Thomas Wright',
    excerpt: 'A look at the obsessive world of string tension and the rituals players perform with their racquets before stepping on court.',
    thumbnail_url: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?q=80&w=1000&auto=format&fit=crop',
    published: true,
  }
];

async function seed() {
  console.log('Seeding mock posts...');
  const { data, error } = await supabase.from('posts').insert(mockPosts);
  
  if (error) {
    console.error('Error seeding:', error);
  } else {
    console.log('Successfully seeded mock posts!');
  }
}

seed();
