import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import PostCard from '@/components/PostCard';
import { Post } from '@/types';

export const revalidate = 3600; // revalidate every hour

export default async function Home() {
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(3);

  if (error) {
    console.error('Error fetching posts:', error);
  }

  return (
    <div className="bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-zinc-100 dark:border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-5xl sm:text-6xl font-serif font-bold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
              The rituals behind <br />
              <span className="text-zinc-400">the championship point.</span>
            </h1>
            <p className="mt-6 text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              A serious publication exploring the habits, routines, superstitions, and mental 
              preparation of tennis players from semi-pro to elite level.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 mb-2">Latest Articles</h2>
              <h3 className="text-3xl font-serif font-bold text-zinc-900 dark:text-zinc-50">Recent Rituals</h3>
            </div>
            <Link 
              href="/categories" 
              className="text-sm font-medium border-b border-zinc-900 dark:border-zinc-50 pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-colors"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {posts && posts.length > 0 ? (
              posts.map((post: Post) => (
                <PostCard key={post.id} post={post} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                <p className="text-zinc-500">No posts found. Start publishing from the admin panel.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">Deepen your game.</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-lg mx-auto">
            Get the latest interviews and science-backed ritual analysis delivered twice a month.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Email address" 
              className="flex-grow px-4 py-3 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-md focus:outline-none focus:ring-1 focus:ring-zinc-400"
            />
            <button className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
